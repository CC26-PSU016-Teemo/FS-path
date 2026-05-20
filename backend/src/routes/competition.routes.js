import { Router } from "express"

import {
  createCompetition,
  getCompetitions,
  getCompetitionById,
} from "../controllers/competition.controller.js"

import { upload } from "../middleware/upload.middleware.js"
import { authMiddleware } from "../middleware/auth.middleware.js"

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

router.get(
  "/",
  getCompetitions
)

router.get(
  "/:id",
  getCompetitionById
)

export default router