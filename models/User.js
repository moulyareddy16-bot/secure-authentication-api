import { Schema, model } from "mongoose";

// Create User Schema
const userSchema = new Schema(
  {
    // User name
    name: {
      type: String,
      required: [true, "Name is required"],
      minLength: [3, "Minimum 3 characters are required"],
      maxLength: [30, "Maximum 30 characters are allowed"],
      trim: true
    },

    // User email
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "Email already exists"]
    },

    // User password
    password: {
      type: String,
      required: [true, "Password is required"]
    },

    // Role for role-based access
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

// Generate User Model
export const UserModel = model("User", userSchema);