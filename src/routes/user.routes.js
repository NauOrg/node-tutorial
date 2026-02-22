import { Router } from "express";
import { getMe,getAllUsers } from "../controllers/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";

const router = Router();

router.get("/me", authMiddleware, getMe);
router.get("/", authMiddleware,allowRoles("ADMIN"), getAllUsers);

export default router;