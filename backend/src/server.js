import 'dotenv/config'
import dotenv from 'dotenv'
console.log(process.env.MONGODB_URI)

import app from './app.js'
import connectDB from './config/db.js'

dotenv.config()

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.log(error.message)
  }
}

startServer()










// import express from 'express'
// import cors from 'cors'
// import 'dotenv/config'

// import connectDB from './config/db.js'

// import authRoutes from './routes/auth.routes.js'
// import apiRoutes from './routes/api.routes.js'

// const app = express()
// const PORT = process.env.PORT || 5005

// // ── Connect MongoDB ─────────────────────────────────────────
// await connectDB()

// // ── Middleware ──────────────────────────────────────────────
// app.use(cors({
//   origin: process.env.CLIENT_URL || 'http://localhost:5173',
//   credentials: true,
// }))

// app.use(express.json())
// app.use(express.urlencoded({ extended: true }))

// // ── Routes ──────────────────────────────────────────────────
// app.use('/api/auth', authRoutes)
// app.use('/api', apiRoutes)

// // ── Health check ────────────────────────────────────────────
// app.get('/health', (_req, res) => {
//   res.json({ status: 'ok', timestamp: new Date().toISOString() })
// })

// // ── 404 handler ─────────────────────────────────────────────
// app.use((_req, res) => {
//   res.status(404).json({ error: 'Route not found' })
// })

// // ── Global error handler ────────────────────────────────────
// app.use((err, _req, res, _next) => {
//   console.error(err.stack)

//   res.status(err.status || 500).json({
//     error: err.message || 'Internal Server Error',
//   })
// })

// app.listen(PORT, () => {
//   console.log(`🚀 Backend server running on http://localhost:${PORT}`)
// })

// export default app