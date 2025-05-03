const express = require("express");
const router = express.Router();
const AdminTrainerController = require("../../Controllers/Admin/AdminTrainerController");

router.get("", AdminTrainerController.getAllTrainers);
router.get("/:trainerId", AdminTrainerController.getTrainerById);
router.put("/:trainerId", AdminTrainerController.updateTrainer);
router.delete("/:trainerId", AdminTrainerController.deleteTrainer);

module.exports = router;
