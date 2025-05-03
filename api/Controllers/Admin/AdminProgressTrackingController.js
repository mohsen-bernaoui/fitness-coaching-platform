const ProgressTracking = require("../../Models/Services/ProgressTracking");

class AdminProgressTrackingController {
  // Progress Tracking operations
  async getAllProgressTrackings(req, res) {
    try {
      const progressTrackings = await ProgressTracking.find().populate(
        "Client"
      );

      return res.status(200).json({
        success: true,
        ProgressTrackings: progressTrackings,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch progress trackings",
        error: error.message,
      });
    }
  }
  async updateProgressTracking(req, res) {
    try {
      const { trackingId } = req.params;
      const updateData = req.body;

      const progressTracking = await ProgressTracking.findByIdAndUpdate(
        trackingId,
        updateData,
        { new: true }
      ).populate("Client");

      if (!progressTracking) {
        return res.status(404).json({
          success: false,
          message: "Progress tracking not found",
        });
      }

      return res.status(200).json({
        success: true,
        ProgressTracking: progressTracking,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to update progress tracking",
        error: error.message,
      });
    }
  }
  async deleteProgressTracking(req, res) {
    try {
      const { trackingId } = req.params;

      const progressTracking = await ProgressTracking.findByIdAndDelete(
        trackingId
      );

      if (!progressTracking) {
        return res.status(404).json({
          success: false,
          message: "Progress tracking not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Progress tracking deleted successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete progress tracking",
        error: error.message,
      });
    }
  }
  async getProgressTrackingById(req, res) {
    try {
      const { trackingId } = req.params;

      const progressTracking = await ProgressTracking.findById(
        trackingId
      ).populate("Client");
      if (!progressTracking) {
        return res.status(404).json({
          success: false,
          message: "Progress tracking not found",
        });
      }
      return res.status(200).json({
        success: true,
        ProgressTracking: progressTracking,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch progress tracking",
        error: error.message,
      });
    }
  }
}
module.exports = new AdminProgressTrackingController();
