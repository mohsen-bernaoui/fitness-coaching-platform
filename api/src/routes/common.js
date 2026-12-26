const express = require("express");
const bcrypt = require("bcryptjs");
const { rateLimit } = require("express-rate-limit");
const { User, UserInformation } = require("../models");
const { createAccount } = require("../accounts");
const { startSession, endSession, signedInUser } = require("../auth");
const { fail } = require("../http");

module.exports = (config) => {
  const router = express.Router();
  const limit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: config.signInLimit,
    skipSuccessfulRequests: true,
    message: { success: false, message: "Too many attempts. Try again in a few minutes." },
  });

  router.post("/signUp", limit, async (req, res) => {
    const { email, password, role, userInformation, roleInformation } = req.body;
    const wanted = String(role).toUpperCase();
    // Administrators are created from the server's configuration, never from a public form.
    if (wanted !== "CLIENT" && wanted !== "TRAINER") fail(400, "Choose client or trainer");
    const { user, info } = await createAccount({ email, password, role: wanted, userInformation, roleInformation });
    startSession(res, user, config);
    const saved = await User.findById(user._id);
    res.status(201).json({ message: "User created successfully", Role: user.role, User: saved, UserInformation: info });
  });

  router.post("/signIn", limit, async (req, res) => {
    const { email, password } = req.body;
    if (typeof email !== "string" || typeof password !== "string") fail(400, "Email and password are required");
    const found = await User.findOne({ Email: email.trim().toLowerCase() }).select("+Password");
    if (!found || !(await bcrypt.compare(password, found.Password))) fail(401, "Wrong email or password");
    if (!found.Active) fail(403, "This account is disabled");
    startSession(res, found, config);
    const user = await User.findById(found._id);
    const info = await UserInformation.findOne({ User: user._id });
    res.json({ message: "Login successful", Role: user.role, User: user, UserInformation: info });
  });

  // Listed on the sign-in page only when the server was started with demo data.
  router.get("/demo", (req, res) => {
    if (!config.demo) return res.status(204).end();
    const { PASSWORD } = require("../../demo/seed");
    res.json({
      password: PASSWORD,
      accounts: [
        { role: "Trainer", email: "trainer@fitness.local" },
        { role: "Client", email: "client@fitness.local" },
        { role: "Administrator", email: "admin@fitness.local" },
      ],
    });
  });

  router.get("/me", async (req, res) => {
    const user = await signedInUser(req, config);
    res.json({ Role: user.role, User: user, UserInformation: await UserInformation.findOne({ User: user._id }) });
  });

  router.post("/logout", (req, res) => {
    endSession(res);
    res.json({ message: "User logged out" });
  });

  return router;
};
