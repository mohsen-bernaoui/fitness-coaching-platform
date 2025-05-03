const express = require("express");
const { checkTrainer } = require("../../Middleware/isRole");
const IdInterceptor = require("../../Middleware/IdInterceptor");
const checkAuth = require("../../Middleware/IsAuth");

const Client = require("./ClientRoutes");
const Profile = require("./ProfileRoutes");
const Progress = require("./ProgressRoutes");
const Meal = require("./MealRoutes");
const WorkoutPlan = require("./WorkoutPlanRoutes");
const router = express.Router();

// Apply ID interceptor middleware to all client routes
router.use(checkAuth);
router.use(checkTrainer);
router.use(IdInterceptor);

router.use("/clients", Client);
router.use("/workout-plans", WorkoutPlan);
router.use("/meal-plans", Meal);
router.use("/progress", Progress);
router.use("/profile", Profile);

module.exports = router;
