const express = require("express");
const { checkClient } = require("../../Middleware/isRole");
const IdInterceptor = require("../../Middleware/IdInterceptor");
const checkAuth = require("../../Middleware/IsAuth");

const PlanRoutes = require("./PlantRoutes");
const ProgressRoutes = require("./ProgressRoutes");
const ProfileRoutes = require("./ProfileRoutes");

const router = express.Router();

// Apply ID interceptor middleware to all client routes
router.use(checkAuth);
router.use(checkClient);
router.use(IdInterceptor);

// Client Routes
router.use("/plans", PlanRoutes);
router.use("/progress", ProgressRoutes);
router.use("/profile", ProfileRoutes);

// Export the router
module.exports = router;
