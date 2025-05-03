const express = require("express");
const { checkAdmin } = require("../../Middleware/isRole");
const IdInterceptor = require("../../Middleware/IdInterceptor");
const checkAuth = require("../../Middleware/IsAuth");

const AdminAnalyticsRoutes = require("./AdminAnalyticsRoutes");
const AdminClientRoutes = require("./AdminClientRoutes");
const AdminMealPlansRoutes = require("./AdminMealPlansRoutes");
const AdminProgressTrackingRoutes = require("./AdminProgressTrackingRoutes");
const AdminTrainerRoutes = require("./AdminTrainerRoutes");
const AdminUserRoutes = require("./AdminUserRoutes");
const AdminWorkoutRoutes = require("./AdminWorkoutPlanRoutes");

const router = express.Router();

// Apply ID interceptor middleware to all Admin routes
router.use(checkAuth);
router.use(checkAdmin);
router.use(IdInterceptor);

router.use("/analytics", AdminAnalyticsRoutes);
router.use("/clients", AdminClientRoutes);
router.use("/meal-plans", AdminMealPlansRoutes);
router.use("/progress", AdminProgressTrackingRoutes);
router.use("/trainers", AdminTrainerRoutes);
router.use("/users", AdminUserRoutes);
router.use("/workout-plans", AdminWorkoutRoutes);

// Export the router
module.exports = router;
