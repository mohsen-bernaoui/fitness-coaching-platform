const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_REFRESH_SECRET;

// Define all middleware functions first
const checkTrainer = (req, res, next) => {
  const token = req.cookies?.refreshToken;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== "TRAINER") {
      return res
        .status(403)
        .json({ message: "Access denied. Trainer role required." });
    }

    next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Invalid or expired token Trainer", Error: err });
  }
};

const checkClient = (req, res, next) => {
  const token = req.cookies?.refreshToken;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== "CLIENT") {
      return res
        .status(403)
        .json({ message: "Access denied. Client role required." });
    }

    next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Invalid or expired token", Error: err });
  }
};

const checkAdmin = (req, res, next) => {
  const token = req.cookies?.refreshToken;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== "ADMIN") {
      return res
        .status(403)
        .json({ message: "Access denied. Admin role required." });
    }

    next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Invalid or expired token", Error: err });
  }
};

// Export all functions at the end
module.exports = {
  checkTrainer,
  checkClient,
  checkAdmin,
};
