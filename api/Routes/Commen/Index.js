const AuthRoutes = require("./AuthRoutes");
const ValidationRoutes = require("./ValidationRoutes");

const express = require("express");
const router = express.Router();

router.use("/auth", AuthRoutes);
router.use("/validation", ValidationRoutes);

module.exports = router;
