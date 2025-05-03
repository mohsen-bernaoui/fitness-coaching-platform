const express = require("express");
const router = express.Router();
const AdminProgressTrackingController = require("../../Controllers/Admin/AdminProgressTrackingController");
router.get(
  "/progress-tracking",
  AdminProgressTrackingController.getAllProgressTrackings
);
router.put(
  "/progress-tracking/:trackingId",
  AdminProgressTrackingController.updateProgressTracking
);
router.delete(
  "/progress-tracking/:trackingId",
  AdminProgressTrackingController.deleteProgressTracking
);
router.get(
  "/progress-tracking/:trackingId",
  AdminProgressTrackingController.getProgressTrackingById
);
module.exports = router;
