
Object.defineProperty(exports, "__esModule", { value: true });

const {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  NotFoundError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime
} = require('./runtime/library.js')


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

Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError;
Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError
Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError
Prisma.PrismaClientInitializationError = PrismaClientInitializationError
Prisma.PrismaClientValidationError = PrismaClientValidationError
Prisma.NotFoundError = NotFoundError
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = sqltag
Prisma.empty = empty
Prisma.join = join
Prisma.raw = raw
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = Extensions.getExtensionContext
Prisma.defineExtension = Extensions.defineExtension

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




  const path = require('path')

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
 * Create the Client
 */
const config = {
  "generator": {
    "name": "client",
    "provider": {
      "fromEnvVar": null,
      "value": "prisma-client-js"
    },
    "output": {
      "value": "C:\\Users\\NAYAN GAIKWAD\\OneDrive\\Pictures\\Mern_Projects\\Rydex Demo\\backend\\auth-service\\src\\generated\\prisma",
      "fromEnvVar": null
    },
    "config": {
      "engineType": "library"
    },
    "binaryTargets": [
      {
        "fromEnvVar": null,
        "value": "windows",
        "native": true
      }
    ],
    "previewFeatures": [],
    "sourceFilePath": "C:\\Users\\NAYAN GAIKWAD\\OneDrive\\Pictures\\Mern_Projects\\Rydex Demo\\backend\\auth-service\\prisma\\schema.prisma",
    "isCustomOutput": true
  },
  "relativeEnvPaths": {
    "rootEnvPath": null,
    "schemaEnvPath": "../../../.env"
  },
  "relativePath": "../../../prisma",
  "clientVersion": "5.22.0",
  "engineVersion": "605197351a3c8bdd595af2d2a9bc3025bca48ea2",
  "datasourceNames": [
    "db"
  ],
  "activeProvider": "postgresql",
  "postinstall": false,
  "inlineDatasources": {
    "db": {
      "url": {
        "fromEnvVar": "DATABASE_URL",
        "value": null
      }
    }
  },
  "inlineSchema": "// ============================================================\n// auth-service — Prisma Schema\n// Schema:   auth  (PostgreSQL schema isolation)\n// DB:       rydex (single PostgreSQL instance, shared with all services)\n// Output:   ../src/generated/prisma  (never collides with shared node_modules)\n// Migrate:  npx prisma migrate dev   --schema prisma/schema.prisma\n//           npx prisma migrate deploy --schema prisma/schema.prisma\n//           npx prisma generate       --schema prisma/schema.prisma\n// ============================================================\n\ngenerator client {\n  provider = \"prisma-client-js\"\n  output   = \"../src/generated/prisma\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n  url      = env(\"DATABASE_URL\")\n  // Connection URL is configured in prisma.config.ts.\n}\n\n// ── ENUMS ────────────────────────────────────────────────────\n\nenum AuthAccountStatus {\n  PENDING\n  ACTIVE\n  SUSPENDED\n  BLOCKED\n  DELETED\n\n  @@map(\"account_status\")\n}\n\nenum UserRole {\n  RIDER\n  VENDOR\n  ADMIN\n\n  @@map(\"user_role\")\n}\n\nenum AuthFlowIntent {\n  CREDENTIALS_SIGNUP\n  CREDENTIALS_SIGNIN\n  GOOGLE_OAUTH_SIGNUP\n  GOOGLE_OAUTH_SIGNIN\n  PASSWORD_RECOVERY\n  PASSWORD_CHANGE\n  ACCOUNT_ACTIVATION\n  ACCOUNT_RECOVERY\n  ACCOUNT_DELETION\n  OTP_VERIFICATION\n  OTP_RESEND\n  TOKEN_REFRESH\n  SESSION_LOGOUT\n  SESSION_LOGOUT_ALL\n  SESSION_REVOKE\n\n  @@map(\"auth_flow_intent\")\n}\n\nenum RiskDecision {\n  ALLOW\n  CHALLENGE_OTP\n  REJECT\n\n  @@map(\"risk_decision\")\n}\n\nenum OtpPurpose {\n  EMAIL_VERIF\n  RISK_CHALLENGE\n  STEP_UP_MFA\n  PASSWORD_RECOVERY\n  ACCOUNT_RECOVERY\n  ACCOUNT_DELETION\n\n  @@map(\"otp_purpose\")\n}\n\nenum OtpOriginatingFlow {\n  NEW_SIGNUP\n  EXISTING_SIGNIN\n  ACCOUNT_ACTIVATION\n  ACCOUNT_RECOVERY\n  PASSWORD_RECOVERY\n  ACCOUNT_DELETION\n\n  @@map(\"otp_originating_flow\")\n}\n\nenum OauthProvider {\n  GOOGLE\n\n  @@map(\"oauth_provider\")\n}\n\nenum OauthLinkMethod {\n  INITIAL_SIGNUP\n  AUTO_VERIFIED_LINK\n  OTP_VERIFIED_LINK\n\n  @@map(\"oauth_link_method\")\n}\n\nenum SessionRevokeReason {\n  CONCURRENCY_LIMIT_EXCEEDED\n  USER_LOGOUT\n  TOKEN_ROTATION\n  REUSE_DETECTED\n  ADMIN_OR_SECURITY_LOCK\n\n  @@map(\"session_revoke_reason\")\n}\n\nenum WafSecurityAction {\n  ALLOW\n  BLOCK\n  CAPTCHA\n  CHALLENGE\n  COUNT\n\n  @@map(\"waf_security_action\")\n}\n\nenum WafChallengeType {\n  CAPTCHA\n  JS_CHALLENGE\n\n  @@map(\"waf_challenge_type\")\n}\n\nenum WafChallengeStatus {\n  NOT_APPLICABLE\n  PENDING\n  PASSED\n  FAILED\n  EXPIRED\n\n  @@map(\"waf_challenge_status\")\n}\n\nenum NginxLimitStatus {\n  ALLOWED\n  RATE_LIMITED\n  CONNECTION_LIMITED\n  REJECTED\n\n  @@map(\"nginx_limit_status\")\n}\n\nenum GatewayDecisionStatus {\n  ALLOWED\n  RATE_LIMITED\n  REJECTED\n\n  @@map(\"gateway_decision_status\")\n}\n\nenum GatewayPolicyStatus {\n  ALLOWED\n  DENIED\n  ERROR\n\n  @@map(\"gateway_policy_status\")\n}\n\nenum SecurityEventType {\n  SIGNUP_RISK_REJECTED\n  SIGNUP_RISK_OTP_FAILED\n  RESTRICTED_ACCOUNT_ACCESS_ATTEMPT\n  CREDENTIALS_INVALID_PASSWORD\n  OTP_MAX_ATTEMPTS_LOCKOUT\n  OAUTH_STATE_MISMATCH_OR_REPLAY\n  OAUTH_TOKEN_EXCHANGE_FAILED\n  OAUTH_ID_TOKEN_VALIDATION_FAILED\n  OAUTH_UNVERIFIED_EMAIL_REJECTED\n  STEP_UP_MFA_LOCKOUT\n  NEW_DEVICE_SIGNIN_DETECTED\n  SESSION_REVOKED_CONCURRENCY\n  REFRESH_TOKEN_REUSE_DETECTED\n\n  @@map(\"security_event_type\")\n}\n\n// ── MODELS ───────────────────────────────────────────────────\n\nmodel Identifier {\n  id                String            @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  name              String            @db.VarChar(120)\n  email             String            @unique(map: \"idx_users_email_unique\") @db.VarChar(255)\n  password          String?           @map(\"password_hash\") @db.VarChar(255)\n  image             String?\n  role              UserRole          @default(RIDER)\n  isVerified        Boolean           @default(false) @map(\"is_verified\")\n  emailVerifiedAt   DateTime?         @map(\"email_verified_at\") @db.Timestamptz(6)\n  phoneNumber       String?           @map(\"phone_number\") @db.VarChar(32)\n  phoneVerifiedAt   DateTime?         @map(\"phone_verified_at\") @db.Timestamptz(6)\n  accountStatus     AuthAccountStatus @default(PENDING) @map(\"account_status\")\n  passwordChangedAt DateTime?         @map(\"password_changed_at\") @db.Timestamptz(6)\n  suspendedAt       DateTime?         @map(\"suspended_at\") @db.Timestamptz(6)\n  suspensionReason  String?           @map(\"suspension_reason\")\n  blockedAt         DateTime?         @map(\"blocked_at\") @db.Timestamptz(6)\n  blockedReason     String?           @map(\"blocked_reason\")\n  deletedAt         DateTime?         @map(\"deleted_at\") @db.Timestamptz(6)\n  mfaFailedAttempts Int               @default(0) @map(\"mfa_failed_attempts\")\n  mfaLastFailedAt   DateTime?         @map(\"mfa_last_failed_at\") @db.Timestamptz(6)\n  mfaLockedUntil    DateTime?         @map(\"mfa_locked_until\") @db.Timestamptz(6)\n  lastLoginAt       DateTime?         @map(\"last_login_at\") @db.Timestamptz(6)\n  createdAt         DateTime          @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n  updatedAt         DateTime          @updatedAt @map(\"updated_at\") @db.Timestamptz(6)\n\n  signupRiskEvaluations SignupRiskEvaluation[]\n  otpChallenges         OtpChallenge[]\n  trustedDevices        TrustedDevice[]\n  sessions              UserSession[]\n  refreshTokens         RefreshToken[]\n  oauthIdentities       OauthIdentity[]\n  authAuditLogs         AuthAuditLog[]\n  passwordResetTokens   PasswordResetToken[]\n\n  @@index([accountStatus, isVerified], map: \"idx_users_status_verified\")\n  @@index([deletedAt], map: \"idx_users_deleted_at\")\n  @@index([accountStatus, mfaLockedUntil], map: \"idx_users_mfa_lockout\")\n  @@map(\"identifier\")\n}\n\nmodel SignupRiskEvaluation {\n  id                     String                @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  userId                 String?               @map(\"user_id\") @db.Uuid\n  emailNormalized        String?               @map(\"email_normalized\") @db.VarChar(255)\n  flowIntent             AuthFlowIntent        @map(\"flow_intent\")\n  edgeRequestId          String                @map(\"edge_request_id\") @db.VarChar(128)\n  wafBotScore            Int?                  @map(\"waf_bot_score\")\n  wafBotSignals          String[]              @default([]) @map(\"waf_bot_signals\")\n  wafIpReputation        String?               @map(\"waf_ip_reputation\") @db.VarChar(64)\n  wafSecurityAction      WafSecurityAction     @map(\"waf_security_action\")\n  wafChallengeType       WafChallengeType?     @map(\"waf_challenge_type\")\n  wafChallengeStatus     WafChallengeStatus    @default(NOT_APPLICABLE) @map(\"waf_challenge_status\")\n  wafRateLimitTriggered  Boolean               @default(false) @map(\"waf_rate_limit_triggered\")\n  nginxRequestId         String                @map(\"nginx_request_id\") @db.VarChar(128)\n  clientIp               String                @map(\"client_ip\") @db.Inet\n  peerIp                 String                @map(\"peer_ip\") @db.Inet\n  requestMethod          String                @map(\"request_method\") @db.VarChar(10)\n  requestUri             String                @map(\"request_uri\") @db.VarChar(512)\n  connectionConcurrency  Int?                  @map(\"connection_concurrency\")\n  connectionLimitStatus  NginxLimitStatus      @map(\"connection_limit_status\")\n  localRateLimitOutcome  NginxLimitStatus      @map(\"local_rate_limit_outcome\")\n  gatewayRequestId       String                @map(\"gateway_request_id\") @db.VarChar(128)\n  gatewayRateLimitStatus GatewayDecisionStatus @map(\"gateway_rate_limit_status\")\n  gatewayPolicyStatus    GatewayPolicyStatus   @map(\"gateway_policy_status\")\n  upstreamService        String                @default(\"AUTH_SERVICE\") @map(\"upstream_service\") @db.VarChar(100)\n  deviceFingerprintHash  String                @map(\"device_fingerprint_hash\") @db.Char(64)\n  userAgent              String                @map(\"user_agent\")\n  coarseLocation         String?               @map(\"coarse_location\") @db.VarChar(120)\n  isDisposableEmail      Boolean               @default(false) @map(\"is_disposable_email\")\n  isRateOrSubnetSurge    Boolean               @default(false) @map(\"is_rate_or_subnet_surge\")\n  totalRiskScore         Int                   @map(\"total_risk_score\")\n  decision               RiskDecision\n  riskOtpChallengeId     String?               @map(\"risk_otp_challenge_id\") @db.Uuid\n  riskOtpPassed          Boolean?              @map(\"risk_otp_passed\")\n  createdAt              DateTime              @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n\n  user             Identifier?      @relation(fields: [userId], references: [id], onDelete: SetNull)\n  riskOtpChallenge OtpChallenge?    @relation(\"RiskOtpChallenge\", fields: [riskOtpChallengeId], references: [id], onDelete: SetNull)\n  oauthPkceStates  OauthPkceState[]\n\n  @@index([emailNormalized], map: \"idx_risk_eval_email\")\n  @@index([clientIp], map: \"idx_risk_eval_ip\")\n  @@index([deviceFingerprintHash], map: \"idx_risk_eval_device_fp\")\n  @@index([createdAt], map: \"idx_risk_eval_created_at\")\n  @@index([edgeRequestId], map: \"idx_risk_eval_edge_request\")\n  @@index([nginxRequestId], map: \"idx_risk_eval_nginx_request\")\n  @@index([gatewayRequestId], map: \"idx_risk_eval_gateway_request\")\n  @@index([flowIntent], map: \"idx_risk_eval_flow_intent\")\n  @@index([decision], map: \"idx_risk_eval_decision\")\n  @@map(\"signup_risk_evaluations\")\n}\n\nmodel OtpChallenge {\n  id                    String             @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  userId                String?            @map(\"user_id\") @db.Uuid\n  emailNormalized       String             @map(\"email_normalized\") @db.VarChar(255)\n  purpose               OtpPurpose\n  originatingFlow       OtpOriginatingFlow @map(\"originating_flow\")\n  originatingFlowIntent AuthFlowIntent     @map(\"originating_flow_intent\")\n  otpHash               String             @map(\"otp_hash\") @db.Char(64)\n  attempts              Int                @default(0)\n  maxAttempts           Int                @default(5) @map(\"max_attempts\")\n  isLocked              Boolean            @default(false) @map(\"is_locked\")\n  pendingOauthProvider  OauthProvider?     @map(\"pending_oauth_provider\")\n  pendingOauthSub       String?            @map(\"pending_oauth_sub\") @db.VarChar(255)\n  pendingOauthName      String?            @map(\"pending_oauth_name\") @db.VarChar(120)\n  requestIp             String             @map(\"request_ip\") @db.Inet\n  deviceFingerprintHash String             @map(\"device_fingerprint_hash\") @db.Char(64)\n  expiresAt             DateTime           @map(\"expires_at\") @db.Timestamptz(6)\n  usedAt                DateTime?          @map(\"used_at\") @db.Timestamptz(6)\n  revokedAt             DateTime?          @map(\"revoked_at\") @db.Timestamptz(6)\n  createdAt             DateTime           @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n\n  user               Identifier?            @relation(fields: [userId], references: [id], onDelete: SetNull)\n  riskEvaluations    SignupRiskEvaluation[] @relation(\"RiskOtpChallenge\")\n  passwordResetToken PasswordResetToken?\n\n  @@index([userId, purpose, usedAt], map: \"idx_otp_user_purpose_used\")\n  @@index([emailNormalized, purpose, expiresAt], map: \"idx_otp_email_purpose_expiry\")\n  @@index([expiresAt], map: \"idx_otp_expiry\")\n  @@index([deviceFingerprintHash, createdAt], map: \"idx_otp_device_created\")\n  @@map(\"otp_challenges\")\n}\n\nmodel PasswordResetToken {\n  id             String    @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  userId         String    @map(\"user_id\") @db.Uuid\n  otpChallengeId String    @unique(map: \"uq_password_reset_otp\") @map(\"otp_challenge_id\") @db.Uuid\n  tokenHash      String    @unique(map: \"uq_password_reset_token_hash\") @map(\"token_hash\") @db.VarChar(64)\n  expiresAt      DateTime  @map(\"expires_at\") @db.Timestamptz(6)\n  usedAt         DateTime? @map(\"used_at\") @db.Timestamptz(6)\n  revokedAt      DateTime? @map(\"revoked_at\") @db.Timestamptz(6)\n  createdAt      DateTime  @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n\n  user         Identifier   @relation(fields: [userId], references: [id], onDelete: Cascade)\n  otpChallenge OtpChallenge @relation(fields: [otpChallengeId], references: [id], onDelete: Cascade)\n\n  @@index([expiresAt], map: \"idx_password_reset_expires_at\")\n  @@index([userId, createdAt(sort: Desc)], map: \"idx_password_reset_user_created\")\n  @@map(\"password_reset_tokens\")\n}\n\nmodel TrustedDevice {\n  id                    String   @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  userId                String   @map(\"user_id\") @db.Uuid\n  deviceFingerprintHash String   @map(\"device_fingerprint_hash\") @db.Char(64)\n  browser               String?  @db.VarChar(80)\n  os                    String?  @db.VarChar(80)\n  userAgent             String   @map(\"user_agent\")\n  lastIp                String   @map(\"last_ip\") @db.Inet\n  coarseLocation        String?  @map(\"coarse_location\") @db.VarChar(120)\n  isInitialSignupDevice Boolean  @default(false) @map(\"is_initial_signup_device\")\n  isRevoked             Boolean  @default(false) @map(\"is_revoked\")\n  lastSeenAt            DateTime @default(now()) @map(\"last_seen_at\") @db.Timestamptz(6)\n  trustedUntil          DateTime @map(\"trusted_until\") @db.Timestamptz(6)\n  createdAt             DateTime @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n\n  user     Identifier    @relation(fields: [userId], references: [id], onDelete: Cascade)\n  sessions UserSession[]\n\n  @@unique([userId, deviceFingerprintHash], map: \"idx_trusted_devices_user_fp_unique\")\n  @@index([userId, isRevoked, trustedUntil], map: \"idx_trusted_devices_active_lookup\")\n  @@map(\"trusted_devices\")\n}\n\nmodel UserSession {\n  id                    String               @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  userId                String               @map(\"user_id\") @db.Uuid\n  trustedDeviceId       String?              @map(\"trusted_device_id\") @db.Uuid\n  familyId              String               @unique @default(dbgenerated(\"gen_random_uuid()\")) @map(\"family_id\") @db.Uuid\n  clientIp              String               @map(\"client_ip\") @db.Inet\n  deviceFingerprintHash String               @map(\"device_fingerprint_hash\") @db.Char(64)\n  isActive              Boolean              @default(true) @map(\"is_active\")\n  revokedAt             DateTime?            @map(\"revoked_at\") @db.Timestamptz(6)\n  revokeReason          SessionRevokeReason? @map(\"revoke_reason\")\n  lastActiveAt          DateTime             @default(now()) @map(\"last_active_at\") @db.Timestamptz(6)\n  expiresAt             DateTime             @map(\"expires_at\") @db.Timestamptz(6)\n  createdAt             DateTime             @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n\n  user          Identifier     @relation(fields: [userId], references: [id], onDelete: Cascade)\n  trustedDevice TrustedDevice? @relation(fields: [trustedDeviceId], references: [id], onDelete: SetNull)\n  refreshTokens RefreshToken[]\n\n  @@index([userId, isActive, createdAt], map: \"idx_sessions_user_active_fifo\")\n  @@index([familyId], map: \"idx_sessions_family_id\")\n  @@map(\"user_sessions\")\n}\n\nmodel RefreshToken {\n  id            String    @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  sessionId     String    @map(\"session_id\") @db.Uuid\n  userId        String    @map(\"user_id\") @db.Uuid\n  familyId      String    @map(\"family_id\") @db.Uuid\n  tokenHash     String    @unique @map(\"token_hash\") @db.Char(64)\n  parentTokenId String?   @map(\"parent_token_id\") @db.Uuid\n  isRevoked     Boolean   @default(false) @map(\"is_revoked\")\n  usedAt        DateTime? @map(\"used_at\") @db.Timestamptz(6)\n  revokedAt     DateTime? @map(\"revoked_at\") @db.Timestamptz(6)\n  expiresAt     DateTime  @map(\"expires_at\") @db.Timestamptz(6)\n  createdAt     DateTime  @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n\n  session  UserSession    @relation(fields: [sessionId], references: [id], onDelete: Cascade)\n  user     Identifier     @relation(fields: [userId], references: [id], onDelete: Cascade)\n  parent   RefreshToken?  @relation(\"RefreshTokenRotation\", fields: [parentTokenId], references: [id], onDelete: SetNull)\n  children RefreshToken[] @relation(\"RefreshTokenRotation\")\n\n  @@index([tokenHash], map: \"idx_refresh_tokens_hash\")\n  @@index([familyId], map: \"idx_refresh_tokens_family\")\n  @@index([sessionId, isRevoked], map: \"idx_refresh_tokens_session_active\")\n  @@map(\"refresh_tokens\")\n}\n\nmodel OauthPkceState {\n  id                    String         @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  stateHash             String         @unique @map(\"state_hash\") @db.Char(64)\n  codeVerifierEncrypted String         @map(\"code_verifier_encrypted\")\n  codeChallenge         String         @map(\"code_challenge\") @db.VarChar(128)\n  codeChallengeMethod   String         @default(\"S256\") @map(\"code_challenge_method\") @db.VarChar(10)\n  flowIntent            AuthFlowIntent @map(\"flow_intent\")\n  wasRiskChecked        Boolean        @default(false) @map(\"was_risk_checked\")\n  riskEvaluationId      String?        @map(\"risk_evaluation_id\") @db.Uuid\n  redirectUri           String         @map(\"redirect_uri\")\n  clientIp              String         @map(\"client_ip\") @db.Inet\n  deviceFingerprintHash String         @map(\"device_fingerprint_hash\") @db.Char(64)\n  userAgent             String         @map(\"user_agent\")\n  expiresAt             DateTime       @map(\"expires_at\") @db.Timestamptz(6)\n  consumedAt            DateTime?      @map(\"consumed_at\") @db.Timestamptz(6)\n  createdAt             DateTime       @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n\n  riskEvaluation SignupRiskEvaluation? @relation(fields: [riskEvaluationId], references: [id], onDelete: SetNull)\n\n  @@index([stateHash], map: \"idx_oauth_pkce_state_hash\")\n  @@index([expiresAt], map: \"idx_oauth_pkce_expires_at\")\n  @@map(\"oauth_pkce_states\")\n}\n\nmodel OauthIdentity {\n  id                    String          @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  userId                String          @map(\"user_id\") @db.Uuid\n  provider              OauthProvider   @default(GOOGLE)\n  providerUserId        String          @map(\"provider_user_id\") @db.VarChar(255)\n  googleSub             String?         @map(\"google_sub\") @db.VarChar(255)\n  providerEmail         String          @map(\"provider_email\") @db.VarChar(255)\n  providerEmailVerified Boolean         @default(true) @map(\"provider_email_verified\")\n  providerName          String?         @map(\"provider_name\") @db.VarChar(120)\n  linkedVia             OauthLinkMethod @map(\"linked_via\")\n  lastUsedAt            DateTime        @default(now()) @map(\"last_used_at\") @db.Timestamptz(6)\n  createdAt             DateTime        @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n  updatedAt             DateTime        @default(now()) @map(\"updated_at\") @db.Timestamptz(6)\n\n  user Identifier @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@unique([provider, providerUserId], map: \"idx_oauth_provider_sub_unique\")\n  @@unique([userId, provider], map: \"idx_oauth_user_provider_unique\")\n  @@index([providerEmail], map: \"idx_oauth_provider_email\")\n  @@map(\"oauth_identities\")\n}\n\nmodel AuthAuditLog {\n  id                    String            @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  userId                String?           @map(\"user_id\") @db.Uuid\n  emailAttempted        String?           @map(\"email_attempted\") @db.VarChar(255)\n  eventType             SecurityEventType @map(\"event_type\")\n  flowIntent            AuthFlowIntent?   @map(\"flow_intent\")\n  nginxRequestId        String?           @map(\"nginx_request_id\") @db.VarChar(128)\n  clientIp              String            @map(\"client_ip\") @db.Inet\n  deviceFingerprintHash String?           @map(\"device_fingerprint_hash\") @db.Char(64)\n  userAgent             String?           @map(\"user_agent\")\n  metadata              Json?             @db.JsonB\n  createdAt             DateTime          @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n\n  user Identifier? @relation(fields: [userId], references: [id], onDelete: SetNull)\n\n  @@index([userId, createdAt], map: \"idx_audit_user_time\")\n  @@index([eventType, createdAt], map: \"idx_audit_event_time\")\n  @@index([clientIp], map: \"idx_audit_client_ip\")\n  @@map(\"auth_audit_logs\")\n}\n",
  "inlineSchemaHash": "7ab9f593d18ca982c481e21c324ceae74d3e01e92038e80b73079e0b3328f9f1",
  "copyEngine": true
}

