const Trainer = require("../../Models/Roles/Trainer");
const Client = require("../../Models/Roles/Client");
const User = require("../../Models/User/User");
const UserInformation = require("../../Models/User/UserInformation");
const WorkoutPlan = require("../../Models/Services/WorkoutPlan");
const ProgressTracking = require("../../Models/Services/ProgressTracking");
const MealPlan = require("../../Models/Services/MealPlan");

class AdminTrainerController {
  // Get all trainers
  async getAllTrainers(req, res) {
    try {
      const clients = await Client.find();
      const trainers = await Trainer.find();
      const ClientInformations = await UserInformation.find({
        User: { $in: clients.map((client) => client.User) },
      });

      const TrainerInformations = await UserInformation.find({
        User: { $in: trainers.map((trainer) => trainer.User) },
      });

      return res.status(200).json({
        success: true,
        Clients: clients,
        Trainers: trainers,
        ClientInformations: ClientInformations,
        TrainerInformations: TrainerInformations,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch trainers",
        error: error.message,
      });
    }
  }

  // Get trainer by ID
  async getTrainerById(req, res) {
    try {
      const { trainerId } = req.params;
      const trainer = await Trainer.findById(trainerId);
      const trainerInformation = await UserInformation.findOne({
        User: trainer.User,
      });
      const clients = await Client.find({ Trainer: trainerId });
      const clientInformation = await UserInformation.find({
        User: { $in: clients.map((client) => client.User) },
      });
      const workoutPlans = await WorkoutPlan.find({ CreatedBy: trainerId });
      const progressTrackings = await ProgressTracking.find({
        Client: { $in: clients.map((client) => client._id) },
      });
      const mealPlans = await MealPlan.find({ CreatedBy: trainerId });

      if (!trainer) {
        return res.status(404).json({
          success: false,
          message: "Trainer not found",
        });
      }

      return res.status(200).json({
        success: true,
        Trainer: trainer,
        TrainerInformation: trainerInformation,
        Clients: clients,
        ClientInformation: clientInformation,
        WorkoutPlans: workoutPlans,
        ProgressTrackings: progressTrackings,
        MealPlans: mealPlans,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch trainer",
        error: error.message,
      });
    }
  }

  // Update trainer
  async updateTrainer(req, res) {
    try {
      const { trainerId } = req.params;
      const userData = req.body.user;
      const userInformationData = req.body.userInformation;

      const trainer = await Trainer.findByIdAndUpdate(
        trainerId,
        { ...userData },
        {
          new: true,
        }
      );
      if (!trainer) {
        return res.status(404).json({
          success: false,
          message: "Trainer not found",
        });
      }
      const trainerInformation = await UserInformation.findOneAndUpdate(
        { User: trainer.User },
        userInformationData,
        { new: true }
      );
      if (!trainerInformation) {
        return res.status(404).json({
          success: false,
          message: "Trainer information not found",
        });
      }

      return res.status(200).json({
        success: true,
        Trainer: trainer,
        TrainerInformation: trainerInformation,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to update trainer",
        error: error.message,
      });
    }
  }

  // Delete trainer
  async deleteTrainer(req, res) {
    try {
      const { trainerId } = req.params;

      const trainer = await Trainer.findByIdAndDelete(trainerId);
      if (!trainer) {
        return res.status(404).json({
          success: false,
          message: "Trainer not found",
        });
      }

      const user = await User.findByIdAndDelete(trainer.User);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Trainer deleted successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete trainer",
        error: error.message,
      });
    }
  }
}

module.exports = new AdminTrainerController();
