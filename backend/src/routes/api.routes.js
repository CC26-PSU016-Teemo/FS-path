import { Router } from 'express'
import authRoutes from './auth.routes.js'
import competitionRoutes from './competition.routes.js'
const router = Router()

router.use('/auth', authRoutes)
router.use('/competitions', competitionRoutes)

/**
 * GET /api/ping
 * Quick liveness check for the frontend to verify API connectivity.
 */
router.get('/ping', (_req, res) => {
  res.json({ message: 'pong', timestamp: new Date().toISOString() })
})

// TODO: Add your feature routes here, e.g.:
// import userRoutes from './user.routes.js'
// router.use('/users', userRoutes)

export default router
