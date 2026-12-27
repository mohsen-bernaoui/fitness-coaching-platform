const express = require("express");
const { User, UserInformation, Trainer, Client, WorkoutPlan, MealPlan, ProgressTracking, CheckIn } = require("../models");
const { fail, pick, id, idList } = require("../http");
const { moveClient, TRAINER } = require("../accounts");
const { analytics } = require("../progress");

const WORKOUT = ["Title", "Description", "DurationWeeks", "Difficulty", "Exercises", "IsPublic", "IsActive"];
const MEAL = ["Title", "Description", "DurationDays", "TotalCalories", "Macros", "Meals", "IsPublic", "IsActive"];

// The access rule of this whole file: a trainer only reaches clients whose Trainer is them,
// and plans they created. Both are part of the query, never checked afterwards.
const myClients = (req) => Client.find({ Trainer: req.trainer._id });

async function myClient(req, clientId) {
  return (await Client.findOne({ _id: id(clientId), Trainer: req.trainer._id })) ?? fail(403, "That is not your client");
}

async function onlyMine(req, clientIds) {
  const ids = idList(clientIds);
  const count = await Client.countDocuments({ _id: { $in: ids }, Trainer: req.trainer._id });
  if (count !== ids.length) fail(403, "You can only assign plans to your own clients");
  return ids;
}

async function myPlan(Plan, req, planId) {
  return (await Plan.findOne({ _id: id(planId), CreatedBy: req.trainer._id })) ?? fail(404, "Plan not found");
}

const informationFor = (clients) => UserInformation.find({ User: { $in: clients.map((c) => c.User?._id ?? c.User) } });

/** Claims clients nobody is coaching. The filter makes two trainers racing for one client safe. */
async function claim(req, clientIds) {
  const ids = idList(clientIds);
  if (!ids.length) fail(400, "Choose at least one client");
  for (const clientId of ids) {
    const claimed = await Client.findOneAndUpdate(
      { _id: clientId, Trainer: null },
      { Trainer: req.trainer._id },
    );
    if (!claimed) fail(409, "That client already has a trainer");
    await moveClient(clientId, req.trainer._id);
  }
  return Trainer.findById(req.trainer._id);
}

const clients = express.Router();

clients.get("/clients", async (req, res) => {
  const found = await myClients(req);
  res.json({ success: true, Clients: found, UserInformations: await informationFor(found) });
});

clients.get("/clients/:clientId", async (req, res) => {
  const client = await myClient(req, req.params.clientId);
  const info = await UserInformation.findOne({ User: client.User });
  await client.populate("User");
  res.json({ success: true, Client: client, UserInformation: info });
});

clients.post("/clients", async (req, res) => {
  res.json({ success: true, Trainer: await claim(req, [req.body.clientId]) });
});

clients.delete("/clients/:clientId", async (req, res) => {
  const client = await myClient(req, req.params.clientId);
  await Client.updateOne({ _id: client._id }, { $unset: { Trainer: 1 } });
  await moveClient(client._id, null);
  // They leave this trainer's plans too.
  await WorkoutPlan.updateMany({ CreatedBy: req.trainer._id }, { $pull: { AssignedTo: client._id } });
  await MealPlan.updateMany({ CreatedBy: req.trainer._id }, { $pull: { AssignedTo: client._id } });
  res.json({ success: true, Trainer: await Trainer.findById(req.trainer._id) });
});

clients.get("/unassigned", async (req, res) => {
  const found = await Client.find({ Trainer: null });
  // Enough to choose someone. Contact details and body data stay hidden until they are your client.
  const info = await informationFor(found).select("User FirstName LastName FitnessLevel Gender");
  res.json({ success: true, Clients: found, UserInformations: info });
});

clients.post("/assign", async (req, res) => {
  res.json({ success: true, message: "Clients assigned successfully", Trainer: await claim(req, req.body.clientIds) });
});

