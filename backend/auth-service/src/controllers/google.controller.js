
import '../env.js'

/**
 * oauth.controller.js
 *
 * GET /api/auth/google
 * 4F-1 — Google OAuth Initiation
 */

import {
  randomBytes,
  createHash,
  createCipheriv,
  createDecipheriv,
  timingSafeEqual,
} from 'node:crypto'
import { OAuth2Client } from 'google-auth-library'
import prisma from '../lib/db.js'
import { sendMail } from '../lib/email.js'
import {
  createSessionForUser,
  generateOtp,
  getTrustedRequestContext,
  getTrustedUntil,
  hashOtp,
  normalizeEmail,
  OTP_TTL_MS,
  setOtpChallengeCookie,
} from '../lib/auth.helpers.js'

// ------------------------------------------------------------
// GOOGLE OAUTH CONFIGURATION
// ------------------------------------------------------------

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth'

const OAUTH_STATE_TTL_MS = 10 * 60 * 1000
const OAUTH_STATE_COOKIE = 'google_oauth_state'

function setOAuthStateCookie(res, state) {
  res.cookie(OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/auth/callback/google',
    maxAge: OAUTH_STATE_TTL_MS,
  })
}

function clearOAuthStateCookie(res) {
  res.clearCookie(OAUTH_STATE_COOKIE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/auth/callback/google',
  })
}

function matchesOAuthStateCookie(cookieState, state) {
  if (typeof cookieState !== 'string' || typeof state !== 'string') return false
  const cookieBytes = Buffer.from(cookieState)
  const stateBytes = Buffer.from(state)
  return cookieBytes.length === stateBytes.length && timingSafeEqual(cookieBytes, stateBytes)
}

// ------------------------------------------------------------
// CRYPTOGRAPHIC HELPERS
// ------------------------------------------------------------

function generateRandomValue(bytes = 32) {
  return randomBytes(bytes).toString('base64url')
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex')
}

// ------------------------------------------------------------
// PKCE VERIFIER ENCRYPTION
// AES-256-GCM
// ------------------------------------------------------------

function encryptCodeVerifier(codeVerifier) {
  const key = Buffer.from(
    process.env.OAUTH_ENCRYPTION_KEY || '',
    'base64'
  )

  if (key.length !== 32) {
    throw new Error('Invalid OAUTH_ENCRYPTION_KEY configuration.')
  }

  const iv = randomBytes(12)

  const cipher = createCipheriv('aes-256-gcm', key, iv)

  const encrypted = Buffer.concat([
    cipher.update(codeVerifier, 'utf8'),
    cipher.final(),
  ])

  const authTag = cipher.getAuthTag()

  // Format: IV.AUTH_TAG.CIPHERTEXT
  return [
    iv.toString('base64url'),
    authTag.toString('base64url'),
    encrypted.toString('base64url'),
  ].join('.')
}

// ------------------------------------------------------------
// GET /api/auth/google
// 4F-1 — INITIATE GOOGLE OAUTH
// ------------------------------------------------------------

