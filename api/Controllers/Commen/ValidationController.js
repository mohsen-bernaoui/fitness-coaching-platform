const User = require("../../Models/User/User");
const { verifyToken, generateTokens } = require("../../Utils/tokenUtils");

class ValidationController {
  async refreshAccess(req, res) {
    try {
      const refreshToken = req.cookies.refreshToken;

      if (!refreshToken) {
        res.status(401).json({
          success: false,
          message: "No refresh token provided",
        });
        return;
      }

      // Verify refresh token
      const decoded = verifyToken.refresh(refreshToken);

      // Check if user exists with proper typing
      const user = await User.findById(decoded.userId);
      if (!user) {
        res.status(401).json({
          success: false,
          message: "User not found",
        });
        return;
      }

      // Generate new access token with proper typing
      const { accessToken } = generateTokens(user._id, user.role);

      res.json({
        success: true,
        accessToken,
      });
    } catch (error) {
      console.error("Refresh token error:", error);
      res.status(403).json({
        success: false,
        message: "Invalid refresh token",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }
}

module.exports = new ValidationController();
