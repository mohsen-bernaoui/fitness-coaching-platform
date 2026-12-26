const express = require("express");
const { User, UserInformation, Admin, Trainer, Client, WorkoutPlan, MealPlan, ProgressTracking } = require("../models");
const { fail, pick, id, idList } = require("../http");
const { deleteAccount, moveClient, PERSON, CLIENT, TRAINER } = require("../accounts");

const found = (document, what) => document ?? fail(404, `${what} not found`);
const informationFor = (people) => UserInformation.find({ User: { $in: people.map((person) => person.User) } });

/**
 * Adds what the admin screens show next to an id: a client's name, profile and account state,
 * and the name of the trainer who wrote a plan.
 */
async function describer(people) {
  const ids = people.filter(Boolean).map((person) => person.User);
  const [information, accounts] = await Promise.all([
    UserInformation.find({ User: { $in: ids } }),
    User.find({ _id: { $in: ids } }),
  ]);
  return (person) => {
    if (!person) return person;
    const info = information.find((entry) => entry.User.equals(person.User));
    const plain = person.toObject();
    return {
      ...plain,
      name: info ? `${info.FirstName} ${info.LastName}` : "",
      info,
      Active: accounts.find((account) => account._id.equals(person.User))?.Active ?? false,
      User: { _id: person.User, FirstName: info?.FirstName, LastName: info?.LastName },
    };
  };
}

const analytics = express.Router();

analytics.get("/platform-stats", async (req, res) => {
  const [totalUsers, totalClients, totalTrainers, totalMealPlans, totalWorkoutPlans, totalProgressTrackings] =
    await Promise.all([User, Client, Trainer, MealPlan, WorkoutPlan, ProgressTracking].map((m) => m.countDocuments()));
  res.json({
    success: true,
    stats: { totalUsers, totalClients, totalTrainers, totalMealPlans, totalWorkoutPlans, totalProgressTrackings },
  });
});

analytics.get("/user-growth", async (req, res) => {
  const userGrowth = await User.aggregate([
    { $group: { _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } }, count: { $sum: 1 } } },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);
  res.json({ success: true, userGrowth });
});

const nameOf = (info, userId) => {
  const person = info.find((entry) => entry.User.equals(userId));
  return person ? `${person.FirstName} ${person.LastName}` : "Unknown";
};

analytics.get("/trainer-performance", async (req, res) => {
  const trainers = await Trainer.find();
  const info = await informationFor(trainers);
  const trainerPerformance = await Promise.all(
    trainers.map(async (trainer) => ({
      _id: trainer._id,
      name: nameOf(info, trainer.User),
      clientCount: await Client.countDocuments({ Trainer: trainer._id }),
      workoutPlanCount: await WorkoutPlan.countDocuments({ CreatedBy: trainer._id }),
      mealPlanCount: await MealPlan.countDocuments({ CreatedBy: trainer._id }),
      averageRating: trainer.Rating.average,
      ratingCount: trainer.Rating.count,
    })),
  );
  trainerPerformance.sort((a, b) => b.clientCount - a.clientCount);
  res.json({ success: true, trainerPerformance });
});

analytics.get("/client-progress", async (req, res) => {
  const clients = await Client.find();
  const info = await informationFor(clients);
  const clientProgressMetrics = [];
  for (const client of clients) {
    const entries = await ProgressTracking.find({ Client: client._id }).sort({ Date: 1 });
    if (!entries.length) continue;
    const latest = (field) => entries.findLast((entry) => entry[field] != null)?.[field];
    clientProgressMetrics.push({
      _id: client._id,
      name: nameOf(info, client.User),
      progressTrackingCount: entries.length,
      latestWeight: latest("Weight"),
      latestBodyFat: latest("BodyFatPercentage"),
    });
  }
  clientProgressMetrics.sort((a, b) => b.progressTrackingCount - a.progressTrackingCount);
  res.json({ success: true, clientProgressMetrics });
});

const clients = express.Router();

clients.get("/", async (req, res) => {
  const [all, trainers] = await Promise.all([Client.find(), Trainer.find()]);
  const describe = await describer(all);
  res.json({
    success: true,
    Clients: all.map((client) => ({ ...describe(client), User: client.User })),
    ClientInformations: await informationFor(all),
    TrainerInformations: await informationFor(trainers),
  });
});

