const express = require("express");
const cookieParser = require("cookie-parser");
const { requireRole } = require("./auth");
const { errorHandler } = require("./http");

function createApp(config) {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", "loopback, uniquelocal");
  app.use(express.json({ limit: "100kb" }), cookieParser());

  app.get("/health", (req, res) => res.json({ status: "ok" }));
  app.use("/common/auth", require("./routes/common")(config));
  app.use("/trainer", requireRole("TRAINER", config), require("./routes/trainer"));
  app.use("/client", requireRole("CLIENT", config), require("./routes/client"));
  app.use("/admin", requireRole("ADMIN", config), require("./routes/admin"));

  app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
