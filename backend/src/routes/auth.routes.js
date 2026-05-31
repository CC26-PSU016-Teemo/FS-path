import { Router } from 'express'
import { registerUser, loginUser, getCurrentUser, addSkill, removeSkill, addExperience, 
        updateBio, updateProfile, updateProfilePicture, getAllUsersAdmin, suspendUser, restoreUser, savePreferences } from '../controllers/auth.controller.js'
import { authMiddleware } from '../middleware/auth.middleware.js'
import { adminOnly } from '../middleware/admin.middleware.js'
import { upload } from "../middleware/upload.middleware.js"
const router = Router();

// Daftar route autentikasi di sini
router.post('/register', registerUser);
router.post('/login', loginUser);
router.patch("/preferences", authMiddleware, savePreferences)
router.post("/experiences", authMiddleware, addExperience);
router.post("/skills", authMiddleware, addSkill);
router.delete("/skills", authMiddleware, removeSkill);
router.patch("/bio", authMiddleware, updateBio);
router.patch("/profile", authMiddleware, updateProfile)
router.patch("/profile-picture", authMiddleware, upload.single("avatar"), updateProfilePicture)
router.get("/me", authMiddleware, getCurrentUser);
router.get(
    '/admin/all',
    authMiddleware,
    adminOnly,
    getAllUsersAdmin
)

// router.patch(
//     '/toggle-role/:id',
//     authMiddleware,
//     adminOnly,
//     toggleUserRole
// )


router.patch(
    '/suspend/:id',
    authMiddleware,
    adminOnly,
    suspendUser
)

router.patch(
    '/restore/:id',
    authMiddleware,
    adminOnly,
    restoreUser
)

export default router;








// di bawah adalah versi awal code

// import { Router } from 'express'

// const router = Router()

// /**
//  * POST /api/auth/login
//  * Placeholder – ganti dengan logika autentikasi asli (JWT, session, dll.)
//  */
// router.post('/login', (req, res) => {
//   const { email, password } = req.body

//   // TODO: validasi kredensial terhadap database
//   if (!email || !password) {
//     return res.status(400).json({ error: 'Email dan password diperlukan' })
//   }

//   // Respons sementara – ganti dengan pembuatan token asli
//   res.json({
//     message: 'Login berhasil',
//     user: { id: 1, email },
//     token: 'stub-jwt-token',
//   })
// })

// /**
//  * POST /api/auth/register
//  */
// router.post('/signup', (req, res) => {
//   const { email, password, name } = req.body

//   if (!email || !password || !name) {
//     return res.status(400).json({ error: 'Semua field diperlukan' })
//   }

//   // TODO: buat user di database
//   res.status(201).json({
//     message: 'Registrasi berhasil',
//     user: { id: 2, email, name },
//   })
// })

// /**
//  * POST /api/auth/logout
//  */
// router.post('/logout', (_req, res) => {
//   // TODO: invalidasi token / bersihkan session
//   res.json({ message: 'Logout berhasil' })
// })

// export default router
