import { Router } from 'express'
import { forgotPassword, resetPassword, verifyPasswordResetOtp } from '../controllers/passwordReset.controller.js'

const router = Router()
router.post('/forgot-password', forgotPassword)
router.post('/verify-password-reset-otp', verifyPasswordResetOtp)
router.post('/reset-password', resetPassword)

export default router
