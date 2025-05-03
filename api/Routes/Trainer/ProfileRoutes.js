const express = require("express");
const router = express.Router();

const profileController = require("../../Controllers/Trainer/ProfileController");

// Profile Management Routes
router.get("/profile", profileController.getProfile);
router.put("/professional", profileController.updateProfessionalInfo);
router.put("/social-media", profileController.updateSocialMedia);

module.exports = router;
