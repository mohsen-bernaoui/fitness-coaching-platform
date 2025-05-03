const express = require("express");
const ClientPlansController = require("../../Controllers/Client/PlansController");

const router = express.Router();

// Plan Access Routes
router.get("/workout", ClientPlansController.getWorkoutPlans);
router.get("/workout/:planId", ClientPlansController.getWorkoutPlanDetails);
router.get("/meal", ClientPlansController.getMealPlans);
router.get("/meal/:planId", ClientPlansController.getMealPlanDetails);

module.exports = router;
