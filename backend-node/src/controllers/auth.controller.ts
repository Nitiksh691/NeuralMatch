import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User";
import { env } from "../config/env";
import { AuthRequest } from "../middleware/auth.middleware";

const JWT_SECRET = env.JWT_SECRET || "default_secret";

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            res.status(400).json({ error: "User with this email or username already exists" });
            return;
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = new User({ username, email, passwordHash });
        await user.save();

        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
        res.status(201).json({ token, user: { id: user._id, username: user.username, email: user.email, avatarUrl: user.avatarUrl } });
    } catch (err: any) {
        console.error("[Auth Register Error]:", err);
        res.status(500).json({ error: "Server error during registration", details: err.message });
    }
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            res.status(400).json({ error: "Invalid credentials" });
            return;
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            res.status(400).json({ error: "Invalid credentials" });
            return;
        }

        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
        res.status(200).json({ token, user: { id: user._id, username: user.username, email: user.email, avatarUrl: user.avatarUrl } });
    } catch (err: any) {
        console.error("[Auth Login Error]:", err);
        res.status(500).json({ error: "Server error during login", details: err.message });
    }
};

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const user = await User.findById(req.user?._id).select("-passwordHash");
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ error: "Server error fetching profile" });
    }
};
