const express = require("express");
const router = express.Router();

const mealPlanController = require("../../Controllers/Trainer/MealPlanController");

// Meal Plan Routes
router.post("/meal-plans", mealPlanController.createMealPlan);
router.put("/:mealPlanId", mealPlanController.updateMealPlan);
router.get("/meal-plans", mealPlanController.getMealPlans);
router.post("/meal-plans/assign", mealPlanController.addMealPlanToClients);
router.delete(
  "/meal-plans/client",
  mealPlanController.removeMealPlanFromClients
);
router.get("/meal-plans/:clientId", mealPlanController.getClientMealPlans);
module.exports = router;
