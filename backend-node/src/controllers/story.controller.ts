import { Response } from "express";
import Story from "../models/Story";
import { AuthRequest } from "../middleware/auth.middleware";

export const uploadStory = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { durationHours = 24, privacy = "public" } = req.body;
        const mediaUrl = req.file?.path;
        
        if (!mediaUrl) {
            res.status(400).json({ error: "Media file is required for a story" });
            return;
        }

        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + parseInt(durationHours, 10));

        const story = new Story({
            author: req.user!._id,
            mediaUrl,
            privacy,
            expiresAt
        });

        await story.save();
        res.status(201).json(story);
    } catch (err: any) {
        console.error("[Upload Story Error]:", err);
        res.status(500).json({ error: "Failed to upload story", details: err.message });
    }
};

export const getActiveStories = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        // Fetch all active public stories (MongoDB automatically deletes expired ones due to TTL index)
        // Also fetch stories from friends if privacy === 'friends'
        const currentUserId = req.user!._id;
        const currentUserFollowing = req.user!.following;

        const stories = await Story.find({
            $or: [
                { privacy: "public" },
                { privacy: "friends", author: { $in: currentUserFollowing } },
                { author: currentUserId } // my own stories
            ]
        }).populate("author", "username avatarUrl").sort({ createdAt: -1 });

        res.status(200).json(stories);
    } catch (err: any) {
        console.error("[Get Stories Error]:", err);
        res.status(500).json({ error: "Failed to fetch stories", details: err.message });
    }
};
