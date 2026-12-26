import { Schema, model } from "mongoose";

export interface IUser {
  fullName: string;
  email: string;
  password: string;
  timezone: string;
  createdAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },
    timezone: {
      type: String,
      default: "UTC",
      trim: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    collection: "users",
  }
);

export const User = model<IUser>("User", userSchema);
