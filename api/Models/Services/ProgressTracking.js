const mongoose = require("mongoose");

const ProgressTrackingSchema = new mongoose.Schema(
  {
    Client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true,
    },
    Date: { type: Date, default: Date.now },
    Weight: Number,
    BodyFatPercentage: Number,
    BodyMeasurements: {
      Chest: Number,
      Waist: Number,
      Hips: Number,
      Arms: Number,
      Thighs: Number,
    },
    WorkoutProgress: [
      {
        WorkoutPlan: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "WorkoutPlan",
        },
        CompletedExercises: [
          {
            ExerciseId: mongoose.Schema.Types.ObjectId,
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
        MealPlan: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "MealPlan",
        },
        DateLogged: Date,
        MealsConsumed: [
          {
            MealId: mongoose.Schema.Types.ObjectId,
            Portion: Number,
          },
        ],
        WaterIntake: Number,
        CaloriesConsumed: Number,
      },
    ],
    Notes: String,
    Photos: [String],
    Mood: {
      type: String,
      enum: ["excellent", "good", "neutral", "poor", "terrible"],
    },
    EnergyLevel: { type: Number, min: 1, max: 10 },
  },
  { timestamps: true }
);

const ProgressTracking = mongoose.model(
  "ProgressTracking",
  ProgressTrackingSchema
);
module.exports = ProgressTracking;
