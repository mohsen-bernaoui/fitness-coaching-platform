const express = require("express");
const router = express.Router();
const AdminMealPlansController = require("../../Controllers/Admin/AdminMealPlansController");
router.get("/meal-plans", AdminMealPlansController.getAllMealPlans);
router.get("/meal-plans/:planId", AdminMealPlansController.getMealPlanById);
router.put("/meal-plans/:planId", AdminMealPlansController.updateMealPlan);
router.delete("/meal-plans/:planId", AdminMealPlansController.deleteMealPlan);
module.exports = router;