const workouts = express.Router();

workouts.post("/workout-plans", async (req, res) => {
  const plan = await WorkoutPlan.create({
    ...pick(req.body, WORKOUT),
    AssignedTo: await onlyMine(req, req.body.AssignedTo),
    CreatedBy: req.trainer._id,
  });
  res.status(201).json({ success: true, WorkoutPlan: plan });
});

workouts.put("/workout-plans/:planId", async (req, res) => {
  const plan = await myPlan(WorkoutPlan, req, req.params.planId);
  plan.set(pick(req.body, WORKOUT));
  if (req.body.AssignedTo !== undefined) plan.AssignedTo = await onlyMine(req, req.body.AssignedTo);
  res.json({ success: true, WorkoutPlan: await plan.save() });
});

workouts.get("/workout-plans", async (req, res) => {
  res.json({ success: true, WorkoutPlan: await WorkoutPlan.find({ CreatedBy: req.trainer._id }) });
});

workouts.patch("/workout-plans/:planId/toggle", async (req, res) => {
  const plan = await myPlan(WorkoutPlan, req, req.params.planId);
  plan.IsActive = !plan.IsActive;
  res.json({ success: true, WorkoutPlan: await plan.save() });
});

workouts.post("/workout-plans/manage", async (req, res) => {
  const { workoutPlanId, clientIds, action } = req.body;
  if (action !== "assign" && action !== "remove") fail(400, "Unknown action");
  const plan = await myPlan(WorkoutPlan, req, workoutPlanId);
  const ids = await onlyMine(req, clientIds);
  const change = action === "assign" ? { $addToSet: { AssignedTo: { $each: ids } } } : { $pull: { AssignedTo: { $in: ids } } };
  const updated = await WorkoutPlan.findByIdAndUpdate(plan._id, change, { new: true });
  res.json({ success: true, message: "Plan updated", WorkoutPlan: updated });
});

workouts.get("/workout-plans/:planId/clients", async (req, res) => {
  const plan = await myPlan(WorkoutPlan, req, req.params.planId);
  const found = await myClients(req).where("_id").in(plan.AssignedTo).populate("User");
  res.json({ success: true, Clients: found, UserInformations: await informationFor(found) });
});

workouts.get("/clients/workout-plans", async (req, res) => {
  const found = await myClients(req).populate("User");
  const info = await informationFor(found);
  const plans = await WorkoutPlan.find({ CreatedBy: req.trainer._id });
  res.json({
    success: true,
    Clients: found.map((client) => ({
      Client: client,
      ClientInformation: info.find((entry) => entry.User.equals(client.User._id)),
      WorkoutPlans: plans.filter((plan) => plan.AssignedTo.some((assigned) => assigned.equals(client._id))),
    })),
  });
});

const meals = express.Router();

meals.post("/meal-plans", async (req, res) => {
  const plan = await MealPlan.create({
    ...pick(req.body, MEAL),
    AssignedTo: await onlyMine(req, req.body.AssignedTo),
    CreatedBy: req.trainer._id,
  });
  res.status(201).json({ success: true, MealPlan: plan });
});

meals.get("/meal-plans", async (req, res) => {
  res.json({ success: true, MealPlan: await MealPlan.find({ CreatedBy: req.trainer._id }) });
});

meals.post("/meal-plans/assign", async (req, res) => {
  const plan = await myPlan(MealPlan, req, req.body.mealPlanId);
  const ids = await onlyMine(req, req.body.clientIds);
  const updated = await MealPlan.findByIdAndUpdate(plan._id, { $addToSet: { AssignedTo: { $each: ids } } }, { new: true });
  res.json({ success: true, message: "Meal plan assigned", MealPlan: updated });
});

