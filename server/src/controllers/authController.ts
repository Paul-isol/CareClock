import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, type IUser } from "../models/User";
import type { HydratedDocument } from "mongoose";
import type { AuthRequest } from "../middlewares/authMiddleware";
import { isValidTimezone } from "../utils/timezone";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const sanitizeUser = (user: HydratedDocument<IUser>) => ({
  id: user._id.toString(),
  fullName: user.fullName,
  email: user.email,
  timezone: user.timezone,
  createdAt: user.createdAt,
});

const sendTokenResponse = (
  user: HydratedDocument<IUser>,
  statusCode: number,
  res: Response
) => {
  const secretKey = process.env.JWT_SECRET;
  if (!secretKey) {
    throw new Error("JWT_SECRET is not defined");
  }

  const token = jwt.sign(
    { id: user._id.toString(), email: user.email },
    secretKey,
    { expiresIn: "7d" }
  );

  res.cookie("token", token, COOKIE_OPTIONS);
  res.status(statusCode).json({
    success: true,
    user: sanitizeUser(user),
  });
};

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, email, password, timezone } = req.body as {
      fullName?: string;
      email?: string;
      password?: string;
      timezone?: string;
    };

    if (!fullName?.trim() || !email?.trim() || !password) {
      res.status(400).json({
        success: false,
        message: "Please provide fullName, email, and password",
      });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
      return;
    }

    const resolvedTimezone = timezone?.trim() || "UTC";
    if (!isValidTimezone(resolvedTimezone)) {
      res.status(400).json({
        success: false,
        message: "Invalid IANA timezone identifier",
      });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      res.status(409).json({
        success: false,
        message: "Email already in use",
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      timezone: resolvedTimezone,
    });

    sendTokenResponse(user, 201, res);
  } catch (error) {
    console.error("Registration failed:", error);
    res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };

    if (!email?.trim() || !password) {
      res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
      return;
    }

    const userExists = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!userExists) {
      res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, userExists.password);
    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
      return;
    }

    sendTokenResponse(userExists, 200, res);
  } catch (error) {
    console.error("Login failed:", error);
    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

export const logout = async (_req: Request, res: Response): Promise<void> => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Not authorized" });
      return;
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      res.status(404).json({ success: false, message: "User not found" });
      return;
    }

    res.status(200).json({
      success: true,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("getMe failed:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch user profile",
    });
  }
};

export const updateProfile = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Not authorized" });
      return;
    }

    const { fullName, timezone } = req.body as {
      fullName?: string;
      timezone?: string;
    };

    const updates: { fullName?: string; timezone?: string } = {};

    if (fullName !== undefined) {
      if (!fullName.trim()) {
        res.status(400).json({
          success: false,
          message: "Full name cannot be empty",
        });
        return;
      }
      updates.fullName = fullName.trim();
    }

    if (timezone !== undefined) {
      if (!isValidTimezone(timezone.trim())) {
        res.status(400).json({
          success: false,
          message: "Invalid IANA timezone identifier",
        });
        return;
      }
      updates.timezone = timezone.trim();
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!user) {
      res.status(404).json({ success: false, message: "User not found" });
      return;
    }

    res.status(200).json({
      success: true,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("updateProfile failed:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};
