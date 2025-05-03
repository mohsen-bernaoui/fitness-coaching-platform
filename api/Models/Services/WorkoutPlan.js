const mongoose = require("mongoose");

const WorkoutPlanSchema = new mongoose.Schema(
  {
    Title: { type: String, required: true },
    Description: String,
    CreatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trainer",
      required: true,
    },
    AssignedTo: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Client",
      },
    ],
    DurationWeeks: Number,
    Difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
    },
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
  },
  { timestamps: true }
);

const WorkoutPlan = mongoose.model("WorkoutPlan", WorkoutPlanSchema);
module.exports = WorkoutPlan;
