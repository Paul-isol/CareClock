import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectToMongoDB } from "./config/db";
import authRoutes from "./routes/authRoutes";
import medicationRoutes from "./routes/medicationRoutes";
import doseLogRoutes from "./routes/doseLogRoutes";
import { errorHandler, notFound } from "./middlewares/errorMiddleware";

dotenv.config();
const app = express();

const PORT = process.env.PORT || 3001;
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") || [
  "http://localhost:5173",
];

app.use(express.json());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(cookieParser());

connectToMongoDB();

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "CareClock API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/medications", medicationRoutes);
app.use("/api/dose-logs", doseLogRoutes);

// 404 & centralized error handler
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
