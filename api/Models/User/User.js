const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    Email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "This email already exists"],
      match: [
        /^([a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/,
        "Please enter a valid email",
      ],
      trim: true,
      lowercase: true,
    },
    Password: {
      type: String,
      required: false,
      select: false,
      minlength: [8, "Password must be at least 8 characters"],
    },
    role: {
      type: String,
      enum: ["ADMIN", "TRAINER", "CLIENT"],
      required: true,
    },
    Active: {
      type: Boolean,
      default: false,
    },
    UserInformation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserInformation",
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", UserSchema);
module.exports = User;