const fs = require('fs')

config.dirname = __dirname
if (!fs.existsSync(path.join(__dirname, 'schema.prisma'))) {
  const alternativePaths = [
    "src/generated/prisma",
    "generated/prisma",
  ]
  
  const alternativePath = alternativePaths.find((altPath) => {
    return fs.existsSync(path.join(process.cwd(), altPath, 'schema.prisma'))
  }) ?? alternativePaths[0]

  config.dirname = path.join(process.cwd(), alternativePath)
  config.isBundled = true
}

config.runtimeDataModel = JSON.parse("{\"models\":{\"Identifier\":{\"dbName\":\"identifier\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"name\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"email\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"password\",\"dbName\":\"password_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"image\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"role\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"UserRole\",\"default\":\"RIDER\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isVerified\",\"dbName\":\"is_verified\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"emailVerifiedAt\",\"dbName\":\"email_verified_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"phoneNumber\",\"dbName\":\"phone_number\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"phoneVerifiedAt\",\"dbName\":\"phone_verified_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"accountStatus\",\"dbName\":\"account_status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"AuthAccountStatus\",\"default\":\"PENDING\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"passwordChangedAt\",\"dbName\":\"password_changed_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"suspendedAt\",\"dbName\":\"suspended_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"suspensionReason\",\"dbName\":\"suspension_reason\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"blockedAt\",\"dbName\":\"blocked_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"blockedReason\",\"dbName\":\"blocked_reason\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"deletedAt\",\"dbName\":\"deleted_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"mfaFailedAttempts\",\"dbName\":\"mfa_failed_attempts\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"mfaLastFailedAt\",\"dbName\":\"mfa_last_failed_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"mfaLockedUntil\",\"dbName\":\"mfa_locked_until\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"lastLoginAt\",\"dbName\":\"last_login_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedAt\",\"dbName\":\"updated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"signupRiskEvaluations\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"SignupRiskEvaluation\",\"relationName\":\"IdentifierToSignupRiskEvaluation\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"otpChallenges\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"OtpChallenge\",\"relationName\":\"IdentifierToOtpChallenge\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"trustedDevices\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"TrustedDevice\",\"relationName\":\"IdentifierToTrustedDevice\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sessions\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"UserSession\",\"relationName\":\"IdentifierToUserSession\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"refreshTokens\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"RefreshToken\",\"relationName\":\"IdentifierToRefreshToken\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"oauthIdentities\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"OauthIdentity\",\"relationName\":\"IdentifierToOauthIdentity\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"authAuditLogs\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"AuthAuditLog\",\"relationName\":\"AuthAuditLogToIdentifier\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"passwordResetTokens\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PasswordResetToken\",\"relationName\":\"IdentifierToPasswordResetToken\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"SignupRiskEvaluation\":{\"dbName\":\"signup_risk_evaluations\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userId\",\"dbName\":\"user_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"emailNormalized\",\"dbName\":\"email_normalized\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"flowIntent\",\"dbName\":\"flow_intent\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"AuthFlowIntent\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"edgeRequestId\",\"dbName\":\"edge_request_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wafBotScore\",\"dbName\":\"waf_bot_score\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Int\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wafBotSignals\",\"dbName\":\"waf_bot_signals\",\"kind\":\"scalar\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wafIpReputation\",\"dbName\":\"waf_ip_reputation\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wafSecurityAction\",\"dbName\":\"waf_security_action\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"WafSecurityAction\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wafChallengeType\",\"dbName\":\"waf_challenge_type\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"WafChallengeType\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wafChallengeStatus\",\"dbName\":\"waf_challenge_status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"WafChallengeStatus\",\"default\":\"NOT_APPLICABLE\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wafRateLimitTriggered\",\"dbName\":\"waf_rate_limit_triggered\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nginxRequestId\",\"dbName\":\"nginx_request_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clientIp\",\"dbName\":\"client_ip\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"peerIp\",\"dbName\":\"peer_ip\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"requestMethod\",\"dbName\":\"request_method\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"requestUri\",\"dbName\":\"request_uri\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"connectionConcurrency\",\"dbName\":\"connection_concurrency\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Int\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"connectionLimitStatus\",\"dbName\":\"connection_limit_status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"NginxLimitStatus\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"localRateLimitOutcome\",\"dbName\":\"local_rate_limit_outcome\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"NginxLimitStatus\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"gatewayRequestId\",\"dbName\":\"gateway_request_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"gatewayRateLimitStatus\",\"dbName\":\"gateway_rate_limit_status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"GatewayDecisionStatus\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"gatewayPolicyStatus\",\"dbName\":\"gateway_policy_status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"GatewayPolicyStatus\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"upstreamService\",\"dbName\":\"upstream_service\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":\"AUTH_SERVICE\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"deviceFingerprintHash\",\"dbName\":\"device_fingerprint_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userAgent\",\"dbName\":\"user_agent\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"coarseLocation\",\"dbName\":\"coarse_location\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isDisposableEmail\",\"dbName\":\"is_disposable_email\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isRateOrSubnetSurge\",\"dbName\":\"is_rate_or_subnet_surge\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"totalRiskScore\",\"dbName\":\"total_risk_score\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Int\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"decision\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"RiskDecision\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"riskOtpChallengeId\",\"dbName\":\"risk_otp_challenge_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"riskOtpPassed\",\"dbName\":\"risk_otp_passed\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Boolean\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"user\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Identifier\",\"relationName\":\"IdentifierToSignupRiskEvaluation\",\"relationFromFields\":[\"userId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"SetNull\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"riskOtpChallenge\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"OtpChallenge\",\"relationName\":\"RiskOtpChallenge\",\"relationFromFields\":[\"riskOtpChallengeId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"SetNull\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"oauthPkceStates\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"OauthPkceState\",\"relationName\":\"OauthPkceStateToSignupRiskEvaluation\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"OtpChallenge\":{\"dbName\":\"otp_challenges\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userId\",\"dbName\":\"user_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"emailNormalized\",\"dbName\":\"email_normalized\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"purpose\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"OtpPurpose\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"originatingFlow\",\"dbName\":\"originating_flow\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"OtpOriginatingFlow\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"originatingFlowIntent\",\"dbName\":\"originating_flow_intent\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"AuthFlowIntent\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"otpHash\",\"dbName\":\"otp_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"attempts\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"maxAttempts\",\"dbName\":\"max_attempts\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":5,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isLocked\",\"dbName\":\"is_locked\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pendingOauthProvider\",\"dbName\":\"pending_oauth_provider\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"OauthProvider\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pendingOauthSub\",\"dbName\":\"pending_oauth_sub\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pendingOauthName\",\"dbName\":\"pending_oauth_name\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"requestIp\",\"dbName\":\"request_ip\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"deviceFingerprintHash\",\"dbName\":\"device_fingerprint_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"expiresAt\",\"dbName\":\"expires_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"usedAt\",\"dbName\":\"used_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"revokedAt\",\"dbName\":\"revoked_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"user\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Identifier\",\"relationName\":\"IdentifierToOtpChallenge\",\"relationFromFields\":[\"userId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"SetNull\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"riskEvaluations\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"SignupRiskEvaluation\",\"relationName\":\"RiskOtpChallenge\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"passwordResetToken\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PasswordResetToken\",\"relationName\":\"OtpChallengeToPasswordResetToken\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"PasswordResetToken\":{\"dbName\":\"password_reset_tokens\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userId\",\"dbName\":\"user_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"otpChallengeId\",\"dbName\":\"otp_challenge_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tokenHash\",\"dbName\":\"token_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"expiresAt\",\"dbName\":\"expires_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"usedAt\",\"dbName\":\"used_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"revokedAt\",\"dbName\":\"revoked_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"user\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Identifier\",\"relationName\":\"IdentifierToPasswordResetToken\",\"relationFromFields\":[\"userId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"otpChallenge\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"OtpChallenge\",\"relationName\":\"OtpChallengeToPasswordResetToken\",\"relationFromFields\":[\"otpChallengeId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"TrustedDevice\":{\"dbName\":\"trusted_devices\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userId\",\"dbName\":\"user_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"deviceFingerprintHash\",\"dbName\":\"device_fingerprint_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"browser\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"os\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userAgent\",\"dbName\":\"user_agent\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"lastIp\",\"dbName\":\"last_ip\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"coarseLocation\",\"dbName\":\"coarse_location\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isInitialSignupDevice\",\"dbName\":\"is_initial_signup_device\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isRevoked\",\"dbName\":\"is_revoked\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"lastSeenAt\",\"dbName\":\"last_seen_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"trustedUntil\",\"dbName\":\"trusted_until\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"user\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Identifier\",\"relationName\":\"IdentifierToTrustedDevice\",\"relationFromFields\":[\"userId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sessions\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"UserSession\",\"relationName\":\"TrustedDeviceToUserSession\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"userId\",\"deviceFingerprintHash\"]],\"uniqueIndexes\":[{\"name\":null,\"fields\":[\"userId\",\"deviceFingerprintHash\"]}],\"isGenerated\":false},\"UserSession\":{\"dbName\":\"user_sessions\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userId\",\"dbName\":\"user_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"trustedDeviceId\",\"dbName\":\"trusted_device_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"familyId\",\"dbName\":\"family_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clientIp\",\"dbName\":\"client_ip\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"deviceFingerprintHash\",\"dbName\":\"device_fingerprint_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isActive\",\"dbName\":\"is_active\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":true,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"revokedAt\",\"dbName\":\"revoked_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"revokeReason\",\"dbName\":\"revoke_reason\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"SessionRevokeReason\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"lastActiveAt\",\"dbName\":\"last_active_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"expiresAt\",\"dbName\":\"expires_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"user\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Identifier\",\"relationName\":\"IdentifierToUserSession\",\"relationFromFields\":[\"userId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"trustedDevice\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"TrustedDevice\",\"relationName\":\"TrustedDeviceToUserSession\",\"relationFromFields\":[\"trustedDeviceId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"SetNull\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"refreshTokens\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"RefreshToken\",\"relationName\":\"RefreshTokenToUserSession\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"RefreshToken\":{\"dbName\":\"refresh_tokens\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sessionId\",\"dbName\":\"session_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userId\",\"dbName\":\"user_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"familyId\",\"dbName\":\"family_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tokenHash\",\"dbName\":\"token_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"parentTokenId\",\"dbName\":\"parent_token_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isRevoked\",\"dbName\":\"is_revoked\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"usedAt\",\"dbName\":\"used_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"revokedAt\",\"dbName\":\"revoked_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"expiresAt\",\"dbName\":\"expires_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"session\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"UserSession\",\"relationName\":\"RefreshTokenToUserSession\",\"relationFromFields\":[\"sessionId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"user\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Identifier\",\"relationName\":\"IdentifierToRefreshToken\",\"relationFromFields\":[\"userId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"parent\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"RefreshToken\",\"relationName\":\"RefreshTokenRotation\",\"relationFromFields\":[\"parentTokenId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"SetNull\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"children\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"RefreshToken\",\"relationName\":\"RefreshTokenRotation\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"OauthPkceState\":{\"dbName\":\"oauth_pkce_states\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"stateHash\",\"dbName\":\"state_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"codeVerifierEncrypted\",\"dbName\":\"code_verifier_encrypted\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"codeChallenge\",\"dbName\":\"code_challenge\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"codeChallengeMethod\",\"dbName\":\"code_challenge_method\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":\"S256\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"flowIntent\",\"dbName\":\"flow_intent\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"AuthFlowIntent\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wasRiskChecked\",\"dbName\":\"was_risk_checked\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"riskEvaluationId\",\"dbName\":\"risk_evaluation_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"redirectUri\",\"dbName\":\"redirect_uri\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clientIp\",\"dbName\":\"client_ip\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"deviceFingerprintHash\",\"dbName\":\"device_fingerprint_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userAgent\",\"dbName\":\"user_agent\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"expiresAt\",\"dbName\":\"expires_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"consumedAt\",\"dbName\":\"consumed_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"riskEvaluation\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"SignupRiskEvaluation\",\"relationName\":\"OauthPkceStateToSignupRiskEvaluation\",\"relationFromFields\":[\"riskEvaluationId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"SetNull\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"OauthIdentity\":{\"dbName\":\"oauth_identities\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userId\",\"dbName\":\"user_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"provider\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"OauthProvider\",\"default\":\"GOOGLE\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"providerUserId\",\"dbName\":\"provider_user_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"googleSub\",\"dbName\":\"google_sub\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"providerEmail\",\"dbName\":\"provider_email\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"providerEmailVerified\",\"dbName\":\"provider_email_verified\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":true,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"providerName\",\"dbName\":\"provider_name\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"linkedVia\",\"dbName\":\"linked_via\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"OauthLinkMethod\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"lastUsedAt\",\"dbName\":\"last_used_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedAt\",\"dbName\":\"updated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"user\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Identifier\",\"relationName\":\"IdentifierToOauthIdentity\",\"relationFromFields\":[\"userId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"provider\",\"providerUserId\"],[\"userId\",\"provider\"]],\"uniqueIndexes\":[{\"name\":null,\"fields\":[\"provider\",\"providerUserId\"]},{\"name\":null,\"fields\":[\"userId\",\"provider\"]}],\"isGenerated\":false},\"AuthAuditLog\":{\"dbName\":\"auth_audit_logs\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userId\",\"dbName\":\"user_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"emailAttempted\",\"dbName\":\"email_attempted\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"eventType\",\"dbName\":\"event_type\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"SecurityEventType\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"flowIntent\",\"dbName\":\"flow_intent\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"AuthFlowIntent\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nginxRequestId\",\"dbName\":\"nginx_request_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clientIp\",\"dbName\":\"client_ip\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"deviceFingerprintHash\",\"dbName\":\"device_fingerprint_hash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"userAgent\",\"dbName\":\"user_agent\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"metadata\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Json\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"user\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Identifier\",\"relationName\":\"AuthAuditLogToIdentifier\",\"relationFromFields\":[\"userId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"SetNull\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false}},\"enums\":{\"AuthAccountStatus\":{\"values\":[{\"name\":\"PENDING\",\"dbName\":null},{\"name\":\"ACTIVE\",\"dbName\":null},{\"name\":\"SUSPENDED\",\"dbName\":null},{\"name\":\"BLOCKED\",\"dbName\":null},{\"name\":\"DELETED\",\"dbName\":null}],\"dbName\":\"account_status\"},\"UserRole\":{\"values\":[{\"name\":\"RIDER\",\"dbName\":null},{\"name\":\"VENDOR\",\"dbName\":null},{\"name\":\"ADMIN\",\"dbName\":null}],\"dbName\":\"user_role\"},\"AuthFlowIntent\":{\"values\":[{\"name\":\"CREDENTIALS_SIGNUP\",\"dbName\":null},{\"name\":\"CREDENTIALS_SIGNIN\",\"dbName\":null},{\"name\":\"GOOGLE_OAUTH_SIGNUP\",\"dbName\":null},{\"name\":\"GOOGLE_OAUTH_SIGNIN\",\"dbName\":null},{\"name\":\"PASSWORD_RECOVERY\",\"dbName\":null},{\"name\":\"PASSWORD_CHANGE\",\"dbName\":null},{\"name\":\"ACCOUNT_ACTIVATION\",\"dbName\":null},{\"name\":\"ACCOUNT_RECOVERY\",\"dbName\":null},{\"name\":\"ACCOUNT_DELETION\",\"dbName\":null},{\"name\":\"OTP_VERIFICATION\",\"dbName\":null},{\"name\":\"OTP_RESEND\",\"dbName\":null},{\"name\":\"TOKEN_REFRESH\",\"dbName\":null},{\"name\":\"SESSION_LOGOUT\",\"dbName\":null},{\"name\":\"SESSION_LOGOUT_ALL\",\"dbName\":null},{\"name\":\"SESSION_REVOKE\",\"dbName\":null}],\"dbName\":\"auth_flow_intent\"},\"RiskDecision\":{\"values\":[{\"name\":\"ALLOW\",\"dbName\":null},{\"name\":\"CHALLENGE_OTP\",\"dbName\":null},{\"name\":\"REJECT\",\"dbName\":null}],\"dbName\":\"risk_decision\"},\"OtpPurpose\":{\"values\":[{\"name\":\"EMAIL_VERIF\",\"dbName\":null},{\"name\":\"RISK_CHALLENGE\",\"dbName\":null},{\"name\":\"STEP_UP_MFA\",\"dbName\":null},{\"name\":\"PASSWORD_RECOVERY\",\"dbName\":null},{\"name\":\"ACCOUNT_RECOVERY\",\"dbName\":null},{\"name\":\"ACCOUNT_DELETION\",\"dbName\":null}],\"dbName\":\"otp_purpose\"},\"OtpOriginatingFlow\":{\"values\":[{\"name\":\"NEW_SIGNUP\",\"dbName\":null},{\"name\":\"EXISTING_SIGNIN\",\"dbName\":null},{\"name\":\"ACCOUNT_ACTIVATION\",\"dbName\":null},{\"name\":\"ACCOUNT_RECOVERY\",\"dbName\":null},{\"name\":\"PASSWORD_RECOVERY\",\"dbName\":null},{\"name\":\"ACCOUNT_DELETION\",\"dbName\":null}],\"dbName\":\"otp_originating_flow\"},\"OauthProvider\":{\"values\":[{\"name\":\"GOOGLE\",\"dbName\":null}],\"dbName\":\"oauth_provider\"},\"OauthLinkMethod\":{\"values\":[{\"name\":\"INITIAL_SIGNUP\",\"dbName\":null},{\"name\":\"AUTO_VERIFIED_LINK\",\"dbName\":null},{\"name\":\"OTP_VERIFIED_LINK\",\"dbName\":null}],\"dbName\":\"oauth_link_method\"},\"SessionRevokeReason\":{\"values\":[{\"name\":\"CONCURRENCY_LIMIT_EXCEEDED\",\"dbName\":null},{\"name\":\"USER_LOGOUT\",\"dbName\":null},{\"name\":\"TOKEN_ROTATION\",\"dbName\":null},{\"name\":\"REUSE_DETECTED\",\"dbName\":null},{\"name\":\"ADMIN_OR_SECURITY_LOCK\",\"dbName\":null}],\"dbName\":\"session_revoke_reason\"},\"WafSecurityAction\":{\"values\":[{\"name\":\"ALLOW\",\"dbName\":null},{\"name\":\"BLOCK\",\"dbName\":null},{\"name\":\"CAPTCHA\",\"dbName\":null},{\"name\":\"CHALLENGE\",\"dbName\":null},{\"name\":\"COUNT\",\"dbName\":null}],\"dbName\":\"waf_security_action\"},\"WafChallengeType\":{\"values\":[{\"name\":\"CAPTCHA\",\"dbName\":null},{\"name\":\"JS_CHALLENGE\",\"dbName\":null}],\"dbName\":\"waf_challenge_type\"},\"WafChallengeStatus\":{\"values\":[{\"name\":\"NOT_APPLICABLE\",\"dbName\":null},{\"name\":\"PENDING\",\"dbName\":null},{\"name\":\"PASSED\",\"dbName\":null},{\"name\":\"FAILED\",\"dbName\":null},{\"name\":\"EXPIRED\",\"dbName\":null}],\"dbName\":\"waf_challenge_status\"},\"NginxLimitStatus\":{\"values\":[{\"name\":\"ALLOWED\",\"dbName\":null},{\"name\":\"RATE_LIMITED\",\"dbName\":null},{\"name\":\"CONNECTION_LIMITED\",\"dbName\":null},{\"name\":\"REJECTED\",\"dbName\":null}],\"dbName\":\"nginx_limit_status\"},\"GatewayDecisionStatus\":{\"values\":[{\"name\":\"ALLOWED\",\"dbName\":null},{\"name\":\"RATE_LIMITED\",\"dbName\":null},{\"name\":\"REJECTED\",\"dbName\":null}],\"dbName\":\"gateway_decision_status\"},\"GatewayPolicyStatus\":{\"values\":[{\"name\":\"ALLOWED\",\"dbName\":null},{\"name\":\"DENIED\",\"dbName\":null},{\"name\":\"ERROR\",\"dbName\":null}],\"dbName\":\"gateway_policy_status\"},\"SecurityEventType\":{\"values\":[{\"name\":\"SIGNUP_RISK_REJECTED\",\"dbName\":null},{\"name\":\"SIGNUP_RISK_OTP_FAILED\",\"dbName\":null},{\"name\":\"RESTRICTED_ACCOUNT_ACCESS_ATTEMPT\",\"dbName\":null},{\"name\":\"CREDENTIALS_INVALID_PASSWORD\",\"dbName\":null},{\"name\":\"OTP_MAX_ATTEMPTS_LOCKOUT\",\"dbName\":null},{\"name\":\"OAUTH_STATE_MISMATCH_OR_REPLAY\",\"dbName\":null},{\"name\":\"OAUTH_TOKEN_EXCHANGE_FAILED\",\"dbName\":null},{\"name\":\"OAUTH_ID_TOKEN_VALIDATION_FAILED\",\"dbName\":null},{\"name\":\"OAUTH_UNVERIFIED_EMAIL_REJECTED\",\"dbName\":null},{\"name\":\"STEP_UP_MFA_LOCKOUT\",\"dbName\":null},{\"name\":\"NEW_DEVICE_SIGNIN_DETECTED\",\"dbName\":null},{\"name\":\"SESSION_REVOKED_CONCURRENCY\",\"dbName\":null},{\"name\":\"REFRESH_TOKEN_REUSE_DETECTED\",\"dbName\":null}],\"dbName\":\"security_event_type\"}},\"types\":{}}")
defineDmmfProperty(exports.Prisma, config.runtimeDataModel)
config.engineWasm = undefined


const { warnEnvConflicts } = require('./runtime/library.js')

warnEnvConflicts({
    rootEnvPath: config.relativeEnvPaths.rootEnvPath && path.resolve(config.dirname, config.relativeEnvPaths.rootEnvPath),
    schemaEnvPath: config.relativeEnvPaths.schemaEnvPath && path.resolve(config.dirname, config.relativeEnvPaths.schemaEnvPath)
})

const PrismaClient = getPrismaClient(config)
exports.PrismaClient = PrismaClient
Object.assign(exports, Prisma)

// file annotations for bundling tools to include these files
path.join(__dirname, "query_engine-windows.dll.node");
path.join(process.cwd(), "src/generated/prisma/query_engine-windows.dll.node")
// file annotations for bundling tools to include these files
path.join(__dirname, "schema.prisma");
path.join(process.cwd(), "src/generated/prisma/schema.prisma")
