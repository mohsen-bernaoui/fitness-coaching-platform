const Client = require("../../Models/Roles/Client");
const ProgressTracking = require("../../Models/Services/ProgressTracking");
const UserInformation = require("../../Models/User/UserInformation");

class TrainerProgressController {
  constructor() {
    // Bind all methods that use 'this'
    this.getClientProgress = this.getClientProgress.bind(this);
    this.getProgressAnalytics = this.getProgressAnalytics.bind(this);
    this._calculateWorkoutCompletion =
      this._calculateWorkoutCompletion.bind(this);
    this._calculateNutritionAdherence =
      this._calculateNutritionAdherence.bind(this);
    this._calculateMoodDistribution =
      this._calculateMoodDistribution.bind(this);
  }

  // Get client progress
  async getClientProgress(req, res) {
    try {
      const { clientId } = req.params;

      if (!req.IDs.TrainerClientIds.includes(clientId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to view this client's progress",
        });
      }
      const client = await Client.findById(clientId).select("User").exec();
      if (!client) {
        return res.status(404).json({
          success: false,
          message: "Client not found",
        });
      }
      const progress = await ProgressTracking.find({ Client: clientId });

      // Get the user information for the client
      const userInformation = await UserInformation.findOne({
        User: client.User,
      })
        .select("FirstName LastName Height Weight FitnessLevel")
        .exec();

      res.status(200).json({
        success: true,
        ProgressTracking: progress,
        ClientUserInfo: userInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get progress analytics
  async getProgressAnalytics(req, res) {
    try {
      const { clientId } = req.params;

      if (!req.IDs.TrainerClientIds.includes(clientId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to view this client's progress",
        });
      }

      const progress = await ProgressTracking.find({ Client: clientId }).sort({
        Date: 1,
      });
      const ClientUser = await Client.findById(clientId);
      const ClientUserInfo = await UserInformation.findById(ClientUser.User);

      // Basic analytics
      const analytics = {
        weightTrend: progress.map((p) => ({ date: p.Date, weight: p.Weight })),
        bodyFatTrend: progress.map((p) => ({
          date: p.Date,
          bodyFat: p.BodyFatPercentage,
        })),
        workoutCompletion: this._calculateWorkoutCompletion(progress),
        nutritionAdherence: this._calculateNutritionAdherence(progress),
        moodDistribution: this._calculateMoodDistribution(progress),
      };

      res.status(200).json({
        success: true,
        ProgressTracking: progress,
        Analytics: analytics,
        ClientUserInfo: ClientUserInfo,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Helper methods for analytics
  _calculateWorkoutCompletion(progressEntries) {
    const completedWorkouts = progressEntries.filter(
      (entry) => entry.WorkoutProgress && entry.WorkoutProgress.length > 0
    );
    const totalWorkouts = progressEntries.length;
    return {
      completed: completedWorkouts.length,
      total: totalWorkouts,
      completionRate:
        totalWorkouts > 0
          ? (completedWorkouts.length / totalWorkouts) * 100
          : 0,
    };
  }

  _calculateNutritionAdherence(progressEntries) {
    const adheredEntries = progressEntries.filter(
      (entry) => entry.NutritionAdherence && entry.NutritionAdherence.length > 0
    );
    const totalEntries = progressEntries.length;
    return {
      adhered: adheredEntries.length,
      total: totalEntries,
      adherenceRate:
        totalEntries > 0 ? (adheredEntries.length / totalEntries) * 100 : 0,
    };
  }

  _calculateMoodDistribution(progressEntries) {
    const moodCounts = {
      excellent: 0,
      good: 0,
      neutral: 0,
      poor: 0,
      terrible: 0,
    };

    progressEntries.forEach((entry) => {
      if (entry.Mood) moodCounts[entry.Mood]++;
    });

    return moodCounts;
  }
}

module.exports = new TrainerProgressController();
