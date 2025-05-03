const User = require("../../Models/User/User");
const UserInformation = require("../../Models/User/UserInformation");
const Admin = require("../../Models/Roles/Admin");
const Trainer = require("../../Models/Roles/Trainer");
const Client = require("../../Models/Roles/Client");

class AdminUserController {
  // Get all users
  async getAllUsers(req, res) {
    try {
      const users = await User.find();
      const userInformations = await UserInformation.find();
      const trainers = await Trainer.find();
      const clients = await Client.find();
      const admins = await Admin.find();

      return res.status(200).json({
        success: true,
        Users: users,
        UserInformations: userInformations,
        Trainers: trainers,
        Clients: clients,
        Admins: admins,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch users",
        error: error.message,
      });
    }
  }

  // Get user by ID
  async getUserById(req, res) {
    try {
      const { userId } = req.params;
      const user = await User.findById(userId).select("-Password");
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      const userInformation = await UserInformation.findOne({ User: userId });
      let roleData;

      if (user.role === "ADMIN") {
        roleData = await Admin.findOne({ User: userId });
      } else if (user.role === "TRAINER") {
        roleData = await Trainer.findOne({ User: userId });
      } else if (user.role === "CLIENT") {
        roleData = await Client.findOne({ User: userId });
      }

      return res.status(200).json({
        success: true,
        User: user,
        UserInformation: userInformation,
        RoleData: roleData,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch user",
        error: error.message,
      });
    }
  }

  // Update user
  async updateUser(req, res) {
    try {
      const { userId } = req.params;
      const updateData = req.body.user;
      const userInformationData = req.body.userInformation;

      const user = await User.findByIdAndUpdate(userId, updateData, {
        new: true,
      });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      const userInformation = await UserInformation.findOneAndUpdate(
        { User: userId },
        userInformationData,
        { new: true }
      );

      if (!userInformation) {
        return res.status(404).json({
          success: false,
          message: "User information not found",
        });
      }

      return res.status(200).json({
        success: true,
        User: user,
        UserInformation: userInformation,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to update user",
        error: error.message,
      });
    }
  }

  // Delete user
  async deleteUser(req, res) {
    try {
      const { userId } = req.params;

      // First find the user to determine their role
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      // Delete role-specific data
      if (user.role === "ADMIN") {
        await Admin.findOneAndDelete({ User: userId });
      } else if (user.role === "TRAINER") {
        await Trainer.findOneAndDelete({ User: userId });
      } else if (user.role === "CLIENT") {
        await Client.findOneAndDelete({ User: userId });
      }

      // Delete user information
      await UserInformation.findOneAndDelete({ User: userId });

      // Finally delete the user
      await User.findByIdAndDelete(userId);

      return res.status(200).json({
        success: true,
        message: "User and all related data deleted successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete user",
        error: error.message,
      });
    }
  }
}

module.exports = new AdminUserController();
