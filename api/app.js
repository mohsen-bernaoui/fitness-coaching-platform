// app.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const { connectDB } = require("./Config/db");
const Routes = require("./Routes/Index");

const app = express();

const corsOptions = {
  origin:   process.env.FRONTEND_URL_LOCAL,
  credentials: true,
  methods: "GET,POST,PUT,DELETE,OPTIONS,HEAD,PATCH",
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Access-Control-Allow-Credentials",
    "Access-Control-Allow-Origin",
  ],
};

const initializeMiddlewares = () => {
  app.use(cors(corsOptions));
  app.use(cookieParser());
  app.use(express.json());
  app.use(
    rateLimit({
      windowMs: 1080 * 60 * 1000,
      max: 1000,
      message: "Too many requests from this IP, please try again later.",
    })
  );
};

app.use((req, res, next) => {
  console.log(
    `Incoming request: ${req.method} ${req.url} - Client IP: ${
      req.ip
    } - Hardware: ${res.get("X-Powered-By")}`
  );
  next();
});

const initializeRoutes = () => {
  app.use("/", Routes);
  app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
  });
};

app.use((err, req, res, next) => {
  console.error(`Error: ${err.message}`);
  res.status(500).json({ message: err.message });
});

const initializeApp = async () => {
  try {
    await connectDB();
    initializeMiddlewares();
    initializeRoutes();
  } catch (error) {
    console.error("Error during app initialization: ", error);
    throw error;
  }
};

module.exports = { app, initializeApp };
