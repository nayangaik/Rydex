
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.IdentifierScalarFieldEnum = {
  id: 'id',
  name: 'name',
  email: 'email',
  password: 'password',
  image: 'image',
  role: 'role',
  isVerified: 'isVerified',
  emailVerifiedAt: 'emailVerifiedAt',
  phoneNumber: 'phoneNumber',
  phoneVerifiedAt: 'phoneVerifiedAt',
  accountStatus: 'accountStatus',
  passwordChangedAt: 'passwordChangedAt',
  suspendedAt: 'suspendedAt',
  suspensionReason: 'suspensionReason',
  blockedAt: 'blockedAt',
  blockedReason: 'blockedReason',
  deletedAt: 'deletedAt',
  mfaFailedAttempts: 'mfaFailedAttempts',
  mfaLastFailedAt: 'mfaLastFailedAt',
  mfaLockedUntil: 'mfaLockedUntil',
  lastLoginAt: 'lastLoginAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.SignupRiskEvaluationScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  emailNormalized: 'emailNormalized',
  flowIntent: 'flowIntent',
  edgeRequestId: 'edgeRequestId',
  wafBotScore: 'wafBotScore',
  wafBotSignals: 'wafBotSignals',
  wafIpReputation: 'wafIpReputation',
  wafSecurityAction: 'wafSecurityAction',
  wafChallengeType: 'wafChallengeType',
  wafChallengeStatus: 'wafChallengeStatus',
  wafRateLimitTriggered: 'wafRateLimitTriggered',
  nginxRequestId: 'nginxRequestId',
  clientIp: 'clientIp',
  peerIp: 'peerIp',
  requestMethod: 'requestMethod',
  requestUri: 'requestUri',
  connectionConcurrency: 'connectionConcurrency',
  connectionLimitStatus: 'connectionLimitStatus',
  localRateLimitOutcome: 'localRateLimitOutcome',
  gatewayRequestId: 'gatewayRequestId',
  gatewayRateLimitStatus: 'gatewayRateLimitStatus',
  gatewayPolicyStatus: 'gatewayPolicyStatus',
  upstreamService: 'upstreamService',
  deviceFingerprintHash: 'deviceFingerprintHash',
  userAgent: 'userAgent',
  coarseLocation: 'coarseLocation',
  isDisposableEmail: 'isDisposableEmail',
  isRateOrSubnetSurge: 'isRateOrSubnetSurge',
  totalRiskScore: 'totalRiskScore',
  decision: 'decision',
  riskOtpChallengeId: 'riskOtpChallengeId',
  riskOtpPassed: 'riskOtpPassed',
  createdAt: 'createdAt'
};

exports.Prisma.OtpChallengeScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  emailNormalized: 'emailNormalized',
  purpose: 'purpose',
  originatingFlow: 'originatingFlow',
  originatingFlowIntent: 'originatingFlowIntent',
  otpHash: 'otpHash',
  attempts: 'attempts',
  maxAttempts: 'maxAttempts',
  isLocked: 'isLocked',
  pendingOauthProvider: 'pendingOauthProvider',
  pendingOauthSub: 'pendingOauthSub',
  pendingOauthName: 'pendingOauthName',
  requestIp: 'requestIp',
  deviceFingerprintHash: 'deviceFingerprintHash',
  expiresAt: 'expiresAt',
  usedAt: 'usedAt',
  revokedAt: 'revokedAt',
  createdAt: 'createdAt'
};

exports.Prisma.PasswordResetTokenScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  otpChallengeId: 'otpChallengeId',
  tokenHash: 'tokenHash',
  expiresAt: 'expiresAt',
  usedAt: 'usedAt',
  revokedAt: 'revokedAt',
  createdAt: 'createdAt'
};

exports.Prisma.TrustedDeviceScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  deviceFingerprintHash: 'deviceFingerprintHash',
  browser: 'browser',
  os: 'os',
  userAgent: 'userAgent',
  lastIp: 'lastIp',
  coarseLocation: 'coarseLocation',
  isInitialSignupDevice: 'isInitialSignupDevice',
  isRevoked: 'isRevoked',
  lastSeenAt: 'lastSeenAt',
  trustedUntil: 'trustedUntil',
  createdAt: 'createdAt'
};

exports.Prisma.UserSessionScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  trustedDeviceId: 'trustedDeviceId',
  familyId: 'familyId',
  clientIp: 'clientIp',
  deviceFingerprintHash: 'deviceFingerprintHash',
  isActive: 'isActive',
  revokedAt: 'revokedAt',
  revokeReason: 'revokeReason',
  lastActiveAt: 'lastActiveAt',
  expiresAt: 'expiresAt',
  createdAt: 'createdAt'
};

