import { Router } from "express";
import { createPost, getFeed, likePost, sharePost, getUserPosts } from "../controllers/post.controller";
import { authenticate } from "../middleware/auth.middleware";
import { upload } from "../config/cloudinary";

const router = Router();

router.post("/", authenticate, upload.single("media"), createPost);
router.get("/feed", authenticate, getFeed);
router.get("/user/:userId", authenticate, getUserPosts);
router.post("/:id/like", authenticate, likePost);
router.post("/:id/share", authenticate, sharePost);

export default router;
