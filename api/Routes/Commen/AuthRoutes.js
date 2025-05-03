const express = require("express");
const AuthController = require("../../Controllers/Commen/AuthController");

const router = express.Router();

router.post("/signUp", AuthController.signUp);
router.post("/signIn", AuthController.signIn);
router.post("/logout", AuthController.logout);

module.exports = router;
