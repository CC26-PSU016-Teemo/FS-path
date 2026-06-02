import { Router } from "express";

import {
  getTeamMessages,
  sendTeamMessage,
  deleteTeamMessage,
} from "../controllers/teamMessage.controller.js";

import {
  authMiddleware,
} from "../middleware/auth.middleware.js";

const router =
  Router();

// =========================
// Get Messages
// =========================

router.get(
  "/:teamId",
  authMiddleware,
  getTeamMessages
);

// =========================
// Send Message
// =========================

router.post(
  "/:teamId",
  authMiddleware,
  sendTeamMessage
);

// =========================
// Delete Message
// =========================

router.delete(
  "/:id",
  authMiddleware,
  deleteTeamMessage
);

export default router;