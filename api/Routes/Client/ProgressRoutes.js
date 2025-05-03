const express = require("express");
const ClientProgressController = require("../../Controllers/Client/ProgressController");

const router = express.Router();

// Progress Tracking Routes
router.post("/body-metrics", ClientProgressController.logBodyMetrics);
router.post("/workout", ClientProgressController.logWorkoutProgress);
router.post("/nutrition", ClientProgressController.logNutritionProgress);
router.get("/progress", ClientProgressController.getProgressData);

module.exports = router;
