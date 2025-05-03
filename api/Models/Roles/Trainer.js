const mongoose = require("mongoose");

const TrainerSchema = new mongoose.Schema(
  {
    User: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    Specialty: String,
    Certifications: [String],
    Clients: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Client",
      },
    ],
    Bio: String,
    ExperienceYears: Number,
    Rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    AvailableForHire: { type: Boolean, default: true },
    SocialMediaLinks: {
      instagram: String,
      youtube: String,
      facebook: String,
    },
  },
  { timestamps: true }
);

const Trainer = mongoose.model("Trainer", TrainerSchema);
module.exports = Trainer;
