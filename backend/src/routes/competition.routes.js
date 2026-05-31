import { Router } from "express"

import {
  createCompetition,
  getCompetitions,
  getCompetitionById,
  deleteCompetition,
  acceptCompetition,
  rejectCompetition,
  getAllCompetitionsAdmin,
  getRecommendations,
} from "../controllers/competition.controller.js"

import { upload } from "../middleware/upload.middleware.js"
import { authMiddleware } from "../middleware/auth.middleware.js"
import { adminOnly } from "../middleware/admin.middleware.js"

const router = Router()

router.post(
  "/",

  authMiddleware,

  upload.fields([
    {
      name: "image",
      maxCount: 1,
    },

    {
      name: "organizerLogo",
      maxCount: 1,
    },
  ]),
  createCompetition
)

router.get("/", getCompetitions)

router.get("/recommendation", authMiddleware, getRecommendations);


router.get(
  "/admin/all",
  authMiddleware,
  adminOnly,
  getAllCompetitionsAdmin
)

router.get("/:id", getCompetitionById)

router.delete(
  "/:id",
  authMiddleware,
  adminOnly,
  deleteCompetition
)

router.patch(
  "/accept/:id",
  authMiddleware,
  adminOnly,
  acceptCompetition
)

router.patch(
  "/reject/:id",
  authMiddleware,
  adminOnly,
  rejectCompetition
)


export default router