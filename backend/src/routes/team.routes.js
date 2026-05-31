import { Router } from "express";

import {
  createTeam,
  getTeamsByCompetition,
  joinTeam,
  getAllTeams,
  deleteTeam,
  getMyTeams,
  getTeamById,
} from "../controllers/team.controller.js";

import {
  authMiddleware,
} from "../middleware/auth.middleware.js";

import { adminOnly } from "../middleware/admin.middleware.js";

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

// =========================
// Get All Teams
// =========================

router.get(
  "/",
  getAllTeams
);

// =========================
// Delete Team
// =========================

router.delete(
  "/:id",
  authMiddleware,
  adminOnly,
  deleteTeam
);

// =========================
// Delete Team
// =========================

router.get(
  '/me',
  authMiddleware,
  getMyTeams
)

// =========================
// Delete Team
// =========================
router.get(
  "/:id",
  authMiddleware,
  getTeamById
);
export default router;