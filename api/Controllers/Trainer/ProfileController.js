const Trainer = require("../../Models/Roles/Trainer");
const User = require("../../Models/User/User");
const UserInformation = require("../../Models/User/UserInformation");

class TrainerProfileController {
  // Get trainer profile
  async getProfile(req, res) {
    try {
      const UserId = req.IDs.UserId;
      const UserInformationId = req.IDs.UserInformationId;
      const TrainerId = req.IDs.TrainerId;
      const user = await User.findById(UserId);
      const userInformation = await UserInformation.findById(UserInformationId);
      const trainer = await Trainer.findById(TrainerId);

      res.status(200).json({
        success: true,
        Trainer: trainer,
        User: user,
        UserInformation: userInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update trainer professional information
  async updateProfessionalInfo(req, res) {
    try {
      const {
        Specialty,
        Certifications,
        Bio,
        ExperienceYears,
        AvailableForHire,
      } = req.body;
      const TrainerId = req.IDs.TrainerId;
      const updatedTrainer = await Trainer.findByIdAndUpdate(
        TrainerId,
        { Specialty, Certifications, Bio, ExperienceYears, AvailableForHire },
        { new: true }
      );

      res.status(200).json({
        success: true,
        Trainer: updatedTrainer,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update social media links
  async updateSocialMedia(req, res) {
    try {
      const { instagram, youtube, facebook } = req.body;
      const TrainerId = req.IDs.TrainerId;

      const updatedTrainer = await Trainer.findByIdAndUpdate(
        TrainerId,
        { SocialMediaLinks: { instagram, youtube, facebook } },
        { new: true }
      );

      res.status(200).json({
        success: true,
        Trainer: updatedTrainer,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
module.exports = new TrainerProfileController();
