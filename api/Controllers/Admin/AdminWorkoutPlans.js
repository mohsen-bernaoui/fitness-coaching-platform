const WorkoutPlan = require("../../Models/Services/WorkoutPlan");

class AdminWorkoutPlansController {
  // Workout Plan operations
  async getAllWorkoutPlans(req, res) {
    try {
      const workoutPlans = await WorkoutPlan.find()
        .populate("CreatedBy")
        .populate("AssignedTo");

      return res.status(200).json({
        success: true,
        WorkoutPlans: workoutPlans,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch workout plans",
        error: error.message,
      });
    }
  }
  async updateWorkoutPlan(req, res) {
    try {
      const { workoutPlanId } = req.params;
      const updateData = req.body;

      const workoutPlan = await WorkoutPlan.findByIdAndUpdate(
        workoutPlanId,
        updateData,
        { new: true }
      ).populate("CreatedBy");

      if (!workoutPlan) {
        return res.status(404).json({
          success: false,
          message: "Workout plan not found",
        });
      }

      return res.status(200).json({
        success: true,
        WorkoutPlan: workoutPlan,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to update workout plan",
        error: error.message,
      });
    }
  }
  async deleteWorkoutPlan(req, res) {
    try {
      const { workoutPlanId } = req.params;

      const workoutPlan = await WorkoutPlan.findByIdAndDelete(workoutPlanId);

      if (!workoutPlan) {
        return res.status(404).json({
          success: false,
          message: "Workout plan not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Workout plan deleted successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete workout plan",
        error: error.message,
      });
    }
  }
  async getWorkoutPlanById(req, res) {
    try {
      const { workoutPlanId } = req.params;

      const workoutPlan = await WorkoutPlan.findById(workoutPlanId)
        .populate("CreatedBy")
        .populate("AssignedTo");

      if (!workoutPlan) {
        return res.status(404).json({
          success: false,
          message: "Workout plan not found",
        });
      }
      return res.status(200).json({
        success: true,
        WorkoutPlan: workoutPlan,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch workout plan",
        error: error.message,
      });
    }
  }
}
module.exports = new AdminWorkoutPlansController();
