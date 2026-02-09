import { Request, Response } from "express";
import { AppDataSource } from "../dataSource";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/User";

const userRepo = AppDataSource.getRepository(User)
export const SECRET_TOKEN = "secret_token_123456"

export const signup = async (req: Request, res: Response) => {
    
    try {
        const { email, password, name } = req.body

        if (!email || !password || !name) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const ifUserAlreadyExists = await userRepo.findOneBy({ email })
        if (ifUserAlreadyExists) {
            return res.status(400).json({ message: "User already exists" })
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = userRepo.create({
      name,
      email,
      password: hashedPassword,
    });

    await userRepo.save(newUser);
    return res.status(201).json({ message: "User created successfully", user: { email, name, id: newUser.id } });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }

}

export const login = async (req: Request, res: Response) => {
    
    try {
       
        const { email, password, rememberMe } = req.body;
         if (!email) {
            return res.status(404).json({ message: "Email is missing" });
        }
        
        const user = await userRepo.findOneBy({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
       
            if (user.isLocked) {
    return res.status(403).json({ message: "Account locked" });
  }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            user.failedLoginAttempts += 1;
            if (user.failedLoginAttempts >= 5) {
                user.isLocked = true;
            }
            await userRepo.save(user);
            return res.status(401).json({ message: "Invalid credentials", attemptsLeft: Math.max(0, 5 - user.failedLoginAttempts),
 });
        }
        user.failedLoginAttempts = 0;

    
        const token = jwt.sign({ email: user.email }, SECRET_TOKEN, { expiresIn: rememberMe ? "7d" : "8h" });
        return res.status(200).json({ message: "Login successful", user: { email, name: user.name, id: user.id, token, expiresIn: rememberMe ? "7d" : "8h" } });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}