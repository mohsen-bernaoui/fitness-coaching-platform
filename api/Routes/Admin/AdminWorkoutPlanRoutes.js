const express = require("express");
const router = express.Router();
const AdminWorkoutPlansController = require("../../Controllers/Admin/AdminWorkoutPlans");

router.get("", AdminWorkoutPlansController.getAllWorkoutPlans);
router.put("/:planId", AdminWorkoutPlansController.updateWorkoutPlan);
router.delete("/:planId", AdminWorkoutPlansController.deleteWorkoutPlan);
router.get("/:planId", AdminWorkoutPlansController.getWorkoutPlanById);
module.exports = router;
