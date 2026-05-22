import { Router } from "express";

import {
  createTeam,
  getTeamsByCompetition,
  joinTeam,
} from "../controllers/team.controller.js";

import {
  authMiddleware,
} from "../middleware/auth.middleware.js";

const router =
  Router();

// =========================
// Create Team
// =========================

router.post(
  "/",
  authMiddleware,
  createTeam
);

// =========================
// Get Teams By Competition
// =========================

router.get(
  "/competition/:id",
  getTeamsByCompetition
);

router.patch(
  "/join/:id",
  authMiddleware,
  joinTeam
);

export default router;