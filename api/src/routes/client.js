const express = require("express");
const { UserInformation, WorkoutPlan, MealPlan, ProgressTracking, CheckIn } = require("../models");
const { weekStart } = require("../week");
const { fail, pick, id } = require("../http");
const { PERSON } = require("../accounts");

// Everything here is scoped by req.client, which comes from the session and never from the request.
const mine = (Plan, req) => Plan.find({ AssignedTo: req.client._id });

async function myPlan(Plan, req, planId) {
  return (await Plan.findOne({ _id: id(planId), AssignedTo: req.client._id })) ?? fail(403, "That plan is not yours");
}

/** Today's progress entry, so one day of logging stays in one record. */
async function today(req) {
  const midnight = new Date();
  midnight.setHours(0, 0, 0, 0);
  return (
    (await ProgressTracking.findOne({ Client: req.client._id, Date: { $gte: midnight } })) ??
    new ProgressTracking({ Client: req.client._id })
  );
}

const plans = express.Router();
plans.get("/workout", async (req, res) => res.json({ success: true, WorkoutPlans: await mine(WorkoutPlan, req) }));
plans.get("/meal", async (req, res) => res.json({ success: true, MealPlans: await mine(MealPlan, req) }));
plans.get("/workout/:planId", async (req, res) =>
  res.json({ success: true, WorkoutPlan: await myPlan(WorkoutPlan, req, req.params.planId) }),
);
plans.get("/meal/:planId", async (req, res) =>
  res.json({ success: true, MealPlan: await myPlan(MealPlan, req, req.params.planId) }),
);

const progress = express.Router();

progress.post("/body-metrics", async (req, res) => {
  const entry = await today(req);
  entry.set(pick(req.body, ["Weight", "BodyFatPercentage", "BodyMeasurements"]));
  res.status(201).json({ success: true, ProgressTracking: await entry.save() });
});

progress.post("/workout", async (req, res) => {
  const plan = await myPlan(WorkoutPlan, req, req.body.WorkoutPlanId);
  const entry = await today(req);
  entry.WorkoutProgress.push({
    WorkoutPlan: plan._id,
    CompletedExercises: [
      { ...pick(req.body, ["ExerciseId", "SetsCompleted", "RepsCompleted", "WeightUsed", "Notes"]), DateCompleted: new Date() },
    ],
  });
  res.json({ success: true, ProgressTracking: await entry.save() });
});

progress.post("/nutrition", async (req, res) => {
  const plan = await myPlan(MealPlan, req, req.body.MealPlanId);
  const entry = await today(req);
  entry.NutritionProgress.push({
    MealPlan: plan._id,
    DateLogged: new Date(),
    MealsConsumed: [pick(req.body, ["MealId", "Portion"])],
    ...pick(req.body, ["WaterIntake", "CaloriesConsumed"]),
  });
  res.json({ success: true, ProgressTracking: await entry.save() });
});

progress.get("/progress", async (req, res) => {
  res.json({ success: true, ProgressTracking: await ProgressTracking.find({ Client: req.client._id }).sort({ Date: -1 }) });
});

const profile = express.Router();

profile.put("/personal-info", async (req, res) => {
  const info = (await UserInformation.findOne({ User: req.user._id })) ?? fail(404, "Profile not found");
  info.set(pick(req.body, PERSON));
  res.json({ success: true, UserInformation: await info.save() });
});

async function updateClient(req, res, fields) {
  req.client.set(pick(req.body, fields));
  res.json({ success: true, Client: await req.client.save() });
}

profile.put("/fitness-goals", (req, res) => updateClient(req, res, ["FitnessGoals"]));
profile.put("/workout-preferences", (req, res) => updateClient(req, res, ["PreferredWorkoutTypes"]));
profile.put("/dietary-restrictions", (req, res) => updateClient(req, res, ["DietaryPreferences", "Restrictions"]));

profile.get("/profile", async (req, res) => {
  const info = (await UserInformation.findOne({ User: req.user._id })) ?? fail(404, "Profile not found");
  res.json({ success: true, Client: req.client, UserInformation: info });
});

const checkIns = express.Router();
checkIns.get("/", async (req, res) => {
  const found = await CheckIn.find({ Client: req.client._id }).sort({ Week: -1 }).limit(52);
  res.json({ success: true, Week: weekStart(), CheckIns: found });
});
checkIns.put("/current", async (req, res) => {
  const week = { Client: req.client._id, Week: weekStart() };
  const checkIn = (await CheckIn.findOne(week)) ?? new CheckIn(week);
  if (checkIn.FeedbackAt) fail(409, "Your coach already answered this week's check-in");
  checkIn.set(pick(req.body, ["Weight", "SleepHours", "Energy", "Note"]));
  res.json({ success: true, CheckIn: await checkIn.save() });
});

const router = express.Router();
router.use("/check-ins", checkIns);
router.use("/plans", plans);
router.use("/progress", progress);
router.use("/profile", profile);
module.exports = router;