exports.Prisma.RefreshTokenScalarFieldEnum = {
  id: 'id',
  sessionId: 'sessionId',
  userId: 'userId',
  familyId: 'familyId',
  tokenHash: 'tokenHash',
  parentTokenId: 'parentTokenId',
  isRevoked: 'isRevoked',
  usedAt: 'usedAt',
  revokedAt: 'revokedAt',
  expiresAt: 'expiresAt',
  createdAt: 'createdAt'
};

exports.Prisma.OauthPkceStateScalarFieldEnum = {
  id: 'id',
  stateHash: 'stateHash',
  codeVerifierEncrypted: 'codeVerifierEncrypted',
  codeChallenge: 'codeChallenge',
  codeChallengeMethod: 'codeChallengeMethod',
  flowIntent: 'flowIntent',
  wasRiskChecked: 'wasRiskChecked',
  riskEvaluationId: 'riskEvaluationId',
  redirectUri: 'redirectUri',
  clientIp: 'clientIp',
  deviceFingerprintHash: 'deviceFingerprintHash',
  userAgent: 'userAgent',
  expiresAt: 'expiresAt',
  consumedAt: 'consumedAt',
  createdAt: 'createdAt'
};

exports.Prisma.OauthIdentityScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  provider: 'provider',
  providerUserId: 'providerUserId',
  googleSub: 'googleSub',
  providerEmail: 'providerEmail',
  providerEmailVerified: 'providerEmailVerified',
  providerName: 'providerName',
  linkedVia: 'linkedVia',
  lastUsedAt: 'lastUsedAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.AuthAuditLogScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  emailAttempted: 'emailAttempted',
  eventType: 'eventType',
  flowIntent: 'flowIntent',
  nginxRequestId: 'nginxRequestId',
  clientIp: 'clientIp',
  deviceFingerprintHash: 'deviceFingerprintHash',
  userAgent: 'userAgent',
  metadata: 'metadata',
  createdAt: 'createdAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullableJsonNullValueInput = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};
exports.UserRole = exports.$Enums.UserRole = {
  RIDER: 'RIDER',
  VENDOR: 'VENDOR',
  ADMIN: 'ADMIN'
};

exports.AuthAccountStatus = exports.$Enums.AuthAccountStatus = {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
  SUSPENDED: 'SUSPENDED',
  BLOCKED: 'BLOCKED',
  DELETED: 'DELETED'
};

exports.AuthFlowIntent = exports.$Enums.AuthFlowIntent = {
  CREDENTIALS_SIGNUP: 'CREDENTIALS_SIGNUP',
  CREDENTIALS_SIGNIN: 'CREDENTIALS_SIGNIN',
  GOOGLE_OAUTH_SIGNUP: 'GOOGLE_OAUTH_SIGNUP',
  GOOGLE_OAUTH_SIGNIN: 'GOOGLE_OAUTH_SIGNIN',
  PASSWORD_RECOVERY: 'PASSWORD_RECOVERY',
  PASSWORD_CHANGE: 'PASSWORD_CHANGE',
  ACCOUNT_ACTIVATION: 'ACCOUNT_ACTIVATION',
  ACCOUNT_RECOVERY: 'ACCOUNT_RECOVERY',
  ACCOUNT_DELETION: 'ACCOUNT_DELETION',
  OTP_VERIFICATION: 'OTP_VERIFICATION',
  OTP_RESEND: 'OTP_RESEND',
  TOKEN_REFRESH: 'TOKEN_REFRESH',
  SESSION_LOGOUT: 'SESSION_LOGOUT',
  SESSION_LOGOUT_ALL: 'SESSION_LOGOUT_ALL',
  SESSION_REVOKE: 'SESSION_REVOKE'
};

exports.WafSecurityAction = exports.$Enums.WafSecurityAction = {
  ALLOW: 'ALLOW',
  BLOCK: 'BLOCK',
  CAPTCHA: 'CAPTCHA',
  CHALLENGE: 'CHALLENGE',
  COUNT: 'COUNT'
};

exports.WafChallengeType = exports.$Enums.WafChallengeType = {
  CAPTCHA: 'CAPTCHA',
  JS_CHALLENGE: 'JS_CHALLENGE'
};

exports.WafChallengeStatus = exports.$Enums.WafChallengeStatus = {
  NOT_APPLICABLE: 'NOT_APPLICABLE',
  PENDING: 'PENDING',
  PASSED: 'PASSED',
  FAILED: 'FAILED',
  EXPIRED: 'EXPIRED'
};

exports.NginxLimitStatus = exports.$Enums.NginxLimitStatus = {
  ALLOWED: 'ALLOWED',
  RATE_LIMITED: 'RATE_LIMITED',
  CONNECTION_LIMITED: 'CONNECTION_LIMITED',
  REJECTED: 'REJECTED'
};

exports.GatewayDecisionStatus = exports.$Enums.GatewayDecisionStatus = {
  ALLOWED: 'ALLOWED',
  RATE_LIMITED: 'RATE_LIMITED',
  REJECTED: 'REJECTED'
};