export async function initiateGoogleOAuth(req, res) {
  try {
    // --------------------------------------------------------
    // 1. VALIDATE REQUEST INTENT
    // --------------------------------------------------------

    const intent = req.query?.intent

    if (intent !== 'GOOGLE_OAUTH_SIGNUP') {
      return res.status(400).json({
        success: false,
        message: 'Invalid Google OAuth flow intent.',
      })
    }

    // --------------------------------------------------------
    // 2. VALIDATE GOOGLE CONFIGURATION
    // --------------------------------------------------------

    const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID?.trim()
    const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET?.trim()
    const GOOGLE_CALLBACK_URL = process.env.GOOGLE_CALLBACK_URL?.trim()
    const FRONTEND_URL = process.env.FRONTEND_URL?.trim()
    const OAUTH_ENCRYPTION_KEY = process.env.OAUTH_ENCRYPTION_KEY?.trim()
    const missingConfiguration = [
      ['GOOGLE_CLIENT_ID', GOOGLE_CLIENT_ID],
      ['GOOGLE_CLIENT_SECRET', GOOGLE_CLIENT_SECRET],
      ['GOOGLE_CALLBACK_URL', GOOGLE_CALLBACK_URL],
      ['FRONTEND_URL', FRONTEND_URL],
      ['OAUTH_ENCRYPTION_KEY', OAUTH_ENCRYPTION_KEY],
    ]
      .filter(([, value]) => !value)
      .map(([name]) => name)
    const exampleClientId = GOOGLE_CLIENT_ID === 'your-google-oauth-client-id'

    if (
      missingConfiguration.length > 0 ||
      exampleClientId
    ) {
      console.error('[oauth] Invalid Google OAuth configuration.', {
        missing: missingConfiguration,
        exampleClientId,
      })

      return res.status(500).json({
        success: false,
        message: 'Google authentication requires a real Google OAuth client ID and complete configuration.',
      })
    }

    const callbackUrl = new URL(GOOGLE_CALLBACK_URL)
    const frontendUrl = new URL(FRONTEND_URL)

    if (
      !['http:', 'https:'].includes(callbackUrl.protocol) ||
      !['http:', 'https:'].includes(frontendUrl.protocol) ||
      (callbackUrl.protocol === 'http:' &&
        callbackUrl.hostname !== 'localhost')
    ) {
      return res.status(500).json({
        success: false,
        message: 'Invalid Google callback URL configuration.',
      })
    }

    // --------------------------------------------------------
    // 3. EXTRACT TRUSTED REQUEST CONTEXT
    // --------------------------------------------------------

    const context = getTrustedRequestContext(req)

    if (
      !context?.clientIp ||
      !context?.fingerprint ||
      !context?.userAgent
    ) {
      return res.status(400).json({
        success: false,
        message: 'Required device or request context is missing.',
      })
    }

    // --------------------------------------------------------
    // 4. GENERATE OAUTH STATE
    // --------------------------------------------------------

    const state = generateRandomValue(32)

    const stateHash = sha256(state)

    // --------------------------------------------------------
    // 5. GENERATE PKCE PARAMETERS
    // --------------------------------------------------------

    const codeVerifier = generateRandomValue(32)

    const codeChallenge = createHash('sha256')
      .update(codeVerifier)
      .digest('base64url')

    const encryptedVerifier = encryptCodeVerifier(codeVerifier)

    // --------------------------------------------------------
    // 6. STORE TEMPORARY OAUTH INFORMATION
    // --------------------------------------------------------

    const now = new Date()

    const expiresAt = new Date(
      now.getTime() + OAUTH_STATE_TTL_MS
    )

    await prisma.oauthPkceState.create({
      data: {
        stateHash,

        codeVerifierEncrypted: encryptedVerifier,

        codeChallenge,

        codeChallengeMethod: 'S256',

        flowIntent: 'GOOGLE_OAUTH_SIGNUP',

        // Risk evaluation intentionally skipped.
        wasRiskChecked: false,

        riskEvaluationId: null,

        redirectUri: GOOGLE_CALLBACK_URL,

        clientIp: context.clientIp,

        deviceFingerprintHash: context.fingerprint,

        userAgent: context.userAgent,

        expiresAt,
      },
    })
    setOAuthStateCookie(res, state)

    // --------------------------------------------------------
    // 7. CONSTRUCT GOOGLE AUTHORIZATION URL
    // --------------------------------------------------------

    const authorizationUrl = new URL(GOOGLE_AUTH_URL)

    authorizationUrl.searchParams.set(
      'client_id',
      GOOGLE_CLIENT_ID
    )

    authorizationUrl.searchParams.set(
      'redirect_uri',
      GOOGLE_CALLBACK_URL
    )

    authorizationUrl.searchParams.set(
      'response_type',
      'code'
    )

    authorizationUrl.searchParams.set(
      'scope',
      'openid email profile'
    )

    authorizationUrl.searchParams.set(
      'state',
      state
    )

    authorizationUrl.searchParams.set(
      'code_challenge',
      codeChallenge
    )

    authorizationUrl.searchParams.set(
      'code_challenge_method',
      'S256'
    )

    // --------------------------------------------------------
    // 8. RETURN AUTHORIZATION URL TO FRONTEND
    // --------------------------------------------------------

    return res.status(200).json({
      success: true,
      message: 'Google OAuth initiated successfully.',
      authorizationUrl: authorizationUrl.toString(),
    })

  } catch (error) {
    console.error('[oauth] Google OAuth initiation failed:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to initiate Google authentication.',
    })
  }
}

