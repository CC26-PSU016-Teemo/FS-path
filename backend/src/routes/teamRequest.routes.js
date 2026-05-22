import { Router }
  from "express";

import {
  createTeamRequest,
  getMyTeamRequests,
  acceptTeamRequest,
  rejectTeamRequest,
} from "../controllers/teamRequest.controller.js";

import {
  authMiddleware,
} from "../middleware/auth.middleware.js";

const router =
  Router();

// =========================
// Create Team Request
// =========================

router.post(
  "/:id",
  authMiddleware,
  createTeamRequest
);

router.get(
  "/my",
  authMiddleware,
  getMyTeamRequests
);

router.patch(
  "/accept/:id",
  authMiddleware,
  acceptTeamRequest
);

router.patch(
  "/reject/:id",
  authMiddleware,
  rejectTeamRequest
);

export default router;