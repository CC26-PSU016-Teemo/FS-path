import { Router } from 'express'
import authRoutes from './auth.routes.js'
import competitionRoutes from './competition.routes.js'
import feed from './feed.routes.js'
import team from './team.routes.js'
import teamRequest from './teamRequest.routes.js'
import adminRoutes from './admin.routes.js'
import teamMessageRoutes from './teamMessage.js'

const router = Router()

router.use('/auth', authRoutes);
router.use('/competitions', competitionRoutes);
router.use('/feed', feed);
router.use('/team', team);
router.use('/team-request', teamRequest);
router.use('/admin', adminRoutes);
router.use('/team-message', teamMessageRoutes);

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