function decryptCodeVerifier(encryptedValue) {
  const key = Buffer.from(process.env.OAUTH_ENCRYPTION_KEY || '', 'base64')
  if (key.length !== 32) throw new Error('Invalid OAUTH_ENCRYPTION_KEY configuration.')

  const [encodedIv, encodedTag, encodedCiphertext, extra] = String(encryptedValue).split('.')
  if (!encodedIv || !encodedTag || !encodedCiphertext || extra) {
    throw new Error('Stored OAuth verifier is malformed.')
  }

  const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(encodedIv, 'base64url'))
  decipher.setAuthTag(Buffer.from(encodedTag, 'base64url'))
  return Buffer.concat([
    decipher.update(Buffer.from(encodedCiphertext, 'base64url')),
    decipher.final(),
  ]).toString('utf8')
}

function callbackUrl() {
  const frontend = process.env.FRONTEND_URL
  if (!frontend) throw new Error('FRONTEND_URL is not configured.')
  const url = new URL('/', frontend)
  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('Invalid FRONTEND_URL configuration.')
  }
  return url
}

function redirectToFrontend(res, { error, step, auth }) {

  const url = callbackUrl()
  url.searchParams.set('google_oauth', '1')
  if (error) url.searchParams.set('error', error)
  if (step) url.searchParams.set('step', step)
  if (auth) {
    url.hash = new URLSearchParams({
      success: 'true',
      message: 'Google sign-up successful.',
      action: 'AUTHENTICATED',
      accessToken: auth.accessToken,
      sessionId: auth.sessionId,
      userId: auth.user.id,
      name: auth.user.name,
      email: auth.user.email,
      role: auth.user.role,
      accountStatus: auth.accountStatus,
      isVerified: String(auth.user.isVerified),
    }).toString()
  }
  return res.redirect(302, url.toString())
}

async function writeOAuthSecurityEvent({ eventType, context, userId, email }) {
  try {
    await prisma.authAuditLog.create({
      data: {
        eventType,
        flowIntent: 'GOOGLE_OAUTH_SIGNUP',
        clientIp: context.clientIp,
        deviceFingerprintHash: context.fingerprint,
        userAgent: context.userAgent,
        ...(userId ? { userId } : {}),
        ...(email ? { emailAttempted: email } : {}),
      },
    })
  } catch (error) {
    console.error(`[oauth] Failed to record ${eventType}:`, error)
  }
}

async function findAndConsumeState(state) {
  if (typeof state !== 'string' || state.length < 32 || state.length > 256) return null
  const stateHash = sha256(state)
  const record = await prisma.oauthPkceState.findUnique({ where: { stateHash } })
  if (!record || record.flowIntent !== 'GOOGLE_OAUTH_SIGNUP') return null

  const consumed = await prisma.oauthPkceState.updateMany({
    where: {
      id: record.id,
      consumedAt: null,
      expiresAt: { gt: new Date() },
    },
    data: { consumedAt: new Date() },
  })
  return consumed.count === 1 ? record : null
}

function accountRestricted(user, now) {
  if (['SUSPENDED', 'BLOCKED'].includes(user.accountStatus)) return true
  return user.accountStatus === 'DELETED' &&
    (!user.deletedAt || now.getTime() - user.deletedAt.getTime() > 90 * 86_400_000)
}

function persistedStateContext(state) {
  return {
    clientIp: state.clientIp,
    fingerprint: state.deviceFingerprintHash,
    userAgent: state.userAgent,
  }
}

