const express = require("express");
const router = express.Router();
const AdminAnalyticsController = require("../../Controllers/Admin/AdminAnalyticsController");

router.get("/platform-stats", AdminAnalyticsController.getPlatformStats);
router.get("/user-growth", AdminAnalyticsController.getUserGrowth);
router.get(
  "/trainer-performance",
  AdminAnalyticsController.getTrainerPerformance
);
router.get(
  "/client-progress",
  AdminAnalyticsController.getClientProgressMetrics
);
module.exports = router;
