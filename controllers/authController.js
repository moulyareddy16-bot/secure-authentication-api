import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserModel } from "../models/User.js";


// Register User
export const registerUser = async (req, res) => {
  try {

    const { name, email, password, role } = req.body;

    // Check if email already exists
    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists with this email"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await UserModel.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    res.status(201).json({
    message: "User registered successfully",
    user: {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    }
});

} catch (error) {

    res.status(500).json({
      message: "Registration failed",
      error: error.message
    });

  }
};



// Login User
export const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    // Find user
    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token
    });

  } catch (error) {

    res.status(500).json({
      message: "Login failed",
      error: error.message
    });

  }
};



//Logout User
export const logoutUser = (req, res) => {
  res.status(200).json({
    message: "User logged out successfully"
  });
};



//Get profile by user id
export const getProfile = async (req, res) => {
  try {

    const user = await UserModel.findById(req.user.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "User profile fetched successfully",
      user
    });

  } catch (error) {

    res.status(500).json({
      message: "Error fetching profile",
      error: error.message
    });

  }
};



//Update profile
export const updateProfile = async (req, res) => {
  try {

    const { name, email } = req.body;

    const updatedUser = await UserModel.findByIdAndUpdate(
      req.user.userId,
      { name, email },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "Profile updated successfully",
      user: updatedUser
    });

  } catch (error) {

    res.status(500).json({
      message: "Error updating profile",
      error: error.message
    });

  }
};