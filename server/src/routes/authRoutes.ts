import { Router } from "express";
import {
  getMe,
  login,
  logout,
  register,
  updateProfile,
} from "../controllers/authController";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, getMe);
router.patch("/me", protect, updateProfile);

export default router;
