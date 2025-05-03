const Client = require("../../Models/Roles/Client");
const Trainer = require("../../Models/Roles/Trainer");
const ProgressTracking = require("../../Models/Services/ProgressTracking");
const WorkoutPlan = require("../../Models/Services/WorkoutPlan");
const MealPlan = require("../../Models/Services/MealPlan");
const User = require("../../Models/User/User");
const UserInformation = require("../../Models/User/UserInformation");

class AdminClientController {
  // Get all clients
  async getAllClients(req, res) {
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
        ClientInformations: ClientInformations,
        TrainerInformations: TrainerInformations,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch clients",
        error: error.message,
      });
    }
  }

  // Get client by ID
  async getClientById(req, res) {
    try {
      const { clientId } = req.params;
      const client = await Client.findById(clientId);
      const clientInformation = await UserInformation.findOne({
        User: client.User,
      });
      const trainer = await Trainer.findById(client.Trainer);
      const trainerInformation = await UserInformation.findOne({
        User: trainer.User,
      });
      const workoutPlans = await WorkoutPlan.find({ Client: clientId });
      const progressTrackings = await ProgressTracking.find({
        Client: clientId,
      });
      const mealPlans = await MealPlan.find({ Client: clientId });
      if (!client) {
        return res.status(404).json({
          success: false,
          message: "Client not found",
        });
      }

      return res.status(200).json({
        success: true,
        Client: client,
        ClientInformation: clientInformation,
        Trainer: trainer,
        TrainerInformation: trainerInformation,
        WorkoutPlans: workoutPlans,
        ProgressTrackings: progressTrackings,
        MealPlans: mealPlans,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch client",
        error: error.message,
      });
    }
  }

  // Update client
  async updateClient(req, res) {
    try {
      const { clientId } = req.params;
      const userData = req.body.user;
      const userInformationData = req.body.userInformation;

      const client = await Client.findByIdAndUpdate(clientId, userData, {
        new: true,
      });
      const userInformation = await UserInformation.findOneAndUpdate(
        { User: client.User },
        userInformationData,
        { new: true }
      );
      if (!client) {
        return res.status(404).json({
          success: false,
          message: "Client not found",
        });
      }

      return res.status(200).json({
        success: true,
        Client: client,
        UserInformation: userInformation,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to update client",
        error: error.message,
      });
    }
  }

  // Assign trainer to client
  async assignTrainer(req, res) {
    try {
      const { clientId, trainerId } = req.params;

      const client = await Client.findByIdAndUpdate(
        clientId,
        { Trainer: trainerId },
        { new: true }
      ).populate("Trainer");

      if (!client) {
        return res.status(404).json({
          success: false,
          message: "Client not found",
        });
      }

      // Also add client to trainer's Clients array
      await Trainer.findByIdAndUpdate(
        client.Trainer,
        { $addToSet: { Clients: clientId } },
        { new: true }
      );

      return res.status(200).json({
        success: true,
        Client: client,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to assign trainer",
        error: error.message,
      });
    }
  }

  // Unassign trainer from client
  async unassignTrainer(req, res) {
    try {
      const { clientId } = req.params;

      const client = await Client.findByIdAndUpdate(
        clientId,
        { Trainer: null },
        { new: true }
      ).populate("Trainer");

      if (!client) {
        return res.status(404).json({
          success: false,
          message: "Client not found",
        });
      }

      // Also remove client from trainer's Clients array
      await Trainer.findByIdAndUpdate(
        client.Trainer,
        { $pull: { Clients: clientId } },
        { new: true }
      );

      return res.status(200).json({
        success: true,
        Client: client,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to unassign trainer",
        error: error.message,
      });
    }
  }
}

module.exports = new AdminClientController();
