import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import User, { IUser } from "../models/User";

export interface AuthRequest extends Request {
    user?: IUser;
}

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const token = req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            res.status(401).json({ error: "Authentication required" });
            return;
        }

        const decoded = jwt.verify(token, env.JWT_SECRET || "default_secret") as { id: string };
        const user = await User.findById(decoded.id);

        if (!user) {
            res.status(401).json({ error: "User not found" });
            return;
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ error: "Invalid token" });
    }
};
