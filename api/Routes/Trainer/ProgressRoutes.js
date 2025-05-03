const express = require("express");
const router = express.Router();

const progressController = require("../../Controllers/Trainer/ProgressController");

// Progress Tracking Routes
router.get("/progress/:clientId", progressController.getClientProgress);
router.get("/analytics/:clientId", progressController.getProgressAnalytics);

module.exports = router;
