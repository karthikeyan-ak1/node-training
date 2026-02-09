import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { SECRET_TOKEN } from "../controllers/auth.controller";
import { AuthRequest } from "../types/auth.type";

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }
    const token = authHeader.split(" ")[1];

    try {
        const decodedToken = jwt.verify(token, SECRET_TOKEN) as JwtPayload;
        req.user = decodedToken;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
    }
}