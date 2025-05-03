const express = require("express");
const router = express.Router();
const AdminTrainerController = require("../../Controllers/Admin/AdminTrainerController");

router.get("/trainers", AdminTrainerController.getAllTrainers);
router.get("/trainers/:trainerId", AdminTrainerController.getTrainerById);
router.put("/trainers/:trainerId", AdminTrainerController.updateTrainer);
router.delete("/trainers/:trainerId", AdminTrainerController.deleteTrainer);

module.exports = router;
