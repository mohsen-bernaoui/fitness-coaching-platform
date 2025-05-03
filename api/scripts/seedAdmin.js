// scripts/seedAdmin.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User/User");
const UserInformation = require("../models/User/UserInformation");
const Admin = require("../models/Roles/Admin");

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Check if admin already exists
    const existingAdmin = await User.findOne({
      Email: "REDACTED",
      role: "ADMIN",
    });
    if (existingAdmin) {
      console.log("Admin user already exists");
      process.exit(0);
    }

    // Create user
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
    const user = new User({
      Email: process.env.ADMIN_EMAIL,
      Password: hashedPassword,
      role: "ADMIN",
      Active: true,
    });

    const savedUser = await user.save();

    // Create user information
    const userInfo = new UserInformation({
      FirstName: "Admin",
      LastName: "User",
      PhoneNumber: "123456789",
      Dateofbirth: new Date("1990-01-01"),
      Gender: "Male",
      Address: {
        Country: "Adminland",
        State: "Adminstate",
        City: "Admincity",
        ZipCode: "00000",
        Street: "Adminstreet 1",
      },
      Height: 180,
      Weight: 80,
      User: savedUser._id,
    });

    await userInfo.save();

    // Update user with user information reference
    savedUser.UserInformation = userInfo._id;
    await savedUser.save();

    // Create admin record
    const admin = new Admin({
      User: savedUser._id,
      Permissions: ["all"],
      LastLogin: new Date(),
    });

    await admin.save();

    console.log("Admin user created successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
};

module.exports = seedAdmin;
