const express = require("express");
const router = express.Router();
const AdminMealPlansController = require("../../Controllers/Admin/AdminMealPlansController");
router.get("", AdminMealPlansController.getAllMealPlans);
router.get("/:planId", AdminMealPlansController.getMealPlanById);
router.put("/:planId", AdminMealPlansController.updateMealPlan);
router.delete("/:planId", AdminMealPlansController.deleteMealPlan);
module.exports = router;
