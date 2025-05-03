const mongoose = require("mongoose");

const MealPlanSchema = new mongoose.Schema(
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
    DurationDays: Number,
    TotalCalories: Number,
    Macros: {
      Protein: Number,
      Carbs: Number,
      Fats: Number,
    },
    Meals: [
      {
        MealType: {
          type: String,
          enum: ["breakfast", "lunch", "dinner", "snack"],
        },
        Name: String,
        Description: String,
        Ingredients: [
          {
            Name: String,
            Amount: Number,
            Unit: String,
          },
        ],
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
  },
  { timestamps: true }
);

const MealPlan = mongoose.model("MealPlan", MealPlanSchema);
module.exports = MealPlan;
