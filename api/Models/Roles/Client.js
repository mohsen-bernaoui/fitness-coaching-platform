const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema(
  {
    User: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    Trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trainer",
    },
    FitnessGoals: [String],
    PreferredWorkoutTypes: [String],
    DietaryPreferences: [String],
    Restrictions: [String],
    lastActive: Date,
  },
  { timestamps: true }
);

const Client = mongoose.model("Client", ClientSchema);
module.exports = Client;