clients.get("/:clientId", async (req, res) => {
  const client = found(await Client.findById(id(req.params.clientId)), "Client");
  const trainer = client.Trainer ? await Trainer.findById(client.Trainer) : null;
  const describe = await describer([client]);
  res.json({
    success: true,
    Client: { ...describe(client), User: client.User },
    ClientInformation: await UserInformation.findOne({ User: client.User }),
    Trainer: trainer,
    TrainerInformation: trainer ? await UserInformation.findOne({ User: trainer.User }) : null,
    WorkoutPlans: await WorkoutPlan.find({ AssignedTo: client._id }),
    ProgressTrackings: await ProgressTracking.find({ Client: client._id }),
    MealPlans: await MealPlan.find({ AssignedTo: client._id }),
  });
});

/** Admin edit screens send {user, userInformation}; "user" holds the role's own fields. */
async function updatePerson(Model, documentId, fields, body, what) {
  const document = found(await Model.findById(id(documentId)), what);
  document.set(pick(body.user, fields));
  await document.save();
  const info = found(await UserInformation.findOne({ User: document.User }), "Profile");
  info.set(pick(body.userInformation, PERSON));
  await info.save();
  return { document, info };
}

clients.put("/:clientId", async (req, res) => {
  const { document, info } = await updatePerson(Client, req.params.clientId, CLIENT, req.body, "Client");
  res.json({ success: true, Client: document, UserInformation: info });
});

clients.delete("/:clientId/trainer", async (req, res) => {
  const client = found(await Client.findById(id(req.params.clientId)), "Client");
  await Client.updateOne({ _id: client._id }, { $unset: { Trainer: 1 } });
  await moveClient(client._id, null);
  res.json({ success: true, Client: await Client.findById(client._id) });
});

clients.post("/:clientId/:trainerId", async (req, res) => {
  const trainer = found(await Trainer.findById(id(req.params.trainerId)), "Trainer");
  const client = found(
    await Client.findByIdAndUpdate(id(req.params.clientId), { Trainer: trainer._id }, { new: true }),
    "Client",
  );
  await moveClient(client._id, trainer._id);
  res.json({ success: true, Client: await client.populate("Trainer") });
});

const trainers = express.Router();

trainers.get("/", async (req, res) => {
  const [all, people] = await Promise.all([Trainer.find(), Client.find()]);
  res.json({
    success: true,
    Trainers: all,
    Clients: people,
    TrainerInformations: await informationFor(all),
    ClientInformations: await informationFor(people),
  });
});

trainers.get("/:trainerId", async (req, res) => {
  const trainer = found(await Trainer.findById(id(req.params.trainerId)), "Trainer");
  const people = await Client.find({ Trainer: trainer._id });
  res.json({
    success: true,
    Trainer: trainer,
    TrainerInformation: await UserInformation.findOne({ User: trainer.User }),
    Clients: people,
    ClientInformation: await informationFor(people),
    WorkoutPlans: await WorkoutPlan.find({ CreatedBy: trainer._id }),
    ProgressTrackings: await ProgressTracking.find({ Client: { $in: people.map((c) => c._id) } }),
    MealPlans: await MealPlan.find({ CreatedBy: trainer._id }),
  });
});

trainers.put("/:trainerId", async (req, res) => {
  const { document, info } = await updatePerson(Trainer, req.params.trainerId, TRAINER, req.body, "Trainer");
  res.json({ success: true, Trainer: document, TrainerInformation: info });
});

trainers.delete("/:trainerId", async (req, res) => {
  const trainer = found(await Trainer.findById(id(req.params.trainerId)), "Trainer");
  await deleteAccount(found(await User.findById(trainer.User), "User"));
  res.json({ success: true, message: "Trainer deleted" });
});

const users = express.Router();

users.get("/", async (req, res) => {
  const [Users, UserInformations, Trainers, Clients, Admins] = await Promise.all(
    [User, UserInformation, Trainer, Client, Admin].map((model) => model.find()),
  );
  res.json({ success: true, Users, UserInformations, Trainers, Clients, Admins });
});

users.get("/:userId", async (req, res) => {
  const user = found(await User.findById(id(req.params.userId)), "User");
  const Role = { ADMIN: Admin, TRAINER: Trainer, CLIENT: Client }[user.role];
  res.json({
    success: true,
    User: user,
    UserInformation: await UserInformation.findOne({ User: user._id }),
    RoleData: await Role.findOne({ User: user._id }),
  });
});

