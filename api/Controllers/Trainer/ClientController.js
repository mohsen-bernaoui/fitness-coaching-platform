const Client = require("../../Models/Roles/Client");
const Trainer = require("../../Models/Roles/Trainer");
const UserInformation = require("../../Models/User/UserInformation");

class TrainerClientController {
  // Get all assigned clients
  async getClients(req, res) {
    try {
      const TrainerClientIds = req.IDs.TrainerClientIds;

      // Get all clients and their user information in parallel
      const [clients, userInformations] = await Promise.all([
        Client.find({ _id: { $in: TrainerClientIds } }),
        UserInformation.find({
          User: {
            $in: await Client.find({ _id: { $in: TrainerClientIds } }).distinct(
              "User"
            ),
          },
        }),
      ]);

      res.status(200).json({
        success: true,
        Clients: clients,
        UserInformations: userInformations,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  // Get client details
  async getClientDetails(req, res) {
    try {
      const { clientId } = req.params;

      if (!req.IDs.trainerClientIds.includes(clientId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to access this client",
        });
      }

      const client = await Client.findById(clientId)
        .populate("User")
        .populate("UserInformation");

      res.status(200).json({
        success: true,
        Client: client,
        UserInformation: client.UserInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Add client to trainer's list
  async addClient(req, res) {
    try {
      const { clientId } = req.body;

      const updatedTrainer = await Trainer.findByIdAndUpdate(
        req.IDs.TrainerId,
        { $addToSet: { Clients: clientId } },
        { new: true }
      );

      await Client.findByIdAndUpdate(clientId, { Trainer: req.IDs.TrainerId });

      res.status(200).json({
        success: true,
        Trainer: updatedTrainer,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Remove client from trainer's list
  async removeClient(req, res) {
    try {
      const { clientId } = req.params;

      const updatedTrainer = await Trainer.findByIdAndUpdate(
        req.IDs.TrainerId,
        { $pull: { Clients: clientId } },
        { new: true }
      );

      await Client.findByIdAndUpdate(clientId, { $unset: { Trainer: 1 } });

      res.status(200).json({
        success: true,
        Trainer: updatedTrainer,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
  // Get all clients without a trainer
  async getClientsWithoutTrainer(req, res) {
    try {
      // Find clients where Trainer field is null or undefined
      const clients = await Client.find({
        Trainer: { $exists: false },
      });

      // Get all user information for these clients
      const userInformations = await UserInformation.find({
        User: { $in: clients.map((c) => c.User) },
      });

      res.status(200).json({
        success: true,
        Clients: clients,
        UserInformations: userInformations,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  // Assign multiple clients to trainer
  async assignClientsToTrainer(req, res) {
    try {
      const { clientIds } = req.body.clientIds;
      const trainerId = req.IDs.TrainerId;

      // Validate input
      if (!clientIds || !Array.isArray(clientIds)) {
        return res.status(400).json({
          success: false,
          message: "Invalid client IDs provided",
        });
      }

      // Check if clients exist and don't already have a trainer
      const clients = await Client.find({
        _id: { $in: clientIds },
        Trainer: { $exists: false },
      });

      if (clients.length !== clientIds.length) {
        return res.status(400).json({
          success: false,
          message: "Some clients don't exist or already have a trainer",
        });
      }

      // Update clients with trainer reference
      await Client.updateMany(
        { _id: { $in: clientIds } },
        { Trainer: trainerId }
      );

      // Add clients to trainer's Clients array
      const updatedTrainer = await Trainer.findByIdAndUpdate(
        trainerId,
        { $addToSet: { Clients: { $each: clientIds } } },
        { new: true }
      );

      res.status(200).json({
        success: true,
        message: "Clients assigned successfully",
        Trainer: updatedTrainer,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
module.exports = new TrainerClientController();
