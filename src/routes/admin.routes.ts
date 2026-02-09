import { Router } from "express";
import { clearLock } from "../controllers/admin.controller";

const router = Router()

router.post("/clear-lock", clearLock)

export default router;