users.put("/:userId", async (req, res) => {
  const user = found(await User.findById(id(req.params.userId)), "User");
  // Only these two. A role change would leave the old role's records behind.
  const changes = pick(req.body.user, ["Email", "Active"]);
  if (changes.Active === false && user._id.equals(req.user._id)) fail(400, "You cannot disable your own account");
  user.set(changes);
  await user.save();
  const info = await UserInformation.findOne({ User: user._id });
  if (info) {
    info.set(pick(req.body.userInformation, PERSON));
    await info.save();
  }
  res.json({ success: true, User: user, UserInformation: info });
});

users.delete("/:userId", async (req, res) => {
  const user = found(await User.findById(id(req.params.userId)), "User");
  if (user._id.equals(req.user._id)) fail(400, "You cannot delete your own account");
  await deleteAccount(user);
  res.json({ success: true, message: "User deleted" });
});

/** The same four routes for both kinds of plan. */
function planRoutes(Plan, key, fields) {
  const router = express.Router();
  const withPeople = async (plans) => {
    const describe = await describer(plans.flatMap((plan) => [plan.CreatedBy, ...plan.AssignedTo]));
    return plans.map((plan) => ({
      ...plan.toObject(),
      CreatedBy: describe(plan.CreatedBy),
      AssignedTo: plan.AssignedTo.map(describe),
    }));
  };
  const populated = (query) => query.populate("CreatedBy").populate("AssignedTo");
  const one = async (planId) => (await withPeople([found(await populated(Plan.findById(planId)), "Plan")]))[0];

  router.get("/", async (req, res) => res.json({ success: true, [`${key}s`]: await withPeople(await populated(Plan.find())) }));
  router.get("/:planId", async (req, res) => res.json({ success: true, [key]: await one(id(req.params.planId)) }));
  router.put("/:planId", async (req, res) => {
    const plan = found(await Plan.findById(id(req.params.planId)), "Plan");
    plan.set(pick(req.body, fields));
    if (req.body.AssignedTo !== undefined) {
      const ids = idList(req.body.AssignedTo);
      if ((await Client.countDocuments({ _id: { $in: ids } })) !== ids.length) fail(400, "Unknown client");
      plan.AssignedTo = ids;
    }
    await plan.save();
    res.json({ success: true, [key]: await one(plan._id) });
  });
  router.delete("/:planId", async (req, res) => {
    found(await Plan.findByIdAndDelete(id(req.params.planId)), "Plan");
    res.json({ success: true, message: "Plan deleted" });
  });
  return router;
}

const progress = express.Router();
const entry = async (trackingId) => found(await ProgressTracking.findById(id(trackingId)), "Progress entry");

const named = async (entries) => {
  await ProgressTracking.populate(entries, "Client");
  const describe = await describer(entries.map((each) => each.Client));
  return entries.map((each) => ({ ...each.toObject(), Client: describe(each.Client) }));
};

progress.get("/progress-tracking", async (req, res) => {
  res.json({ success: true, ProgressTrackings: await named(await ProgressTracking.find().sort({ Date: -1 })) });
});
progress.get("/progress-tracking/:trackingId", async (req, res) => {
  const document = await entry(req.params.trackingId);
  res.json({ success: true, ProgressTracking: (await named([document]))[0] });
});
progress.put("/progress-tracking/:trackingId", async (req, res) => {
  const document = await entry(req.params.trackingId);
  const fields = ["Date", "Weight", "BodyFatPercentage", "BodyMeasurements", "WorkoutProgress", "NutritionProgress", "Notes", "Mood", "EnergyLevel"];
  document.set(pick(req.body, fields));
  await document.save();
  res.json({ success: true, ProgressTracking: (await named([document]))[0] });
});
progress.delete("/progress-tracking/:trackingId", async (req, res) => {
  await (await entry(req.params.trackingId)).deleteOne();
  res.json({ success: true, message: "Progress entry deleted" });
});

const router = express.Router();
router.use("/analytics", analytics);
router.use("/clients", clients);
router.use("/trainers", trainers);
router.use("/users", users);
router.use("/progress", progress);
router.use(
  "/workout-plans",
  planRoutes(WorkoutPlan, "WorkoutPlan", ["Title", "Description", "DurationWeeks", "Difficulty", "Exercises", "IsPublic", "IsActive"]),
);
router.use(
  "/meal-plans",
  planRoutes(MealPlan, "MealPlan", ["Title", "Description", "DurationDays", "TotalCalories", "Macros", "Meals", "IsPublic", "IsActive"]),
);
module.exports = router;
