import { Router } from 'express'

import { register }  from '../controllers/SignUp.controller.js'
import { signin }    from '../controllers/SignIn.controller.js'
import { verifyOtp } from '../controllers/verify.controller.js'
import { resendOtp } from '../controllers/resendOtp.controller.js'

const router = Router()

/* ── Credentials Sign-Up / Sign-In workflow ─────────────────────── */
router.post('/register',    register)   // POST /api/auth/register
router.post('/signin',      signin)     // POST /api/auth/signin

/* ── OTP verification ───────────────────────────────────────────── */
router.post('/verify-otp',  verifyOtp)  // POST /api/auth/verify-otp
router.post('/resend-otp',  resendOtp)  // POST /api/auth/resend-otp

export default router
