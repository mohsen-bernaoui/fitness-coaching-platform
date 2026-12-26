const crypto = require("node:crypto");
const mongoose = require("mongoose");
const { createApp } = require("./app");
const { createAccount } = require("./accounts");
const { User } = require("./models");

async function main() {
  const { MONGO_URI = "mongodb://127.0.0.1:27017/fitness", PORT = 3000, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  const config = {
    sessionSecret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"),
    secureCookies: process.env.SECURE_COOKIES === "true",
    signInLimit: Number(process.env.SIGN_IN_LIMIT || 10),
    demo: process.env.SEED_DEMO === "true",
  };
  if (!process.env.SESSION_SECRET) console.warn("SESSION_SECRET is not set: sessions end when the server restarts.");

  await mongoose.connect(MONGO_URI);
  await mongoose.syncIndexes();
  if (process.env.SEED_DEMO === "true") await require("../demo/seed").seed();
  if (ADMIN_EMAIL && ADMIN_PASSWORD && !(await User.exists({ role: "ADMIN" }))) {
    await createAccount({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "ADMIN" });
    console.log("Created the first administrator.");
  }

  const server = createApp(config).listen(PORT, () => console.log(`API listening on ${PORT}`));
  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.on(signal, () => server.close(() => mongoose.disconnect().then(() => process.exit(0))));
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
