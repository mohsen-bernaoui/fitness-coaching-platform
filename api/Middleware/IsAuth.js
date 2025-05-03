const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_REFRESH_SECRET;

const checkAuth = (req, res, next) => {
  const token = req.cookies?.refreshToken;

  if (!token) {
    return res.status(401).json({ message: "Authentication token is missing" });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded) {
      return res.status(401).json({ message: "Invalid token" });
    }
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Invalid or expired token check", Error: err });
  }
};
module.exports = checkAuth;
