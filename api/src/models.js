const mongoose = require("mongoose");

const { Schema } = mongoose;
const ref = (model, extra = {}) => ({ type: Schema.Types.ObjectId, ref: model, ...extra });
const model = (name, definition) => mongoose.model(name, new Schema(definition, { timestamps: true }));

const User = model("User", {
  Email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/, "Please enter a valid email"],
  },
  // A bcrypt hash. Never selected unless a query asks for it.
  Password: { type: String, required: true, select: false },
  role: { type: String, enum: ["ADMIN", "TRAINER", "CLIENT"], required: true },
  Active: { type: Boolean, default: true },
  UserInformation: ref("UserInformation"),
});

const UserInformation = model("UserInformation", {
  User: ref("User", { required: true, unique: true }),
  FirstName: { type: String, required: true, trim: true, maxlength: 60 },
  LastName: { type: String, required: true, trim: true, maxlength: 60 },
  PhoneNumber: { type: String, required: true, unique: true, minlength: 8, maxlength: 9 },
  Dateofbirth: { type: Date, required: true },
  Gender: { type: String, enum: ["Male", "Female"], required: true },
  Address: {
    Country: { type: String, required: true },
    State: { type: String, required: true },
    City: { type: String, required: true },
    ZipCode: { type: String, required: true },
    Street: { type: String, required: true },
  },
  Height: { type: Number, required: true, min: 50, max: 260 },
  Weight: { type: Number, required: true, min: 20, max: 400 },
  FitnessLevel: { type: String, enum: ["beginner", "intermediate", "advanced"] },
});

const Admin = model("Admin", { User: ref("User", { required: true, unique: true }) });

const Trainer = model("Trainer", {
  User: ref("User", { required: true, unique: true }),
  Specialty: String,
  Certifications: [String],
  Clients: [ref("Client")],
  Bio: { type: String, maxlength: 2000 },
  ExperienceYears: { type: Number, min: 0, max: 80 },
  Rating: { average: { type: Number, default: 0 }, count: { type: Number, default: 0 } },
  AvailableForHire: { type: Boolean, default: true },
  SocialMediaLinks: { instagram: String, youtube: String, facebook: String },
});

const Client = model("Client", {
  User: ref("User", { required: true, unique: true }),
  Trainer: ref("Trainer"),
  FitnessGoals: [String],
  PreferredWorkoutTypes: [String],
  DietaryPreferences: [String],
  Restrictions: [String],
});

const WorkoutPlan = model("WorkoutPlan", {
  Title: { type: String, required: true, trim: true, maxlength: 120 },
  Description: String,
  CreatedBy: ref("Trainer", { required: true }),
  AssignedTo: [ref("Client")],
  DurationWeeks: { type: Number, min: 1, max: 104 },
  Difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"] },
  Exercises: [
    {
      Name: String,
      Description: String,
      Sets: Number,
      Reps: Number,
      Duration: Number,
      RestPeriod: Number,
      VideoUrl: String,
      ImageUrl: String,
      MuscleGroups: [String],
    },
  ],
  IsPublic: { type: Boolean, default: false },
  IsActive: { type: Boolean, default: true },
});

const MealPlan = model("MealPlan", {
  Title: { type: String, required: true, trim: true, maxlength: 120 },
  Description: String,
  CreatedBy: ref("Trainer", { required: true }),
  AssignedTo: [ref("Client")],
  DurationDays: { type: Number, min: 1, max: 365 },
  TotalCalories: Number,
  Macros: { Protein: Number, Carbs: Number, Fats: Number },
  Meals: [
    {
      MealType: { type: String, enum: ["breakfast", "lunch", "dinner", "snack"] },
      Name: String,
      Description: String,
      Ingredients: [{ Name: String, Amount: Number, Unit: String }],
      Calories: Number,
      Protein: Number,
      Carbs: Number,
      Fats: Number,
      PreparationTime: Number,
      Instructions: [String],
      ImageUrl: String,
    },
  ],
  IsPublic: { type: Boolean, default: false },
  IsActive: { type: Boolean, default: true },
});

const ProgressTracking = model("ProgressTracking", {
  Client: ref("Client", { required: true }),
  Date: { type: Date, default: Date.now },
  Weight: { type: Number, min: 20, max: 400 },
  BodyFatPercentage: { type: Number, min: 1, max: 80 },
  BodyMeasurements: { Chest: Number, Waist: Number, Hips: Number, Arms: Number, Thighs: Number },
  WorkoutProgress: [
    {
      WorkoutPlan: ref("WorkoutPlan"),
      CompletedExercises: [
        {
          ExerciseId: Schema.Types.ObjectId,
          DateCompleted: Date,
          SetsCompleted: Number,
          RepsCompleted: Number,
          WeightUsed: Number,
          Notes: String,
        },
      ],
    },
  ],
  NutritionProgress: [
    {
      MealPlan: ref("MealPlan"),
      DateLogged: Date,
      MealsConsumed: [{ MealId: Schema.Types.ObjectId, Portion: Number }],
      WaterIntake: Number,
      CaloriesConsumed: Number,
    },
  ],
  Notes: String,
  Mood: { type: String, enum: ["excellent", "good", "neutral", "poor", "terrible"] },
  EnergyLevel: { type: Number, min: 1, max: 10 },
});

// One per client and week. The client writes the first four fields, their coach the feedback.
const checkIn = new Schema(
  {
    Client: ref("Client", { required: true }),
    Week: { type: Date, required: true },
    Weight: { type: Number, min: 20, max: 400 },
    SleepHours: { type: Number, min: 0, max: 16 },
    Energy: { type: Number, required: true, min: 1, max: 5 },
    Note: { type: String, trim: true, maxlength: 1000 },
    Feedback: { type: String, trim: true, maxlength: 1000 },
    FeedbackAt: Date,
  },
  { timestamps: true },
);
checkIn.index({ Client: 1, Week: 1 }, { unique: true });
const CheckIn = mongoose.model("CheckIn", checkIn);

module.exports = { User, UserInformation, Admin, Trainer, Client, WorkoutPlan, MealPlan, ProgressTracking, CheckIn };
