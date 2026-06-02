import { Router } from "express";

import {
  createTeam,
  getTeamsByCompetition,
  joinTeam,
  getAllTeams,
  deleteTeam,
  deleteTeamByCaptain,
  getMyTeams,
  getTeamById,
  leaveTeam,
  kickMember,
  getCompetitionTeams,
  removeCompetitionTeam,
} from "../controllers/team.controller.js";

import {
  authMiddleware,
} from "../middleware/auth.middleware.js";

import {
  adminOnly,
} from "../middleware/admin.middleware.js";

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

// =========================
// Join Team
// =========================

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
// Get My Teams
// =========================

router.get(
  "/me",
  authMiddleware,
  getMyTeams
);

// =========================
// Leave Team
// =========================

router.patch(
  "/leave/:id",
  authMiddleware,
  leaveTeam
);

// =========================
// Kick Member
// =========================

router.patch(
  "/kick/:teamId/:memberId",
  authMiddleware,
  kickMember
);

router.get(
  "/competitions/:id/teams",
  authMiddleware,
  getCompetitionTeams
);

router.delete(
  "/competitions/:id/team/:teamId",
  authMiddleware,
  removeCompetitionTeam
);

// =========================
// Get Team By Id
// =========================

router.get(
  "/:id",
  authMiddleware,
  getTeamById
);

// =========================
// Delete Team By Captain
// =========================

router.delete(
  "/:id",
  authMiddleware,
  deleteTeamByCaptain
);

// =========================
// Delete Team By Admin
// =========================

router.delete(
  "/admin/:id",
  authMiddleware,
  adminOnly,
  deleteTeam
);


export default router;