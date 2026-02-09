import { Request, Response } from "express";
import { AppDataSource } from "../dataSource";
import { User } from "../models/User";
import { IsNull, QueryFailedError } from "typeorm";
import { getPagination } from "../utils/pagination.util";

const userRepo = AppDataSource.getRepository(User);

export const getUsers = async (req: Request, res: Response) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const [users, total] = await userRepo.findAndCount({
      where: { deletedAt: IsNull() },
      select: ["createdAt", "email", "name", "id", "isActive"],
      order: {
        createdAt: "DESC",
      },
      skip,
      take: limit,
    });
    return res.status(200).json({
      users,
      message: "Users fetched successfully",
      count: users.length,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch users" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    if (!id) {
      return res.status(400).json({ message: "User id is required" });
    }
    const { name, email, isActive } = req.body;
    const user = await userRepo.findOneBy({ id });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (isActive !== undefined) user.isActive = isActive;
    await userRepo.save(user);
    return res.status(200).json({
      message: "User updated successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    if (
      error instanceof QueryFailedError &&
      (error as { code?: string }).code === "23505"
    ) {
      return res.status(400).json({ message: "Email already exists" });
    }

    return res.status(500).json({ message: "Failed to update user" });
  }
};

export const softDeleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "User id is required" });
    }

    const user = await userRepo.findOne({
      where: { id: id as string },
      withDeleted: true,
    });

    if (!user || user.deletedAt) {
      return res.status(404).json({ message: "User not found" });
    }

    await userRepo.softDelete(id);

    return res.status(200).json({
      message: "User soft deleted successfully",
    });
  } catch {
    return res.status(500).json({ message: "Failed to delete user" });
  }
};
