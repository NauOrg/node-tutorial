import { Router } from "express";
import { getMe,getAllUsers } from "../controllers/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.get("/me", authMiddleware, getMe);
router.get("/", authMiddleware, getAllUsers);

export default router;