const MealPlan = require("../../Models/Services/MealPlan");

class AdminMealPlansController {
  // Meal Plan operations
  async getAllMealPlans(req, res) {
    try {
      const mealPlans = await MealPlan.find()
        .populate("CreatedBy")
        .populate("AssignedTo");

      return res.status(200).json({
        success: true,
        MealPlans: mealPlans,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch meal plans",
        error: error.message,
      });
    }
  }
  async updateMealPlan(req, res) {
    try {
      const { mealPlanId } = req.params;
      const updateData = req.body;

      const mealPlan = await MealPlan.findByIdAndUpdate(
        mealPlanId,
        updateData,
        { new: true }
      ).populate("CreatedBy");

      if (!mealPlan) {
        return res.status(404).json({
          success: false,
          message: "Meal plan not found",
        });
      }

      return res.status(200).json({
        success: true,
        MealPlan: mealPlan,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to update meal plan",
        error: error.message,
      });
    }
  }
  async deleteMealPlan(req, res) {
    try {
      const { mealPlanId } = req.params;

      const mealPlan = await MealPlan.findByIdAndDelete(mealPlanId);

      if (!mealPlan) {
        return res.status(404).json({
          success: false,
          message: "Meal plan not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Meal plan deleted successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete meal plan",
        error: error.message,
      });
    }
  }
  async getMealPlanById(req, res) {
    try {
      const { mealPlanId } = req.params;

      const mealPlan = await MealPlan.findById(mealPlanId)
        .populate("CreatedBy")
        .populate("AssignedTo");

      if (!mealPlan) {
        return res.status(404).json({
          success: false,
          message: "Meal plan not found",
        });
      }

      return res.status(200).json({
        success: true,
        MealPlan: mealPlan,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch meal plan",
        error: error.message,
      });
    }
  }
}
module.exports = new AdminMealPlansController();
