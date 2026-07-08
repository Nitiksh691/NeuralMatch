import { Request, Response } from "express";
import User from "../models/User";
import { AuthRequest } from "../middleware/auth.middleware";

export const getProfile = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findById(req.params.id).select("-passwordHash");
        if (!user) {
            res.status(404).json({ error: "User not found" });
            return;
        }
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
};

export const followUser = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const currentUserId = req.user!._id;
        const targetUserId = req.params.id;

        if (currentUserId.toString() === targetUserId) {
            res.status(400).json({ error: "Cannot follow yourself" });
            return;
        }

        const targetUser = await User.findById(targetUserId);
        const currentUser = await User.findById(currentUserId);

        if (!targetUser || !currentUser) {
            res.status(404).json({ error: "User not found" });
            return;
        }

        if (!currentUser.following.includes(targetUser._id as any)) {
            currentUser.following.push(targetUser._id as any);
            targetUser.followers.push(currentUser._id as any);
            await currentUser.save();
            await targetUser.save();
        }

        res.status(200).json({ message: "Successfully followed user" });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
};

export const unfollowUser = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const currentUserId = req.user!._id;
        const targetUserId = req.params.id;

        const targetUser = await User.findById(targetUserId);
        const currentUser = await User.findById(currentUserId);

        if (!targetUser || !currentUser) return;

        currentUser.following = currentUser.following.filter(id => id.toString() !== targetUserId);
        targetUser.followers = targetUser.followers.filter(id => id.toString() !== currentUserId.toString());

        await currentUser.save();
        await targetUser.save();

        res.status(200).json({ message: "Successfully unfollowed user" });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
};
