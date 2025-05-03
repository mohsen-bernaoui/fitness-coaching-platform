const ProgressTracking = require("../../Models/Services/ProgressTracking");

class ClientProgressController {
  // Log weight and measurements
  async logBodyMetrics(req, res) {
    try {
      const { ClientId } = req.IDs;
      const { Weight, BodyFatPercentage, BodyMeasurements } = req.body;

      const newEntry = await ProgressTracking.create({
        Client: ClientId,
        Weight,
        BodyFatPercentage,
        BodyMeasurements,
      });

      res.status(201).json({
        success: true,
        ProgressTracking: newEntry,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Record completed workouts
  async logWorkoutProgress(req, res) {
    try {
      const { ClientId, WorkoutPlanIds } = req.IDs;
      const {
        WorkoutPlanId,
        ExerciseId,
        SetsCompleted,
        RepsCompleted,
        WeightUsed,
        Notes,
      } = req.body;

      if (!WorkoutPlanIds.includes(WorkoutPlanId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to log progress for this workout plan",
        });
      }

      const progress = await ProgressTracking.findOneAndUpdate(
        { Client: ClientId },
        {
          $push: {
            WorkoutProgress: {
              WorkoutPlan: WorkoutPlanId,
              CompletedExercises: {
                ExerciseId,
                DateCompleted: new Date(),
                SetsCompleted,
                RepsCompleted,
                WeightUsed,
                Notes,
              },
            },
          },
        },
        { new: true, upsert: true }
      );

      res.status(200).json({
        success: true,
        ProgressTracking: progress,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Track nutrition intake
  async logNutritionProgress(req, res) {
    try {
      const { ClientId, MealPlanIds } = req.IDs;
      const { MealPlanId, MealId, Portion, WaterIntake, CaloriesConsumed } =
        req.body;

      if (!MealPlanIds.includes(MealPlanId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to log progress for this meal plan",
        });
      }

      const progress = await ProgressTracking.findOneAndUpdate(
        { Client: ClientId },
        {
          $push: {
            NutritionProgress: {
              MealPlan: MealPlanId,
              DateLogged: new Date(),
              MealsConsumed: { MealId, Portion },
              WaterIntake,
              CaloriesConsumed,
            },
          },
        },
        { new: true, upsert: true }
      );

      res.status(200).json({
        success: true,
        ProgressTracking: progress,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get all progress tracking data
  async getProgressData(req, res) {
    try {
      const { ClientId } = req.IDs;

      const progressData = await ProgressTracking.find({
        Client: ClientId,
      }).sort({ Date: -1 });

      res.status(200).json({
        success: true,
        ProgressTracking: progressData,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}
module.exports = new ClientProgressController();
