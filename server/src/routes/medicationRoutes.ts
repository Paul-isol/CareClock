import { Router } from "express";
import {
  archiveMedication,
  createMedication,
  getMedicationById,
  getMedications,
  restoreMedication,
  updateMedication,
} from "../controllers/medicationController";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

// All medication routes require authentication
router.use(protect);

router.get("/", getMedications);
router.post("/", createMedication);
router.get("/:id", getMedicationById);
router.put("/:id", updateMedication);
router.patch("/:id/archive", archiveMedication);
router.patch("/:id/restore", restoreMedication);

export default router;
