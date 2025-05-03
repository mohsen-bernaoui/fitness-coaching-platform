const Client = require("../../Models/Roles/Client");
const MealPlan = require("../../Models/Services/MealPlan");
const UserInformation = require("../../Models/User/UserInformation");

class TrainerMealPlanController {
  // Create new meal plan
  async createMealPlan(req, res) {
    try {
      const {
        Title,
        Description,
        AssignedTo,
        DurationDays,
        TotalCalories,
        Macros,
        Meals,
        IsPublic,
      } = req.body;

      const newPlan = new MealPlan({
        Title,
        Description,

        AssignedTo,
        DurationDays,
        TotalCalories,
        Macros,
        Meals,
        IsPublic,
      });
      const CreatedBy = req.IDs.TrainerId; // Assuming trainerId is available in req.IDs
      newPlan.CreatedBy = CreatedBy; // Set the CreatedBy field to the trainer's ID

      await newPlan.save();

      res.status(201).json({
        success: true,
        MealPlan: newPlan,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update meal plan
  async updateMealPlan(req, res) {
    try {
      const { mealPlanId } = req.params;
      const updateData = req.body;

      if (!req.IDs.MealPlanIds.includes(mealPlanId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to update this plan",
        });
      }

      const updatedPlan = await MealPlan.findByIdAndUpdate(
        mealPlanId,
        updateData,
        { new: true }
      );

      res.status(200).json({
        success: true,
        MealPlan: updatedPlan,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all meal plans
  async getMealPlans(req, res) {
    try {
      const plans = await MealPlan.find({ _id: { $in: req.IDs.MealPlanIds } });

      res.status(200).json({
        success: true,
        MealPlan: plans,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Add meal plan to client(s)
  async addMealPlanToClients(req, res) {
    try {
      const { mealPlanId, clientIds } = req.body;
      const trainerId = req.IDs.TrainerId;

      // Verify the meal plan belongs to the trainer
      const mealPlan = await MealPlan.findOne({
        _id: mealPlanId,
        CreatedBy: trainerId,
      });

      if (!mealPlan) {
        return res.status(404).json({
          success: false,
          message: "Meal plan not found or not authorized",
        });
      }

      // Verify all clients belong to the trainer
      const clients = await Client.find({
        _id: { $in: clientIds },
        Trainer: trainerId,
      });

      if (clients.length !== clientIds.length) {
        return res.status(400).json({
          success: false,
          message: "Some clients don't exist or don't belong to you",
        });
      }

      // Add clients to meal plan
      const updatedMealPlan = await MealPlan.findByIdAndUpdate(
        mealPlanId,
        { $addToSet: { AssignedTo: { $each: clientIds } } },
        { new: true }
      );

      res.status(200).json({
        success: true,
        message: "Meal plan assigned to clients successfully",
        MealPlan: updatedMealPlan,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Remove meal plan from client(s)
  async removeMealPlanFromClients(req, res) {
    try {
      const { mealPlanId, clientIds } = req.body;
      const trainerId = req.IDs.TrainerId;

      // Verify the meal plan belongs to the trainer
      const mealPlan = await MealPlan.findOne({
        _id: mealPlanId,
        CreatedBy: trainerId,
      });

      if (!mealPlan) {
        return res.status(404).json({
          success: false,
          message: "Meal plan not found or not authorized",
        });
      }

      // Remove clients from meal plan
      const updatedMealPlan = await MealPlan.findByIdAndUpdate(
        mealPlanId,
        { $pull: { AssignedTo: { $in: clientIds } } },
        { new: true }
      );

      res.status(200).json({
        success: true,
        message: "Meal plan removed from clients successfully",
        MealPlan: updatedMealPlan,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get meal plans assigned to a specific client
  async getClientMealPlans(req, res) {
    try {
      const { clientId } = req.params;
      const trainerId = req.IDs.TrainerId;

      // Verify client belongs to trainer and get client data
      const client = await Client.findOne({
        _id: clientId,
        Trainer: trainerId,
      }).populate("User");

      if (!client) {
        return res.status(403).json({
          success: false,
          message: "Client not found or not authorized",
        });
      }

      // Get client's user information
      const clientInformation = await UserInformation.findOne({
        User: client.User._id,
      });

      // Find all meal plans assigned to this client
      const mealPlans = await MealPlan.find({
        AssignedTo: clientId,
        CreatedBy: trainerId,
      });

      res.status(200).json({
        success: true,
        Client: client,
        ClientInformation: clientInformation,
        MealPlans: mealPlans,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
module.exports = new TrainerMealPlanController();