async function createGoogleOtpChallenge({ user, state, purpose, originatingFlow }) {
  const now = new Date()
  const otp = generateOtp()
  const challenge = await prisma.$transaction(async (tx) => {
    await tx.otpChallenge.updateMany({
      where: {
        userId: user.id,
        purpose,
        originatingFlow,
        usedAt: null,
        revokedAt: null,
        isLocked: false,
        expiresAt: { gt: now },
      },
      data: { revokedAt: now },
    })
    return tx.otpChallenge.create({
      data: {
        userId: user.id,
        emailNormalized: user.email,
        purpose,
        originatingFlow,
        originatingFlowIntent: 'GOOGLE_OAUTH_SIGNUP',
        otpHash: hashOtp(otp),
        requestIp: state.clientIp,
        deviceFingerprintHash: state.deviceFingerprintHash,
        expiresAt: new Date(now.getTime() + OTP_TTL_MS),
      },
    })
  })
  return { challenge, otp }
}

async function sendGoogleOtp(user, otp, purpose) {
  const stepUp = purpose === 'STEP_UP_MFA'
  const greeting = String(user.name || 'Rydex user').replace(/[&<>"']/g, '')
  await sendMail(
    user.email,
    stepUp ? 'Verify Your Google Sign-In' : 'Verify Your Rydex Account',
    `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
      <h2>${stepUp ? 'New Device Sign-In Verification' : 'Verify Your Rydex Account'}</h2>
      <p>Hello ${greeting}, use this code to ${stepUp ? 'confirm your new device' : 'verify your email address'}.</p>
      <h1 style="background:#f4f4f4;padding:10px;text-align:center;letter-spacing:5px">${otp}</h1>
      <p>This code expires in 10 minutes.</p>
    </div>`
  )
}

async function linkGoogleIdentity({ user, email, name, providerSub }) {
  const existingGoogleIdentity = await prisma.oauthIdentity.findUnique({
    where: { userId_provider: { userId: user.id, provider: 'GOOGLE' } },
    select: { id: true },
  })
  if (existingGoogleIdentity) throw new Error('GOOGLE_ACCOUNT_ALREADY_LINKED')

  await prisma.oauthIdentity.create({
    data: {
      userId: user.id,
      provider: 'GOOGLE',
      providerUserId: providerSub,
      googleSub: providerSub,
      providerEmail: email,
      providerEmailVerified: true,
      providerName: name,
      linkedVia: 'AUTO_VERIFIED_LINK',
    },
  })
  return user
}

async function completeGoogleAuthentication({ res, state, claims }) {
  const email = normalizeEmail(claims.email)
  const providerSub = claims.sub
  const name = typeof claims.name === 'string' && claims.name.trim()
    ? claims.name.trim().slice(0, 120)
    : email.split('@')[0].slice(0, 120)
  const now = new Date()

  const identity = await prisma.oauthIdentity.findUnique({
    where: { provider_providerUserId: { provider: 'GOOGLE', providerUserId: providerSub } },
    include: { user: true },
  })

  let user
  if (identity) {
    user = identity.user
    if (normalizeEmail(user.email) !== email) throw new Error('GOOGLE_IDENTITY_EMAIL_MISMATCH')
  } else {
    user = await prisma.identifier.findUnique({ where: { email } })
    if (user) {
      if (accountRestricted(user, now)) {
        await writeOAuthSecurityEvent({
          eventType: 'RESTRICTED_ACCOUNT_ACCESS_ATTEMPT',
          context: persistedStateContext(state),
          userId: user.id,
          email,
        })
        throw new Error('GOOGLE_ACCOUNT_RESTRICTED')
      }
      if (identity) {
        await prisma.oauthIdentity.update({
          where: { id: identity.id },
          data: { lastUsedAt: now },
        })
      }
      await linkGoogleIdentity({ user, email, name, providerSub })
    } else {
      user = await prisma.$transaction(async (tx) => {
        const createdUser = await tx.identifier.create({
          data: {
            name,
            email,
            password: null,
            role: 'RIDER',
            isVerified: true,
            emailVerifiedAt: now,
            accountStatus: 'PENDING',
          },
        })
        await tx.oauthIdentity.create({
          data: {
            userId: createdUser.id,
            provider: 'GOOGLE',
            providerUserId: providerSub,
            googleSub: providerSub,
            providerEmail: email,
            providerEmailVerified: true,
            providerName: name,
            linkedVia: 'INITIAL_SIGNUP',
          },
        })
        await tx.trustedDevice.create({
          data: {
            userId: createdUser.id,
            deviceFingerprintHash: state.deviceFingerprintHash,
            userAgent: state.userAgent,
            lastIp: state.clientIp,
            trustedUntil: getTrustedUntil(now),
            isInitialSignupDevice: true,
          },
        })
        return createdUser
      })
    }
  }

  if (accountRestricted(user, now)) {
    await writeOAuthSecurityEvent({
      eventType: 'RESTRICTED_ACCOUNT_ACCESS_ATTEMPT',
      context: persistedStateContext(state),
      userId: user.id,
      email,
    })
    throw new Error('GOOGLE_ACCOUNT_RESTRICTED')
  }

  if (!user.isVerified) {
    if (user.accountStatus !== 'PENDING') throw new Error('GOOGLE_ACCOUNT_RESTRICTED')
    const { challenge, otp } = await createGoogleOtpChallenge({
      user,
      state,
      purpose: 'EMAIL_VERIF',
      originatingFlow: 'ACCOUNT_ACTIVATION',
    })
    try {
      await sendGoogleOtp(user, otp, 'EMAIL_VERIF')
    } catch (error) {
      console.error('[oauth] Google account verification email failed:', error)
      return redirectToFrontend(res, { error: 'OTP_DELIVERY_FAILED' })
    }
    setOtpChallengeCookie(res, challenge.id)
    return redirectToFrontend(res, { step: 'EMAIL_VERIFICATION' })
  }

  const trusted = await prisma.trustedDevice.findUnique({
    where: {
      userId_deviceFingerprintHash: {
        userId: user.id,
        deviceFingerprintHash: state.deviceFingerprintHash,
      },
    },
  })

  if (user.accountStatus === 'DELETED' || !trusted || trusted.isRevoked || trusted.trustedUntil <= now) {
    if (user.mfaLockedUntil && user.mfaLockedUntil > now) {
      return redirectToFrontend(res, { error: 'GOOGLE_MFA_LOCKED' })
    }
    const isRecovery = user.accountStatus === 'DELETED'
    if (!isRecovery) {
      await writeOAuthSecurityEvent({
        eventType: 'NEW_DEVICE_SIGNIN_DETECTED',
        context: persistedStateContext(state),
        userId: user.id,
        email,
      })
    }
    const { challenge, otp } = await createGoogleOtpChallenge({
      user,
      state,
      purpose: 'STEP_UP_MFA',
      originatingFlow: isRecovery ? 'ACCOUNT_RECOVERY' : 'EXISTING_SIGNIN',
    })
    try {
      await sendGoogleOtp(user, otp, 'STEP_UP_MFA')
    } catch (error) {
      console.error('[oauth] Google sign-in verification email failed:', error)
      return redirectToFrontend(res, { error: 'OTP_DELIVERY_FAILED' })
    }
    setOtpChallengeCookie(res, challenge.id)
    return redirectToFrontend(res, {
      step: isRecovery ? 'ACCOUNT_RECOVERY_MFA_VERIFICATION' : 'STEP_UP_MFA_VERIFICATION',
    })
  }

  await prisma.trustedDevice.update({
    where: { id: trusted.id },
    data: {
      lastSeenAt: now,
      lastIp: state.clientIp,
      userAgent: state.userAgent,
    },
  })
  const session = await createSessionForUser({
    userId: user.id,
    role: user.role,
    deviceFingerprintHash: state.deviceFingerprintHash,
    clientIp: state.clientIp,
    res,
  })
  const freshUser = await prisma.identifier.findUnique({
    where: { id: user.id },
    select: { id: true, name: true, email: true, role: true, isVerified: true, accountStatus: true },
  })
  return redirectToFrontend(res, {
    auth: { ...session, user: freshUser, accountStatus: freshUser.accountStatus },
  })
}

export async function handleGoogleOAuthCallback(req, res) {
  const requestContext = getTrustedRequestContext(req)
  const providerError = typeof req.query?.error === 'string' ? req.query.error : ''
  const code = typeof req.query?.code === 'string' ? req.query.code : ''
  const stateValue = typeof req.query?.state === 'string' ? req.query.state : ''
  const cookieState = req.cookies?.[OAUTH_STATE_COOKIE]
  const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim()
  clearOAuthStateCookie(res)

  try {
    if (!matchesOAuthStateCookie(cookieState, stateValue)) {
      await writeOAuthSecurityEvent({
        eventType: 'OAUTH_STATE_MISMATCH_OR_REPLAY',
        context: requestContext,
      })
      return redirectToFrontend(res, { error: 'OAUTH_STATE_INVALID' })
    }

    const state = await findAndConsumeState(stateValue)
    if (!state) {
      await writeOAuthSecurityEvent({
        eventType: 'OAUTH_STATE_MISMATCH_OR_REPLAY',
        context: requestContext,
      })
      return redirectToFrontend(res, { error: 'OAUTH_STATE_INVALID' })
    }

    if (providerError) return redirectToFrontend(res, { error: 'GOOGLE_OAUTH_DENIED' })
    if (!code) return redirectToFrontend(res, { error: 'GOOGLE_CALLBACK_INVALID' })

    let tokenResponse
    try {
      const client = new OAuth2Client(
        googleClientId,
        process.env.GOOGLE_CLIENT_SECRET,
        state.redirectUri
      )
      const response = await client.getToken({
        code,
        codeVerifier: decryptCodeVerifier(state.codeVerifierEncrypted),
      })
      tokenResponse = response.tokens
    } catch (error) {
      await writeOAuthSecurityEvent({
        eventType: 'OAUTH_TOKEN_EXCHANGE_FAILED',
        context: persistedStateContext(state),
      })
      console.error('[oauth] Google token exchange failed:', error)
      return redirectToFrontend(res, { error: 'GOOGLE_TOKEN_EXCHANGE_FAILED' })
    }

    let claims
    try {
      if (!tokenResponse.id_token) throw new Error('Google did not return an ID token.')
      const client = new OAuth2Client(googleClientId)
      const ticket = await client.verifyIdToken({
        idToken: tokenResponse.id_token,
        audience: googleClientId,
      })
      claims = ticket.getPayload()
      if (
        !claims ||
        (claims.iss !== 'https://accounts.google.com' && claims.iss !== 'accounts.google.com') ||
        !(Array.isArray(claims.aud)
          ? claims.aud.includes(googleClientId)
          : claims.aud === googleClientId) ||
        !claims.sub ||
        typeof claims.email !== 'string' ||
        claims.email.length > 255 ||
        !/^\S+@\S+\.\S+$/.test(claims.email)
      ) {
        throw new Error('Google ID token claims are invalid.')
      }
      if (claims.email_verified !== true) {
        throw new Error('GOOGLE_EMAIL_NOT_VERIFIED')
      }
    } catch (error) {
      await writeOAuthSecurityEvent({
        eventType: error.message === 'GOOGLE_EMAIL_NOT_VERIFIED'
          ? 'OAUTH_UNVERIFIED_EMAIL_REJECTED'
          : 'OAUTH_ID_TOKEN_VALIDATION_FAILED',
        context: persistedStateContext(state),
        ...(claims?.email ? { email: normalizeEmail(claims.email) } : {}),
      })
      console.error('[oauth] Google ID token validation failed:', error)
      return redirectToFrontend(res, { error: 'GOOGLE_IDENTITY_INVALID' })
    }

    return await completeGoogleAuthentication({ res, state, claims })
  } catch (error) {
    if (error.message === 'GOOGLE_ACCOUNT_RESTRICTED') {
      return redirectToFrontend(res, { error: 'GOOGLE_ACCOUNT_RESTRICTED' })
    }
    if (
      error.message === 'GOOGLE_IDENTITY_EMAIL_MISMATCH' ||
      error.message === 'GOOGLE_ACCOUNT_ALREADY_LINKED' ||
      error.code === 'P2002'
    ) {
      return redirectToFrontend(res, { error: 'GOOGLE_ACCOUNT_CONFLICT' })
    }
    console.error('[oauth] Google callback failed:', error)
    return redirectToFrontend(res, { error: 'GOOGLE_AUTHENTICATION_FAILED' })
  }
}
