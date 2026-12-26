import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { User } from "../models/User";

export interface AuthenticatedUser {
  id: string;
  fullName: string;
  email: string;
  timezone: string;
}

export interface AuthRequest extends Request {
  user?: AuthenticatedUser;
}

interface TokenPayload extends JwtPayload {
  id?: string;
  email?: string;
}

export const protect = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const cookieToken = req.cookies?.token as string | undefined;
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : undefined;

    const token = cookieToken || bearerToken;

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Not authorized — authentication token missing",
      });
      return;
    }

    const secretKey = process.env.JWT_SECRET;
    if (!secretKey) {
      throw new Error("JWT_SECRET is not defined");
    }

    const decoded = jwt.verify(token, secretKey) as TokenPayload;
    if (!decoded.id || typeof decoded.id !== "string") {
      res.status(401).json({
        success: false,
        message: "Not authorized — invalid token payload",
      });
      return;
    }

    const user = await User.findById(decoded.id).select(
      "fullName email timezone"
    );
    if (!user) {
      res.status(401).json({
        success: false,
        message: "Not authorized — user no longer exists",
      });
      return;
    }

    req.user = {
      id: user._id.toString(),
      fullName: user.fullName,
      email: user.email,
      timezone: user.timezone,
    };

    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Not authorized — invalid or expired token",
    });
  }
};
