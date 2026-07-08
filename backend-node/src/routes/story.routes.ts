import { Router } from "express";
import { uploadStory, getActiveStories } from "../controllers/story.controller";
import { authenticate } from "../middleware/auth.middleware";
import { upload } from "../config/cloudinary";

const router = Router();

router.post("/", authenticate, upload.single("media"), uploadStory);
router.get("/", authenticate, getActiveStories);

export default router;
