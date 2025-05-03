const express = require("express");
const router = express.Router();
const AdminWorkoutPlansController = require("../../Controllers/Admin/AdminWorkoutPlans");

router.get("/workout-plans", AdminWorkoutPlansController.getAllWorkoutPlans);
router.put(
  "/workout-plans/:planId",
  AdminWorkoutPlansController.updateWorkoutPlan
);
router.delete(
  "/workout-plans/:planId",
  AdminWorkoutPlansController.deleteWorkoutPlan
);
router.get(
  "/workout-plans/:planId",
  AdminWorkoutPlansController.getWorkoutPlanById
);
module.exports = router;
