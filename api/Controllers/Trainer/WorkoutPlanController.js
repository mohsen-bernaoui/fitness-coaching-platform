const Client = require("../../Models/Roles/Client");
const WorkoutPlan = require("../../Models/Services/WorkoutPlan");
const UserInformation = require("../../Models/User/UserInformation");
class TrainerWorkoutPlanController {
  // Create new workout plan
  async createWorkoutPlan(req, res) {
    try {
      const {
        Title,
        Description,
        AssignedTo,
        DurationWeeks,
        Difficulty,
        Exercises,
        IsPublic,
      } = req.body;

      const newPlan = new WorkoutPlan({
        Title,
        Description,
        CreatedBy: req.IDs.TrainerId,
        AssignedTo,
        DurationWeeks,
        Difficulty,
        Exercises,
        IsPublic,
      });

      await newPlan.save();

      res.status(201).json({
        success: true,
        WorkoutPlan: newPlan,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update workout plan
  async updateWorkoutPlan(req, res) {
    try {
      const { workoutPlanId } = req.params;
      const updateData = req.body;

      if (!req.IDs.WorkoutPlanIds.includes(workoutPlanId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to update this plan",
        });
      }

      const updatedPlan = await WorkoutPlan.findByIdAndUpdate(
        workoutPlanId,
        updateData,
        { new: true }
      );

      res.status(200).json({
        success: true,
        WorkoutPlan: updatedPlan,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all workout plans
  async getWorkoutPlans(req, res) {
    try {
      const plans = await WorkoutPlan.find({
        _id: { $in: req.IDs.WorkoutPlanIds },
      });

      res.status(200).json({
        success: true,
        WorkoutPlan: plans,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Toggle plan active status
  async togglePlanStatus(req, res) {
    try {
      const { workoutPlanId } = req.params;

      if (!req.IDs.WorkoutPlanIds.includes(workoutPlanId)) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to update this plan",
        });
      }

      const plan = await WorkoutPlan.findById(workoutPlanId);
      const updatedPlan = await WorkoutPlan.findByIdAndUpdate(
        workoutPlanId,
        { IsActive: !plan.IsActive },
        { new: true }
      );

      res.status(200).json({
        success: true,
        WorkoutPlan: updatedPlan,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Assign or remove workout plan from client(s)
  async manageClientWorkoutPlan(req, res) {
    try {
      const { workoutPlanId, clientIds, action } = req.body;
      const trainerId = req.IDs.TrainerId;

      // Verify the workout plan belongs to the trainer
      const workoutPlan = await WorkoutPlan.findOne({
        _id: workoutPlanId,
        CreatedBy: trainerId,
      });

      if (!workoutPlan) {
        return res.status(404).json({
          success: false,
          message: "Workout plan not found or not authorized",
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

      // Perform the requested action
      let updateOperation;
      let successMessage;

      if (action === "assign") {
        updateOperation = { $addToSet: { AssignedTo: { $each: clientIds } } };
        successMessage = "Workout plan assigned to clients successfully";
      } else if (action === "remove") {
        updateOperation = { $pull: { AssignedTo: { $in: clientIds } } };
        successMessage = "Workout plan removed from clients successfully";
      } else {
        return res.status(400).json({
          success: false,
          message: "Invalid action specified",
        });
      }

      const updatedWorkoutPlan = await WorkoutPlan.findByIdAndUpdate(
        workoutPlanId,
        updateOperation,
        { new: true }
      );

      res.status(200).json({
        success: true,
        message: successMessage,
        WorkoutPlan: updatedWorkoutPlan,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get clients with a specific workout plan
  async getClientsWithWorkoutPlan(req, res) {
    try {
      const { workoutPlanId } = req.params;
      const trainerId = req.IDs.TrainerId;

      // Verify the workout plan belongs to the trainer
      const workoutPlan = await WorkoutPlan.findOne({
        _id: workoutPlanId,
        CreatedBy: trainerId,
      });

      if (!workoutPlan) {
        return res.status(404).json({
          success: false,
          message: "Workout plan not found or not authorized",
        });
      }

      // Get all clients assigned to this workout plan
      const clients = await Client.find({
        _id: { $in: workoutPlan.AssignedTo },
        Trainer: trainerId,
      }).populate("User");

      // Get all user information for these clients
      const userInformations = await UserInformation.find({
        User: { $in: clients.map((c) => c.User._id) },
      });

      res.status(200).json({
        success: true,
        Clients: clients,
        UserInformations: userInformations,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all clients with their assigned workout plans
  async getClientsWorkoutPlans(req, res) {
    try {
      const trainerId = req.IDs.TrainerId;
      const clientIds = req.IDs.TrainerClientIds;

      // Get all clients with their workout plans
      const clients = await Client.find({
        _id: { $in: clientIds },
      }).populate("User");

      // Get all user information
      const userInformations = await UserInformation.find({
        User: { $in: clients.map((c) => c.User._id) },
      });

      // Get all workout plans assigned to these clients
      const workoutPlans = await WorkoutPlan.find({
        AssignedTo: { $in: clientIds },
        CreatedBy: trainerId,
      });

      // Structure the response
      const clientsWithPlans = clients.map((client) => {
        const userInfo = userInformations.find((ui) =>
          ui.User.equals(client.User._id)
        );
        const plans = workoutPlans.filter((plan) =>
          plan.AssignedTo.some((id) => id.equals(client._id))
        );

        return {
          Client: client,
          ClientInformation: userInfo,
          WorkoutPlans: plans,
        };
      });

      res.status(200).json({
        success: true,
        Clients: clientsWithPlans,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
module.exports = new TrainerWorkoutPlanController();
