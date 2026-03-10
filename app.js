import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;



const startServer = async () => {

  try {

    await connectDB();

    app.use("/api/auth", authRoutes);

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {

    console.error("Server failed to start");

  }

};


startServer();


// ERROR HANDLING MIDDLEWARE
app.use((err, req, res, next) => {

    // Validation Error
    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: "Validation error",
            error: err.message
        });
    }

    // Invalid MongoDB ID
    if (err.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID format",
            error: err.message
        });
    }

    // Default server error
    return res.status(500).json({
        message: "Server error occurred",
        error: "Internal server error"
    });

});