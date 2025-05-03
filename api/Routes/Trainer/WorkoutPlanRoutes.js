const express = require("express");
const router = express.Router();
const workoutPlanController = require("../../Controllers/Trainer/WorkoutPlanController");

// Workout Plan CRUD Routes
router.post("/workout-plans", workoutPlanController.createWorkoutPlan);
router.put(
  "/workout-plans/:workoutPlanId",
  workoutPlanController.updateWorkoutPlan
);
router.get("/workout-plans", workoutPlanController.getWorkoutPlans);
router.patch(
  "/workout-plans/:workoutPlanId/toggle",
  workoutPlanController.togglePlanStatus
);

// Workout Plan Client Management Routes
router.post(
  "/workout-plans/manage",
  workoutPlanController.manageClientWorkoutPlan
);
router.get(
  "/workout-plans/:workoutPlanId/clients",
  workoutPlanController.getClientsWithWorkoutPlan
);
router.get(
  "/clients/workout-plans",
  workoutPlanController.getClientsWorkoutPlans
);

module.exports = router;
