const bcrypt = require("bcryptjs");
const User = require("../../Models/User/User");
const UserInformation = require("../../Models/User/UserInformation");
const Trainer = require("../../Models/Roles/Trainer");
const Client = require("../../Models/Roles/Client");
const { generateTokens } = require("../../Utils/tokenUtils");

class AuthController {
  // Sign Up Controller
  async signUp(req, res) {
    try {
      const { email, password, role, userInformation, roleInformation } =
        req.body;

      // Validate input
      if (!email || !password || !role || !userInformation) {
        res.status(400).json({ message: "Missing required fields" });
        return;
      }

      // Check if user already exists
      const existingUser = await User.findOne({ Email: email });
      if (existingUser) {
        res.status(400).json({ message: "Email already in use" });
        return;
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create user
      const user = new User({
        Email: email,
        Password: hashedPassword,
        role: role.toUpperCase(),
        Active: true,
      });

      await user.save();

      // Create user information
      const userInfo = new UserInformation({
        ...userInformation,
        User: user._id,
      });

      await userInfo.save();

      // Update user with user information reference
      user.UserInformation = userInfo._id;

      await user.save();

      // Create role-specific document if needed
      if (role === "trainer") {
        const trainer = new Trainer({
          User: user._id,
          ...roleInformation,
        });
        await trainer.save();
      } else if (role === "client") {
        const client = new Client({
          User: user._id,
          ...roleInformation,
        });
        await client.save();
      }

      // Generate tokens
      const { accessToken, refreshToken } = generateTokens(user._id, user.role);

      // Set refresh token in HTTP-only cookie
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });

      // Get populated user information
      const populatedUser = await User.findById(user._id);

      res.status(201).json({
        message: "User created successfully",
        Role: user.role,
        AccessToken: accessToken,
        User: populatedUser,
        UserInformation: userInfo,
      });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({
        message: "Error creating user",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  // Sign In Controller
  async signIn(req, res) {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        res.status(400).json({ message: "Email and password are required" });
        return;
      }

      // Find user with password selected
      const user = await User.findOne({ Email: email }).select("+Password");

      if (!user) {
        res.status(401).json({ message: "Invalid credentials" });
        return;
      }
      if (!user.Password) {
        res.status(500).json({ message: "Password not set for this user" });
        return;
      }

      // Check password
      const isMatch = await bcrypt.compare(password, user.Password);
      if (!isMatch) {
        res.status(401).json({ message: "Invalid credentials" });
        return;
      }

      // Check if user is active
      if (!user.Active) {
        res.status(403).json({ message: "Account is not active" });
        return;
      }

      // Generate tokens
      const { accessToken, refreshToken } = generateTokens(user._id, user.role);

      // Set refresh token in HTTP-only cookie
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });

      const userInformation = await UserInformation.findOne({ User: user._id });

      res.status(200).json({
        message: "Login successful",
        AccessToken: accessToken,
        Role: user.role,
        User: user,
        UserInformation: userInformation,
      });
    } catch (error) {
      console.error("Signin error:", error);
      res.status(500).json({
        message: "Error signing in",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  // Logout Controller
  async logout(req, res) {
    try {
      // Clear the refresh token cookie
      res.cookie("refreshToken", "", { maxAge: 0 });
      res.status(200).json({ message: "User logged out" });
    } catch (error) {
      console.error("Logout error:", error);
      res.status(500).json({
        message: "Error logging out",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }
}

module.exports = new AuthController();
