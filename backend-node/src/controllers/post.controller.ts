import { Response } from "express";
import Post from "../models/Post";
import { AuthRequest } from "../middleware/auth.middleware";

export const createPost = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { type, content } = req.body;
        const mediaUrl = req.file?.path; // populated by multer-storage-cloudinary
        
        if (type === "blog" && !content) {
            res.status(400).json({ error: "Blog posts require content" });
            return;
        }

        const post = new Post({
            author: req.user!._id,
            type,
            content,
            mediaUrl
        });

        await post.save();
        res.status(201).json(post);
    } catch (err: any) {
        console.error("[Create Post Error]:", err);
        res.status(500).json({ error: "Failed to create post", details: err.message });
    }
};

export const getFeed = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        // Simple feed: latest posts by anyone (since anyone can see anyone per requirements)
        const posts = await Post.find()
            .sort({ createdAt: -1 })
            .limit(20)
            .populate("author", "username avatarUrl");
            
        res.status(200).json(posts);
    } catch (err: any) {
        console.error("[Get Feed Error]:", err);
        res.status(500).json({ error: "Failed to fetch feed", details: err.message });
    }
};

export const getUserPosts = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const posts = await Post.find({ author: req.params.userId })
            .sort({ createdAt: -1 })
            .populate("author", "username avatarUrl");
            
        res.status(200).json(posts);
    } catch (err: any) {
        console.error("[Get User Posts Error]:", err);
        res.status(500).json({ error: "Failed to fetch user posts", details: err.message });
    }
};

export const likePost = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            res.status(404).json({ error: "Post not found" });
            return;
        }

        const userId = req.user!._id as any;
        if (!post.likes.includes(userId)) {
            post.likes.push(userId);
            await post.save();
        } else {
            // Unlike
            post.likes = post.likes.filter(id => id.toString() !== userId.toString());
            await post.save();
        }

        res.status(200).json(post);
    } catch (err) {
        res.status(500).json({ error: "Failed to like post" });
    }
};

export const sharePost = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            res.status(404).json({ error: "Post not found" });
            return;
        }

        post.shares += 1;
        await post.save();

        res.status(200).json(post);
    } catch (err) {
        res.status(500).json({ error: "Failed to share post" });
    }
};
