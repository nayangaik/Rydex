import 'dotenv/config'
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import bcrypt from 'bcryptjs'
import prisma from '../lib/db.js'
import { sendMail } from '../lib/email.js'

const OTP_TTL_MS = 10 * 60 * 1000
const RESET_TTL_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 5
const normalizeEmail = (value) => typeof value === 'string' ? value.trim().toLowerCase() : ''
const hash = (value) => createHash('sha256').update(value).digest('hex')
const hashOtp = (value) => createHash('sha256').update(`${process.env.OTP_HASH_SECRET}:${value}`).digest('hex')
const sameHash = (left, right) => {
  const a = Buffer.from(left, 'hex'); const b = Buffer.from(right, 'hex')
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function forgotPassword(req, res) {
  const email = normalizeEmail(req.body?.email)
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 255) return res.status(400).json({ success: false, message: 'Enter a valid email address.' })
  try {
    const user = await prisma.identifier.findUnique({ where: { email }, select: { id: true, isVerified: true, accountStatus: true } })
    // Keep the response identical for unknown, unverified, and ineligible accounts.
    if (user?.isVerified && ['ACTIVE', 'PENDING'].includes(user.accountStatus)) {
      const now = new Date(); const otp = String(randomBytes(4).readUInt32BE(0) % 1_000_000).padStart(6, '0')
      const challenge = await prisma.$transaction(async (tx) => {
        await tx.otpChallenge.updateMany({ where: { userId: user.id, purpose: 'PASSWORD_RECOVERY', usedAt: null, revokedAt: null }, data: { revokedAt: now } })
        await tx.passwordResetToken.updateMany({ where: { userId: user.id, usedAt: null, revokedAt: null }, data: { revokedAt: now } })
        return tx.otpChallenge.create({ data: {
          userId: user.id, emailNormalized: email, purpose: 'PASSWORD_RECOVERY', originatingFlow: 'PASSWORD_RECOVERY',
          originatingFlowIntent: 'PASSWORD_RECOVERY', otpHash: hashOtp(otp), attempts: 0, maxAttempts: MAX_ATTEMPTS,
          requestIp: req.ip || '127.0.0.1', deviceFingerprintHash: hash(String(req.get('user-agent') || 'unknown')),
          expiresAt: new Date(now.getTime() + OTP_TTL_MS),
        } })
      })
      try {
        await sendMail(email, 'Reset Your Rydex Password', `<div style="font-family:Arial,sans-serif"><h2>Password reset</h2><p>Use this code to reset your password:</p><h1>${otp}</h1><p>This code expires in 10 minutes.</p></div>`)
      } catch (error) {
        await prisma.otpChallenge.update({ where: { id: challenge.id }, data: { revokedAt: new Date() } })
        console.error('[auth-service] password reset email failed:', error)
        return res.status(502).json({ success: false, message: 'Could not deliver the verification email. Please try again.' })
      }
    }
    return res.status(200).json({ success: true, message: 'If an eligible account exists for that email, a verification code has been sent.' })
  } catch (error) {
    console.error('[auth-service] forgot password failed:', error)
    return res.status(500).json({ success: false, message: 'Could not start password recovery. Please try again.' })
  }
}

