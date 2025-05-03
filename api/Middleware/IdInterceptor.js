const jwt = require("jsonwebtoken");
const User = require("../Models/User/User");
const UserInformation = require("../Models/User/UserInformation");
const Trainer = require("../Models/Roles/Trainer");
const Client = require("../Models/Roles/Client");
const Admin = require("../Models/Roles/Admin");
const MealPlan = require("../Models/Services/MealPlan");
const ProgressTracking = require("../Models/Services/ProgressTracking");
const WorkoutPlan = require("../Models/Services/WorkoutPlan");

const JWT_SECRET = process.env.JWT_REFRESH_SECRET;

const IdInterceptor = async (req, res, next) => {
  const token = req.cookies?.refreshToken;

  if (!token) {
    return res.status(401).json({ message: "Authentication token is missing" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (
      decoded.role !== "CLIENT" &&
      decoded.role !== "TRAINER" &&
      decoded.role !== "ADMIN"
    ) {
      return res.status(403).json({
        message: "Access denied. Client, Trainer, or Admin role required.",
      });
    }

    let IDs;
    if (decoded.role === "ADMIN") {
      IDs = await getAdminRelatedIds(decoded.userId);
    } else if (decoded.role === "TRAINER") {
      IDs = await getTrainerRelatedIds(decoded.userId);
    } else if (decoded.role === "CLIENT") {
      IDs = await getClientRelatedIds(decoded.userId);
    } else {
      return res.status(403).json({ message: "Unauthorized role" });
    }

    req.IDs = IDs;
    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token IdInterceptor",
      error: err.message,
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
  }
};

const getTrainerRelatedIds = async (userId) => {
  const user = await User.findById(userId).select("_id").exec();
  if (!user) throw new Error("User not found");

  const userInformation = await UserInformation.findOne({ User: userId })
    .select("_id")
    .exec();
  const trainer = await Trainer.findOne({ User: userId }).select("_id").exec();
  if (!trainer) throw new Error("Trainer not found");

  const clients = await Client.find({ Trainer: trainer._id })
    .select("_id")
    .exec();
  const clientIds = clients.map((client) => client._id.toString());

  const mealPlans = await MealPlan.find({ CreatedBy: trainer._id })
    .select("_id")
    .exec();
  const workoutPlans = await WorkoutPlan.find({ CreatedBy: trainer._id })
    .select("_id")
    .exec();
  const progressTrackings = await ProgressTracking.find({
    Client: { $in: clientIds },
  })
    .select("_id")
    .exec();

  return {
    UserId: user._id.toString(),
    UserInformationId: userInformation?._id.toString(),
    TrainerId: trainer._id.toString(),
    TrainerClientIds: clientIds,
    MealPlanIds: mealPlans.map((plan) => plan._id.toString()),
    WorkoutPlanIds: workoutPlans.map((plan) => plan._id.toString()),
    ProgressTrackingIds: progressTrackings.map((tracking) =>
      tracking._id.toString()
    ),
  };
};

const getClientRelatedIds = async (userId) => {
  const user = await User.findById(userId).select("_id").exec();
  if (!user) throw new Error("User not found");

  const userInformation = await UserInformation.findOne({ User: userId })
    .select("_id")
    .exec();
  const client = await Client.findOne({ User: userId })
    .select("_id Trainer")
    .exec();
  if (!client) throw new Error("Client not found");

  const trainer = client.Trainer
    ? await Trainer.findById(client.Trainer).select("_id").exec()
    : null;

  const mealPlans = await MealPlan.find({ AssignedTo: client._id })
    .select("_id")
    .exec();
  const workoutPlans = await WorkoutPlan.find({ AssignedTo: client._id })
    .select("_id")
    .exec();
  const progressTrackings = await ProgressTracking.find({
    Client: client._id,
  })
    .select("_id")
    .exec();

  return {
    UserId: user._id.toString(),
    UserInformationId: userInformation?._id.toString(),
    ClientId: client._id.toString(),
    TrainerId: trainer?._id.toString(),
    MealPlanIds: mealPlans.map((plan) => plan._id.toString()),
    WorkoutPlanIds: workoutPlans.map((plan) => plan._id.toString()),
    ProgressTrackingIds: progressTrackings.map((tracking) =>
      tracking._id.toString()
    ),
  };
};
const getAdminRelatedIds = async (userId) => {
  const user = await User.findById(userId).select("_id").exec();
  if (!user) throw new Error("User not found");

  const userInformation = await UserInformation.findOne({ User: userId })
    .select("_id")
    .exec();
  const admin = await Admin.findOne({ User: userId }).select("_id").exec();
  if (!admin) throw new Error("Admin not found");

  // Admin can access all records
  const clients = await Client.find().select("_id").exec();
  const trainers = await Trainer.find().select("_id").exec();
  const mealPlans = await MealPlan.find().select("_id").exec();
  const workoutPlans = await WorkoutPlan.find().select("_id").exec();
  const progressTrackings = await ProgressTracking.find().select("_id").exec();

  return {
    UserId: user._id.toString(),
    UserInformationId: userInformation?._id.toString(),
    AdminId: admin._id.toString(),
    ClientIds: clients.map((client) => client._id.toString()),
    TrainerIds: trainers.map((trainer) => trainer._id.toString()),
    MealPlanIds: mealPlans.map((plan) => plan._id.toString()),
    WorkoutPlanIds: workoutPlans.map((plan) => plan._id.toString()),
    ProgressTrackingIds: progressTrackings.map((tracking) =>
      tracking._id.toString()
    ),
  };
};
module.exports = IdInterceptor;
