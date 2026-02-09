import { Response } from "express";
import { AuthRequest } from "../types/auth.type";

export const dashboard = (req: AuthRequest, res: Response) => {
  res.json({
    message: "Welcome to dashboard",
    userId: req.user?.userId,
  });
};

export const verifyAuth = (req: AuthRequest, res: Response) => {
  res.json({
    authenticated: true,
    userId: req.user?.userId,
    message: "You are authenticated",
  });
};