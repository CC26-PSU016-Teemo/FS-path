import { Router }
  from "express"

import {
  getDashboardStats,
} from "../controllers/admin.controller.js"

import {
  authMiddleware,
} from "../middleware/auth.middleware.js"

import {
  adminOnly,
} from "../middleware/admin.middleware.js"

const router =
  Router()

router.get(
  "/dashboard",
  authMiddleware,
  adminOnly,
  getDashboardStats
)

export default router