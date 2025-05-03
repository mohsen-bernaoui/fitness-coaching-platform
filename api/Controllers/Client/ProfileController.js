const Client = require("../../Models/Roles/Client");
const UserInformation = require("../../Models/User/UserInformation");

class ClientProfileController {
  // Complete/Update personal information
  async updatePersonalInfo(req, res) {
    try {
      const { UserInformationId } = req.IDs;
      const updateData = req.body;

      const updatedInfo = await UserInformation.findByIdAndUpdate(
        UserInformationId,
        updateData,
        { new: true, runValidators: true }
      );

      res.status(200).json({
        success: true,
        UserInformation: updatedInfo,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Set fitness goals
  async setFitnessGoals(req, res) {
    try {
      const { ClientId } = req.IDs;
      const { FitnessGoals } = req.body;

      const updatedClient = await Client.findByIdAndUpdate(
        ClientId,
        { FitnessGoals },
        { new: true, runValidators: true }
      );

      res.status(200).json({
        success: true,
        Client: updatedClient,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Update workout preferences
  async updateWorkoutPreferences(req, res) {
    try {
      const { ClientId } = req.IDs;
      const { PreferredWorkoutTypes } = req.body;

      const updatedClient = await Client.findByIdAndUpdate(
        ClientId,
        { PreferredWorkoutTypes: PreferredWorkoutTypes },
        { new: true, runValidators: true }
      );

      res.status(200).json({
        success: true,
        Client: updatedClient,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Update dietary restrictions
  async updateDietaryRestrictions(req, res) {
    try {
      const { ClientId } = req.IDs;
      const { DietaryPreferences, Restrictions } = req.body;

      const updatedClient = await Client.findByIdAndUpdate(
        ClientId,
        { DietaryPreferences, Restrictions },
        { new: true, runValidators: true }
      );

      res.status(200).json({
        success: true,
        Client: updatedClient,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}
module.exports = new ClientProfileController();
