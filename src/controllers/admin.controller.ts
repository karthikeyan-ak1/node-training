import { Request, Response } from "express";
import { AppDataSource } from "../dataSource";
import { User } from "../models/User";

const userRepo = AppDataSource.getRepository(User);

export const clearLock = async (req: Request, res: Response) => {
  const { email } = req.body;
    if (!email) {
        return res.status(404).json({ message: "Enter a valid email" });
    }
  const user = await userRepo.findOne({ where: { email } });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  if (!user.isLocked) {
    return res.status(400).json({ message: "Account is not locked" });
  }

  user.failedLoginAttempts = 0;
  user.isLocked = false;
  await userRepo.save(user);

  res.json({ message: "Account unlocked successfully" });
};