exports.GatewayPolicyStatus = exports.$Enums.GatewayPolicyStatus = {
  ALLOWED: 'ALLOWED',
  DENIED: 'DENIED',
  ERROR: 'ERROR'
};

exports.RiskDecision = exports.$Enums.RiskDecision = {
  ALLOW: 'ALLOW',
  CHALLENGE_OTP: 'CHALLENGE_OTP',
  REJECT: 'REJECT'
};

exports.OtpPurpose = exports.$Enums.OtpPurpose = {
  EMAIL_VERIF: 'EMAIL_VERIF',
  RISK_CHALLENGE: 'RISK_CHALLENGE',
  STEP_UP_MFA: 'STEP_UP_MFA',
  PASSWORD_RECOVERY: 'PASSWORD_RECOVERY',
  ACCOUNT_RECOVERY: 'ACCOUNT_RECOVERY',
  ACCOUNT_DELETION: 'ACCOUNT_DELETION'
};

exports.OtpOriginatingFlow = exports.$Enums.OtpOriginatingFlow = {
  NEW_SIGNUP: 'NEW_SIGNUP',
  EXISTING_SIGNIN: 'EXISTING_SIGNIN',
  ACCOUNT_ACTIVATION: 'ACCOUNT_ACTIVATION',
  ACCOUNT_RECOVERY: 'ACCOUNT_RECOVERY',
  PASSWORD_RECOVERY: 'PASSWORD_RECOVERY',
  ACCOUNT_DELETION: 'ACCOUNT_DELETION'
};

exports.OauthProvider = exports.$Enums.OauthProvider = {
  GOOGLE: 'GOOGLE'
};

exports.SessionRevokeReason = exports.$Enums.SessionRevokeReason = {
  CONCURRENCY_LIMIT_EXCEEDED: 'CONCURRENCY_LIMIT_EXCEEDED',
  USER_LOGOUT: 'USER_LOGOUT',
  TOKEN_ROTATION: 'TOKEN_ROTATION',
  REUSE_DETECTED: 'REUSE_DETECTED',
  ADMIN_OR_SECURITY_LOCK: 'ADMIN_OR_SECURITY_LOCK'
};

exports.OauthLinkMethod = exports.$Enums.OauthLinkMethod = {
  INITIAL_SIGNUP: 'INITIAL_SIGNUP',
  AUTO_VERIFIED_LINK: 'AUTO_VERIFIED_LINK',
  OTP_VERIFIED_LINK: 'OTP_VERIFIED_LINK'
};

exports.SecurityEventType = exports.$Enums.SecurityEventType = {
  SIGNUP_RISK_REJECTED: 'SIGNUP_RISK_REJECTED',
  SIGNUP_RISK_OTP_FAILED: 'SIGNUP_RISK_OTP_FAILED',
  RESTRICTED_ACCOUNT_ACCESS_ATTEMPT: 'RESTRICTED_ACCOUNT_ACCESS_ATTEMPT',
  CREDENTIALS_INVALID_PASSWORD: 'CREDENTIALS_INVALID_PASSWORD',
  OTP_MAX_ATTEMPTS_LOCKOUT: 'OTP_MAX_ATTEMPTS_LOCKOUT',
  OAUTH_STATE_MISMATCH_OR_REPLAY: 'OAUTH_STATE_MISMATCH_OR_REPLAY',
  OAUTH_TOKEN_EXCHANGE_FAILED: 'OAUTH_TOKEN_EXCHANGE_FAILED',
  OAUTH_ID_TOKEN_VALIDATION_FAILED: 'OAUTH_ID_TOKEN_VALIDATION_FAILED',
  OAUTH_UNVERIFIED_EMAIL_REJECTED: 'OAUTH_UNVERIFIED_EMAIL_REJECTED',
  STEP_UP_MFA_LOCKOUT: 'STEP_UP_MFA_LOCKOUT',
  NEW_DEVICE_SIGNIN_DETECTED: 'NEW_DEVICE_SIGNIN_DETECTED',
  SESSION_REVOKED_CONCURRENCY: 'SESSION_REVOKED_CONCURRENCY',
  REFRESH_TOKEN_REUSE_DETECTED: 'REFRESH_TOKEN_REUSE_DETECTED'
};

exports.Prisma.ModelName = {
  Identifier: 'Identifier',
  SignupRiskEvaluation: 'SignupRiskEvaluation',
  OtpChallenge: 'OtpChallenge',
  PasswordResetToken: 'PasswordResetToken',
  TrustedDevice: 'TrustedDevice',
  UserSession: 'UserSession',
  RefreshToken: 'RefreshToken',
  OauthPkceState: 'OauthPkceState',
  OauthIdentity: 'OauthIdentity',
  AuthAuditLog: 'AuthAuditLog'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