export async function verifyPasswordResetOtp(req, res) {
  const email = normalizeEmail(req.body?.email); const otp = typeof req.body?.otp === 'string' ? req.body.otp : ''
  if (!/^\S+@\S+\.\S+$/.test(email) || !/^\d{6}$/.test(otp)) return res.status(400).json({ success: false, message: 'Enter a valid email and 6-digit code.' })
  try {
    const challenge = await prisma.otpChallenge.findFirst({ where: { emailNormalized: email, purpose: 'PASSWORD_RECOVERY', usedAt: null, revokedAt: null }, orderBy: { createdAt: 'desc' } })
    const now = new Date()
    if (!challenge || !challenge.userId || challenge.isLocked || challenge.expiresAt <= now) return res.status(400).json({ success: false, message: 'The code is invalid or expired. Request a new code.' })
    const valid = sameHash(challenge.otpHash, hashOtp(otp))
    if (!valid) {
      const attempts = challenge.attempts + 1
      await prisma.otpChallenge.updateMany({ where: { id: challenge.id, usedAt: null, revokedAt: null }, data: { attempts, isLocked: attempts >= challenge.maxAttempts } })
      return res.status(attempts >= challenge.maxAttempts ? 429 : 400).json({ success: false, message: attempts >= challenge.maxAttempts ? 'Too many incorrect codes. Request a new code.' : 'The verification code is incorrect.', attemptsRemaining: Math.max(0, challenge.maxAttempts - attempts) })
    }
    const rawToken = randomBytes(32).toString('hex')
    await prisma.$transaction(async (tx) => {
      const consumed = await tx.otpChallenge.updateMany({ where: { id: challenge.id, usedAt: null, revokedAt: null, isLocked: false, expiresAt: { gt: now } }, data: { usedAt: now } })
      if (consumed.count !== 1) throw new Error('OTP_CHALLENGE_ALREADY_CONSUMED')
      await tx.passwordResetToken.updateMany({ where: { userId: challenge.userId, usedAt: null, revokedAt: null }, data: { revokedAt: now } })
      await tx.passwordResetToken.create({ data: { userId: challenge.userId, otpChallengeId: challenge.id, tokenHash: hash(rawToken), expiresAt: new Date(now.getTime() + RESET_TTL_MS) } })
    })
    return res.status(200).json({ success: true, message: 'Email verified.', resetToken: rawToken })
  } catch (error) {
    if (error.message === 'OTP_CHALLENGE_ALREADY_CONSUMED') return res.status(409).json({ success: false, message: 'This code has already been used. Request a new code.' })
    console.error('[auth-service] password reset OTP verification failed:', error)
    return res.status(500).json({ success: false, message: 'Could not verify the code. Please try again.' })
  }
}

export async function resetPassword(req, res) {
  const token = typeof req.body?.reset_token === 'string' ? req.body.reset_token : ''
  const password = typeof req.body?.new_password === 'string' ? req.body.new_password : ''
  if (!/^[a-f0-9]{64}$/i.test(token)) return res.status(400).json({ success: false, message: 'The reset session is invalid or expired. Verify your email again.' })
  if (password.length < 8 || password.length > 128) return res.status(400).json({ success: false, message: 'Password must be between 8 and 128 characters.' })
  try {
    const now = new Date(); const tokenHash = hash(token); const passwordHash = await bcrypt.hash(password, 12)
    await prisma.$transaction(async (tx) => {
      const record = await tx.passwordResetToken.findUnique({ where: { tokenHash } })
      if (!record || record.usedAt || record.revokedAt || record.expiresAt <= now) throw new Error('RESET_TOKEN_INVALID')
      const consumed = await tx.passwordResetToken.updateMany({ where: { id: record.id, usedAt: null, revokedAt: null, expiresAt: { gt: now } }, data: { usedAt: now } })
      if (consumed.count !== 1) throw new Error('RESET_TOKEN_INVALID')
      await tx.identifier.update({ where: { id: record.userId }, data: { password: passwordHash, passwordChangedAt: now } })
      await tx.userSession.updateMany({ where: { userId: record.userId, isActive: true }, data: { isActive: false, revokedAt: now, revokeReason: 'ADMIN_OR_SECURITY_LOCK' } })
      await tx.refreshToken.updateMany({ where: { userId: record.userId, isRevoked: false }, data: { isRevoked: true, revokedAt: now } })
      await tx.trustedDevice.updateMany({ where: { userId: record.userId, isRevoked: false }, data: { isRevoked: true } })
      await tx.passwordResetToken.updateMany({ where: { userId: record.userId, id: { not: record.id }, usedAt: null, revokedAt: null }, data: { revokedAt: now } })
    })
    return res.status(200).json({ success: true, message: 'Password changed successfully. Please sign in with your new password.' })
  } catch (error) {
    if (error.message === 'RESET_TOKEN_INVALID') return res.status(400).json({ success: false, message: 'The reset session is invalid or expired. Verify your email again.' })
    console.error('[auth-service] password reset failed:', error)
    return res.status(500).json({ success: false, message: 'Could not change the password. Please try again.' })
  }
}
