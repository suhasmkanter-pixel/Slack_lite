// routes/authRoutes.ts
import { Router } from "express";
import { Login, Register } from "../controllers/authController";
const router = Router();
router.post("/register", Register);
router.post("/login", Login);
export default router;
//# sourceMappingURL=authRoutes.js.map