const User = require("../../Models/User/User");
const Client = require("../../Models/Roles/Client");
const Trainer = require("../../Models/Roles/Trainer");
const MealPlan = require("../../Models/Services/MealPlan");
const WorkoutPlan = require("../../Models/Services/WorkoutPlan");
const ProgressTracking = require("../../Models/Services/ProgressTracking");

class AdminAnalyticsController {
  // Get general platform statistics
  async getPlatformStats(req, res) {
    try {
      const [
        users,
        clients,
        trainers,
        mealPlans,
        workoutPlans,
        progressTrackings,
      ] = await Promise.all([
        User.countDocuments(),
        Client.countDocuments(),
        Trainer.countDocuments(),
        MealPlan.countDocuments(),
        WorkoutPlan.countDocuments(),
        ProgressTracking.countDocuments(),
      ]);

      return res.status(200).json({
        success: true,
        stats: {
          totalUsers: users,
          totalClients: clients,
          totalTrainers: trainers,
          totalMealPlans: mealPlans,
          totalWorkoutPlans: workoutPlans,
          totalProgressTrackings: progressTrackings,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch platform statistics",
        error: error.message,
      });
    }
  }

  // Get user growth over time
  async getUserGrowth(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]);

      return res.status(200).json({
        success: true,
        userGrowth: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch user growth data",
        error: error.message,
      });
    }
  }

  // Get trainer performance metrics
  async getTrainerPerformance(req, res) {
    try {
      const trainers = await Trainer.aggregate([
        {
          $lookup: {
            from: "clients",
            localField: "_id",
            foreignField: "Trainer",
            as: "clients",
          },
        },
        {
          $lookup: {
            from: "workoutplans",
            localField: "_id",
            foreignField: "CreatedBy",
            as: "workoutPlans",
          },
        },
        {
          $lookup: {
            from: "mealplans",
            localField: "_id",
            foreignField: "CreatedBy",
            as: "mealPlans",
          },
        },
        {
          $project: {
            name: 1,
            clientCount: { $size: "$clients" },
            workoutPlanCount: { $size: "$workoutPlans" },
            mealPlanCount: { $size: "$mealPlans" },
            averageRating: "$Rating.average",
            ratingCount: "$Rating.count",
          },
        },
        { $sort: { clientCount: -1 } },
      ]);

      return res.status(200).json({
        success: true,
        trainerPerformance: trainers,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch trainer performance data",
        error: error.message,
      });
    }
  }

  // Get client progress metrics
  async getClientProgressMetrics(req, res) {
    try {
      const clients = await Client.aggregate([
        {
          $lookup: {
            from: "progresstrackings",
            localField: "_id",
            foreignField: "Client",
            as: "progressTrackings",
          },
        },
        {
          $project: {
            name: 1,
            progressTrackingCount: { $size: "$progressTrackings" },
            latestWeight: { $arrayElemAt: ["$progressTrackings.Weight", -1] },
            latestBodyFat: {
              $arrayElemAt: ["$progressTrackings.BodyFatPercentage", -1],
            },
          },
        },
        { $match: { progressTrackingCount: { $gt: 0 } } },
        { $sort: { progressTrackingCount: -1 } },
      ]);

      return res.status(200).json({
        success: true,
        clientProgressMetrics: clients,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch client progress metrics",
        error: error.message,
      });
    }
  }
}

module.exports = new AdminAnalyticsController();
