require("dotenv").config();
const mongoose = require("mongoose");
const seedAdmin = require("./seedAdmin");

const runSeed = async () => {
  try {
    await seedAdmin();
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  } finally {
    await mongoose.disconnect(); // clean up connection
  }
};

runSeed();
