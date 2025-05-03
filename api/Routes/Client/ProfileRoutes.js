const express = require("express");
const ClientProfileController = require("../../Controllers/Client/ProfileController");

const router = express.Router();

// Profile Management Routes
router.put("/personal-info", ClientProfileController.updatePersonalInfo);
router.put("/fitness-goals", ClientProfileController.setFitnessGoals);
router.put(
  "/workout-preferences",
  ClientProfileController.updateWorkoutPreferences
);
router.put(
  "/dietary-restrictions",
  ClientProfileController.updateDietaryRestrictions
);
router.get("/profile", ClientProfileController.getPersonalInfo);
module.exports = router;
