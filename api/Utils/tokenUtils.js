const jwt = require("jsonwebtoken");

exports.generateTokens = (userId, role) => {
  const payload = { userId, role };

  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
  });

  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
  });

  return { accessToken, refreshToken };
};

exports.verifyToken = {
  access: (token) => {
    return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
  },
  refresh: (token) => {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  },
};

exports.verifyRefreshToken = (token) => {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
};
