const mongoose = require("mongoose");

const UserInformationSchema = new mongoose.Schema(
  {
    FirstName: { type: String, required: true },
    LastName: { type: String, required: true },
    PhoneNumber: {
      type: String,
      required: true,
      maxlength: 9,
      minlength: 8,
      unique: [true, "This phone number already exists"],
    },
    Dateofbirth: { type: Date, required: [true, "Date of birth is required"] },
    Gender: {
      type: String,
      enum: ["Male", "Female"],
      required: [true, "Gender is required"],
    },
    Address: {
      Country: { type: String, required: true, index: true },
      State: { type: String, required: true },
      City: { type: String, required: true, index: true },
      ZipCode: { type: String, required: true },
      Street: { type: String, required: true },
    },
    Height: { type: Number, required: true },
    Weight: { type: Number, required: true },
    FitnessLevel: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
    },
    User: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  },
  { timestamps: true }
);

const UserInformation = mongoose.model(
  "UserInformation",
  UserInformationSchema
);
module.exports = UserInformation;
