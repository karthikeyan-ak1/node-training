import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import {
  dashboard,
  verifyAuth,
} from "../controllers/dashboard.controller";

const router = Router();

router.get("/dashboard", authenticate, dashboard);
router.get("/verify-auth", authenticate, verifyAuth);

export default router;