meals.delete("/meal-plans/client", async (req, res) => {
  const plan = await myPlan(MealPlan, req, req.body.mealPlanId);
  const ids = idList(req.body.clientIds);
  const updated = await MealPlan.findByIdAndUpdate(plan._id, { $pull: { AssignedTo: { $in: ids } } }, { new: true });
  res.json({ success: true, message: "Meal plan removed", MealPlan: updated });
});

meals.get("/meal-plans/:clientId", async (req, res) => {
  const client = await myClient(req, req.params.clientId);
  const info = await UserInformation.findOne({ User: client.User });
  await client.populate("User");
  const plans = await MealPlan.find({ AssignedTo: client._id, CreatedBy: req.trainer._id });
  res.json({ success: true, Client: client, ClientInformation: info, MealPlans: plans });
});

meals.put("/:planId", async (req, res) => {
  const plan = await myPlan(MealPlan, req, req.params.planId);
  plan.set(pick(req.body, MEAL));
  if (req.body.AssignedTo !== undefined) plan.AssignedTo = await onlyMine(req, req.body.AssignedTo);
  res.json({ success: true, MealPlan: await plan.save() });
});

const progress = express.Router();

progress.get("/progress/:clientId", async (req, res) => {
  const client = await myClient(req, req.params.clientId);
  const info = await UserInformation.findOne({ User: client.User }).select("FirstName LastName Height Weight FitnessLevel");
  res.json({ success: true, ProgressTracking: await ProgressTracking.find({ Client: client._id }), ClientUserInfo: info });
});

progress.get("/analytics/:clientId", async (req, res) => {
  const client = await myClient(req, req.params.clientId);
  const info = await UserInformation.findOne({ User: client.User });
  const entries = await ProgressTracking.find({ Client: client._id }).sort({ Date: 1 });
  res.json({ success: true, ProgressTracking: entries, Analytics: analytics(entries), ClientUserInfo: info });
});

const profile = express.Router();

profile.get("/profile", async (req, res) => {
  const info = await UserInformation.findOne({ User: req.user._id });
  res.json({ success: true, Trainer: req.trainer, User: await User.findById(req.user._id), UserInformation: info });
});

async function updateTrainer(req, res, changes) {
  req.trainer.set(changes);
  res.json({ success: true, Trainer: await req.trainer.save() });
}

profile.put("/professional", (req, res) => updateTrainer(req, res, pick(req.body, TRAINER)));
profile.put("/social-media", (req, res) =>
  updateTrainer(req, res, { SocialMediaLinks: pick(req.body, ["instagram", "youtube", "facebook"]) }),
);

const checkIns = express.Router();
// The latest check-ins of this trainer's clients, with their names.
checkIns.get("/", async (req, res) => {
  const found = await myClients(req);
  const names = new Map((await informationFor(found)).map((i) => [String(i.User), `${i.FirstName} ${i.LastName}`]));
  const byClient = new Map(found.map((c) => [String(c._id), names.get(String(c.User)) ?? "Client"]));
  const latest = await CheckIn.find({ Client: { $in: found.map((c) => c._id) } }).sort({ Week: -1, createdAt: -1 }).limit(100);
  res.json({ success: true, CheckIns: latest.map((c) => ({ ...c.toObject(), ClientName: byClient.get(String(c.Client)) })) });
});
checkIns.put("/:checkInId/feedback", async (req, res) => {
  const checkIn = (await CheckIn.findById(id(req.params.checkInId))) ?? fail(404, "Check-in not found");
  await myClient(req, String(checkIn.Client));
  const text = typeof req.body?.Feedback === "string" ? req.body.Feedback.trim() : "";
  if (!text) fail(400, "Write the feedback first");
  checkIn.set({ Feedback: text, FeedbackAt: new Date() });
  res.json({ success: true, CheckIn: await checkIn.save() });
});

const router = express.Router();
router.use("/check-ins", checkIns);
router.use("/clients", clients);
router.use("/workout-plans", workouts);
router.use("/meal-plans", meals);
router.use("/progress", progress);
router.use("/profile", profile);
module.exports = router;
