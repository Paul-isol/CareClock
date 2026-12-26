import { Router } from "express";
import {
  getDoseLogs,
  getTodayAlerts,
  logDoseStatus,
  syncMissedDoses,
} from "../controllers/doseLogController";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

// All dose log routes require authentication
router.use(protect);

router.get("/today", getTodayAlerts);
router.post("/sync-missed", syncMissedDoses);
router.get("/", getDoseLogs);
router.patch("/:id", logDoseStatus);

export default router;
