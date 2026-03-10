import express from "express";
import { registerUser, loginUser, logoutUser, getProfile, updateProfile } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Register route
router.post("/register", registerUser);

// Login route
router.post("/login", loginUser);

// Logout route
router.post("/logout", logoutUser);

//Protected Route
router.get("/profile", authMiddleware, (req, res) => {

  res.json({
    message: "Profile accessed",
    user: req.user
  });

});

//Welcome admin
router.get("/admin", authMiddleware, roleMiddleware("admin"), (req, res) => {

    res.json({
      message: "Welcome Admin"
    });

});

//To get Profile Details
router.get("/profile", authMiddleware, getProfile);

//Update Profile
router.put("/profile", authMiddleware, updateProfile);

export default router;