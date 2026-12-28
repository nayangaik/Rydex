import { Router } from 'express'

import { register }  from '../controllers/SignUp.controller.js'
import { signin }    from '../controllers/SignIn.controller.js'
import { verifyOtp } from '../controllers/verify.controller.js'
import { resendOtp } from '../controllers/resendOtp.controller.js'
import { refresh } from '../controllers/refresh.controller.js'
import { getMe } from '../controllers/me.controller.js'
import { logout } from '../controllers/logout.controller.js'
import {
  handleGoogleOAuthCallback,
  initiateGoogleOAuth,
} from '../controllers/google.controller.js'
import { requireInternalActor } from '../middleware/internal.js'
import {
  forgotPassword,
  resetPassword,
  verifyPasswordResetOtp,
} from '../controllers/passwordReset.controller.js'

const router = Router()

/* ── Credentials Sign-Up / Sign-In workflow ─────────────────────── */
router.post('/register',    register)   // POST /api/auth/register
router.post('/signin',      signin)     // POST /api/auth/signin
router.post('/refresh',     refresh)    // POST /api/auth/refresh
router.get('/me', requireInternalActor, getMe)
router.post('/logout', requireInternalActor, logout)
router.post('/forgot-password', forgotPassword)
router.post('/verify-password-reset-otp', verifyPasswordResetOtp)
router.post('/reset-password', resetPassword)
router.get('/google', initiateGoogleOAuth)
router.get('/callback/google', handleGoogleOAuthCallback)
/* ── OTP verification ───────────────────────────────────────────── */
router.post('/verify-otp',  verifyOtp)  // POST /api/auth/verify-otp
router.post('/resend-otp',  resendOtp)  // POST /api/auth/resend-otp

export default router
