import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { getUsers, softDeleteUser, updateUser } from "../controllers/users.controller";

const router = Router()

router.get("/getUsers", authenticate, getUsers)
router.put("/editUser/:id", authenticate, updateUser)
router.delete("/deleteUser/:id", authenticate, softDeleteUser);

export default router