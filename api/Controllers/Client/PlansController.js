const WorkoutPlan = require("../../Models/Services/WorkoutPlan");
const MealPlan = require("../../Models/Services/MealPlan");
class ClientPlansController {
  // Get all assigned workout plans
  async getWorkoutPlans(req, res) {
    try {
      const { WorkoutPlanIds } = req.IDs;
      console.log("🚀 ~ ClientPlansController ~ getWorkoutPlans ~ req.IDs:", req.IDs)

      const workoutPlans = await WorkoutPlan.find({
        _id: { $in: WorkoutPlanIds },
      });

      res.status(200).json({
        success: true,
        WorkoutPlans: workoutPlans,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get all assigned meal plans
  async getMealPlans(req, res) {
    try {
      const { MealPlanIds } = req.IDs;

      const mealPlans = await MealPlan.find({
        _id: { $in: MealPlanIds },
      });

      res.status(200).json({
        success: true,
        MealPlans: mealPlans,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get specific workout plan details
  async getWorkoutPlanDetails(req, res) {
    try {
      const { WorkoutPlanIds } = req.IDs;
      const planId = req.params.planId;

      if (!WorkoutPlanIds.includes(planId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to access this workout plan",
        });
      }

      const plan = await WorkoutPlan.findById(planId);
      if (!plan) {
        return res.status(404).json({
          success: false,
          message: "Workout plan not found",
        });
      }

      res.status(200).json({
        success: true,
        WorkoutPlan: plan,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get specific meal plan details
  async getMealPlanDetails(req, res) {
    try {
      const { MealPlanIds } = req.IDs;
      const planId = req.params.planId;

      if (!MealPlanIds.includes(planId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to access this meal plan",
        });
      }

      const plan = await MealPlan.findById(planId);
      if (!plan) {
        return res.status(404).json({
          success: false,
          message: "Meal plan not found",
        });
      }

      res.status(200).json({
        success: true,
        MealPlan: plan,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}
module.exports = new ClientPlansController();
