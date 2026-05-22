import { Router } from "express";

import { createFeed, getFeeds, updateFeed, deleteFeed, getMyFeeds} from "../controllers/feed.controller.js";

import { authMiddleware, } from "../middleware/auth.middleware.js";

import { upload, } from "../middleware/upload.middleware.js";

const router = Router();

// =========================
// Create Feed
// =========================

router.post("/", authMiddleware, upload.single("image"), createFeed);

// =========================
// Get All Feeds
// =========================

router.get("/", getFeeds);

// =========================
// Update Feed
// =========================

router.patch("/:id", authMiddleware, upload.single("image"),updateFeed);

// =========================
// Delete Feed
// =========================

router.delete("/:id",authMiddleware,deleteFeed);

// =========================
// Get Feed by User ID
// =========================
router.get('/me', authMiddleware, getMyFeeds);

export default router;