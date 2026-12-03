-- CreateEnum
CREATE TYPE "AccountStatus" AS ENUM ('PENDING', 'ACTIVE', 'SUSPENDED', 'BLOCKED', 'DELETED');

-- CreateEnum
CREATE TYPE "AuthFlowIntent" AS ENUM ('CREDENTIALS_SIGNUP', 'CREDENTIALS_SIGNIN', 'GOOGLE_OAUTH_SIGNUP', 'GOOGLE_OAUTH_SIGNIN', 'PASSWORD_RECOVERY', 'PASSWORD_CHANGE', 'ACCOUNT_ACTIVATION', 'ACCOUNT_RECOVERY', 'ACCOUNT_DELETION', 'OTP_VERIFICATION', 'OTP_RESEND', 'TOKEN_REFRESH', 'SESSION_LOGOUT', 'SESSION_LOGOUT_ALL', 'SESSION_REVOKE');

-- CreateEnum
CREATE TYPE "GatewayDecisionStatus" AS ENUM ('ALLOWED', 'RATE_LIMITED', 'REJECTED');

-- CreateEnum
CREATE TYPE "GatewayPolicyStatus" AS ENUM ('ALLOWED', 'DENIED', 'ERROR');

-- CreateEnum
CREATE TYPE "NginxLimitStatus" AS ENUM ('ALLOWED', 'RATE_LIMITED', 'CONNECTION_LIMITED', 'REJECTED');

-- CreateEnum
CREATE TYPE "OAuthLinkMethod" AS ENUM ('INITIAL_SIGNUP', 'AUTO_VERIFIED_LINK', 'OTP_VERIFIED_LINK');

-- CreateEnum
CREATE TYPE "OAuthProvider" AS ENUM ('GOOGLE');

-- CreateEnum
CREATE TYPE "OtpOriginatingFlow" AS ENUM ('NEW_SIGNUP', 'EXISTING_SIGNIN', 'ACCOUNT_ACTIVATION', 'ACCOUNT_RECOVERY', 'PASSWORD_RECOVERY', 'ACCOUNT_DELETION');

-- CreateEnum
CREATE TYPE "OtpPurpose" AS ENUM ('EMAIL_VERIF', 'RISK_CHALLENGE', 'STEP_UP_MFA', 'PASSWORD_RECOVERY', 'ACCOUNT_RECOVERY', 'ACCOUNT_DELETION');

-- CreateEnum
CREATE TYPE "RiskDecision" AS ENUM ('ALLOW', 'CHALLENGE_OTP', 'REJECT');

-- CreateEnum
CREATE TYPE "SecurityEventType" AS ENUM ('SIGNUP_RISK_REJECTED', 'SIGNUP_RISK_OTP_FAILED', 'RESTRICTED_ACCOUNT_ACCESS_ATTEMPT', 'CREDENTIALS_INVALID_PASSWORD', 'OTP_MAX_ATTEMPTS_LOCKOUT', 'OAUTH_STATE_MISMATCH_OR_REPLAY', 'OAUTH_TOKEN_EXCHANGE_FAILED', 'OAUTH_ID_TOKEN_VALIDATION_FAILED', 'OAUTH_UNVERIFIED_EMAIL_REJECTED', 'STEP_UP_MFA_LOCKOUT', 'NEW_DEVICE_SIGNIN_DETECTED', 'SESSION_REVOKED_CONCURRENCY', 'REFRESH_TOKEN_REUSE_DETECTED');

-- CreateEnum
CREATE TYPE "SessionRevokeReason" AS ENUM ('CONCURRENCY_LIMIT_EXCEEDED', 'USER_LOGOUT', 'TOKEN_ROTATION', 'REUSE_DETECTED', 'ADMIN_OR_SECURITY_LOCK');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('RIDER', 'VENDOR', 'ADMIN', 'SUPPORT');

-- CreateEnum
CREATE TYPE "WafChallengeStatus" AS ENUM ('NOT_APPLICABLE', 'PENDING', 'PASSED', 'FAILED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "WafChallengeType" AS ENUM ('CAPTCHA', 'JS_CHALLENGE');

-- CreateEnum
CREATE TYPE "WafSecurityAction" AS ENUM ('ALLOW', 'BLOCK', 'CAPTCHA', 'CHALLENGE', 'COUNT');

-- CreateTable
CREATE TABLE "signup_risk_evaluations" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID,
    "email_normalized" VARCHAR(255),
    "flow_intent" "AuthFlowIntent" NOT NULL,
    "edge_request_id" VARCHAR(128) NOT NULL,
    "waf_bot_score" INTEGER,
    "waf_bot_signals" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "waf_ip_reputation" TEXT,
    "waf_security_action" "WafSecurityAction" NOT NULL,
    "waf_challenge_type" "WafChallengeType",
    "waf_challenge_status" "WafChallengeStatus" NOT NULL DEFAULT 'NOT_APPLICABLE',
    "waf_rate_limit_triggered" BOOLEAN NOT NULL DEFAULT false,
    "nginx_request_id" TEXT NOT NULL,
    "client_ip" INET NOT NULL,
    "peer_ip" INET NOT NULL,
    "request_method" VARCHAR(10) NOT NULL,
    "request_uri" VARCHAR(512) NOT NULL,
    "connection_concurrency" INTEGER,
    "connection_limit_status" "NginxLimitStatus" NOT NULL,
    "local_rate_limit_outcome" "NginxLimitStatus" NOT NULL,
    "gateway_request_id" VARCHAR(128) NOT NULL,
    "gateway_rate_limit_status" "GatewayDecisionStatus" NOT NULL,
    "gateway_policy_status" "GatewayPolicyStatus" NOT NULL,
    "upstream_service" VARCHAR(100) NOT NULL DEFAULT 'AUTH_SERVICE',
    "device_fingerprint_hash" CHAR(64) NOT NULL,
    "user_agent" TEXT NOT NULL,
    "coarse_location" TEXT,
    "is_disposable_email" BOOLEAN NOT NULL DEFAULT false,
    "is_rate_or_subnet_surge" BOOLEAN NOT NULL DEFAULT false,
    "total_risk_score" INTEGER NOT NULL,
    "decision" "RiskDecision" NOT NULL,
    "risk_otp_challenge_id" UUID,
    "risk_otp_passed" BOOLEAN,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "signup_risk_evaluations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "otp_challenges" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "userId" UUID,
    "email_normalized" VARCHAR(255) NOT NULL,
    "purpose" "OtpPurpose" NOT NULL,
    "originating_flow" "OtpOriginatingFlow" NOT NULL,
    "originating_flow_intent" "AuthFlowIntent" NOT NULL,
    "otp_hash" CHAR(64) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "maxAttempts" INTEGER NOT NULL DEFAULT 5,
    "isLocked" BOOLEAN NOT NULL DEFAULT false,
    "pending_oauth_provider" "OAuthProvider",
    "pending_oauth_sub" TEXT,
    "pending_oauth_name" TEXT,
    "request_ip" INET NOT NULL,
    "device_fingerprint_hash" CHAR(64) NOT NULL,
    "expires_at" TIMESTAMPTZ(6) NOT NULL,
    "used_at" TIMESTAMPTZ(6),
    "revoked_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "otp_challenges_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "password_reset_tokens" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "otp_challenge_id" UUID NOT NULL,
    "token_hash" VARCHAR(64) NOT NULL,
    "expires_at" TIMESTAMPTZ(6) NOT NULL,
    "used_at" TIMESTAMPTZ(6),
    "revoked_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "password_reset_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trusted_devices" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "userId" UUID NOT NULL,
    "device_fingerprint_hash" CHAR(64) NOT NULL,
    "browser" VARCHAR(80),
    "os" VARCHAR(80),
    "user_agent" TEXT NOT NULL,
    "last_ip" INET NOT NULL,
    "coarse_location" TEXT,
    "is_initial_signup_device" BOOLEAN NOT NULL DEFAULT false,
    "isRevoked" BOOLEAN NOT NULL DEFAULT false,
    "last_seen_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "trusted_until" TIMESTAMPTZ(6) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trusted_devices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_sessions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "userId" UUID NOT NULL,
    "trustedDeviceId" UUID,
    "family_id" UUID NOT NULL,
    "client_ip" INET NOT NULL,
    "device_fingerprint_hash" CHAR(64) NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "revoked_at" TIMESTAMPTZ(6),
    "revoke_reason" "SessionRevokeReason",
    "last_active_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expires_at" TIMESTAMPTZ(6) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "refresh_tokens" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "sessionId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "family_id" UUID NOT NULL,
    "token_hash" CHAR(64) NOT NULL,
    "parent_token_id" UUID,
    "isRevoked" BOOLEAN NOT NULL DEFAULT false,
    "used_at" TIMESTAMPTZ(6),
    "revoked_at" TIMESTAMPTZ(6),
    "expires_at" TIMESTAMPTZ(6) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "refresh_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "oauth_pkce_states" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "state_hash" CHAR(64) NOT NULL,
    "code_verifier_encrypted" TEXT NOT NULL,
    "code_challenge" VARCHAR(128) NOT NULL,
    "code_challenge_method" VARCHAR(10) NOT NULL DEFAULT 'S256',
    "flow_intent" "AuthFlowIntent" NOT NULL,
    "was_risk_checked" BOOLEAN NOT NULL DEFAULT false,
    "risk_evaluation_id" UUID,
    "redirect_uri" TEXT NOT NULL,
    "client_ip" INET NOT NULL,
    "device_fingerprint_hash" CHAR(64) NOT NULL,
    "user_agent" TEXT NOT NULL,
    "expires_at" TIMESTAMPTZ(6) NOT NULL,
    "consumed_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "oauth_pkce_states_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "oauth_identities" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "userId" UUID NOT NULL,
    "provider" "OAuthProvider" NOT NULL DEFAULT 'GOOGLE',
    "provider_user_id" VARCHAR(255) NOT NULL,
    "provider_email" VARCHAR(255) NOT NULL,
    "provider_email_verified" BOOLEAN NOT NULL DEFAULT true,
    "provider_name" TEXT,
    "linked_via" "OAuthLinkMethod" NOT NULL,
    "last_used_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "oauth_identities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "auth_audit_logs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "userId" UUID,
    "email_attempted" VARCHAR(255),
    "event_type" "SecurityEventType" NOT NULL,
    "flow_intent" "AuthFlowIntent",
    "nginx_request_id" TEXT,
    "client_ip" INET NOT NULL,
    "device_fingerprint_hash" TEXT,
    "user_agent" TEXT,
    "metadata" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "auth_audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" VARCHAR(120) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'RIDER',
    "password_hash" VARCHAR(255),
    "password_changed_at" TIMESTAMPTZ(6),
    "is_verified" BOOLEAN NOT NULL DEFAULT false,
    "email_verified_at" TIMESTAMPTZ(6),
    "phone_number" VARCHAR(32),
    "phone_verified_at" TIMESTAMPTZ(6),
    "account_status" "AccountStatus" NOT NULL DEFAULT 'PENDING',
    "suspended_at" TIMESTAMPTZ(6),
    "suspension_reason" TEXT,
    "blocked_at" TIMESTAMPTZ(6),
    "blocked_reason" TEXT,
    "deleted_at" TIMESTAMPTZ(6),
    "mfa_failed_attempts" INTEGER NOT NULL DEFAULT 0,
    "mfa_last_failed_at" TIMESTAMPTZ(6),
    "mfa_locked_until" TIMESTAMPTZ(6),
    "last_login_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_risk_eval_email" ON "signup_risk_evaluations"("email_normalized");

-- CreateIndex
CREATE INDEX "idx_risk_eval_ip" ON "signup_risk_evaluations"("client_ip");

-- CreateIndex
CREATE INDEX "idx_risk_eval_device_fp" ON "signup_risk_evaluations"("device_fingerprint_hash");

-- CreateIndex
CREATE INDEX "idx_risk_eval_created_at" ON "signup_risk_evaluations"("created_at");

-- CreateIndex
CREATE INDEX "idx_risk_eval_edge_request" ON "signup_risk_evaluations"("edge_request_id");

-- CreateIndex
CREATE INDEX "idx_risk_eval_nginx_request" ON "signup_risk_evaluations"("nginx_request_id");

-- CreateIndex
CREATE INDEX "idx_risk_eval_gateway_request" ON "signup_risk_evaluations"("gateway_request_id");

-- CreateIndex
CREATE INDEX "idx_risk_eval_flow_intent" ON "signup_risk_evaluations"("flow_intent");

-- CreateIndex
CREATE INDEX "idx_risk_eval_decision" ON "signup_risk_evaluations"("decision");

-- CreateIndex
CREATE INDEX "idx_otp_user_purpose_used" ON "otp_challenges"("userId", "purpose", "used_at");

-- CreateIndex
CREATE INDEX "idx_otp_email_purpose_expiry" ON "otp_challenges"("email_normalized", "purpose", "expires_at");

-- CreateIndex
CREATE INDEX "idx_otp_expiry" ON "otp_challenges"("expires_at");

-- CreateIndex
CREATE INDEX "idx_otp_device_created" ON "otp_challenges"("device_fingerprint_hash", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "uq_password_reset_otp" ON "password_reset_tokens"("otp_challenge_id");

-- CreateIndex
CREATE UNIQUE INDEX "uq_password_reset_token_hash" ON "password_reset_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "idx_password_reset_expires_at" ON "password_reset_tokens"("expires_at");

-- CreateIndex
CREATE INDEX "idx_password_reset_user_created" ON "password_reset_tokens"("user_id", "created_at" DESC);

-- CreateIndex
CREATE INDEX "idx_trusted_devices_active_lookup" ON "trusted_devices"("userId", "isRevoked", "trusted_until");

-- CreateIndex
CREATE UNIQUE INDEX "idx_trusted_devices_user_fp_unique" ON "trusted_devices"("userId", "device_fingerprint_hash");

-- CreateIndex
CREATE UNIQUE INDEX "idx_sessions_family_id" ON "user_sessions"("family_id");

-- CreateIndex
CREATE INDEX "idx_sessions_user_active_fifo" ON "user_sessions"("userId", "is_active", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "idx_refresh_tokens_hash" ON "refresh_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "idx_refresh_tokens_family" ON "refresh_tokens"("family_id");

-- CreateIndex
CREATE INDEX "idx_refresh_tokens_session_active" ON "refresh_tokens"("sessionId", "isRevoked");

-- CreateIndex
CREATE UNIQUE INDEX "idx_oauth_pkce_state_hash" ON "oauth_pkce_states"("state_hash");

-- CreateIndex
CREATE INDEX "idx_oauth_pkce_expires_at" ON "oauth_pkce_states"("expires_at");

-- CreateIndex
CREATE INDEX "idx_oauth_provider_email" ON "oauth_identities"("provider_email");

-- CreateIndex
CREATE UNIQUE INDEX "idx_oauth_provider_sub_unique" ON "oauth_identities"("provider", "provider_user_id");

-- CreateIndex
CREATE UNIQUE INDEX "idx_oauth_user_provider_unique" ON "oauth_identities"("userId", "provider");

-- CreateIndex
CREATE INDEX "idx_audit_user_time" ON "auth_audit_logs"("userId", "created_at");

-- CreateIndex
CREATE INDEX "idx_audit_event_time" ON "auth_audit_logs"("event_type", "created_at");

-- CreateIndex
CREATE INDEX "idx_audit_client_ip" ON "auth_audit_logs"("client_ip");

-- CreateIndex
CREATE UNIQUE INDEX "idx_users_email_unique" ON "users"("email");

-- CreateIndex
CREATE INDEX "idx_users_deleted_at" ON "users"("deleted_at");

-- CreateIndex
CREATE INDEX "idx_users_mfa_lockout" ON "users"("account_status", "mfa_locked_until");

-- CreateIndex
CREATE INDEX "idx_users_status_verified" ON "users"("account_status", "is_verified");

-- AddForeignKey
ALTER TABLE "signup_risk_evaluations" ADD CONSTRAINT "signup_risk_evaluations_risk_otp_challenge_id_fkey" FOREIGN KEY ("risk_otp_challenge_id") REFERENCES "otp_challenges"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "signup_risk_evaluations" ADD CONSTRAINT "signup_risk_evaluations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "otp_challenges" ADD CONSTRAINT "otp_challenges_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "password_reset_tokens" ADD CONSTRAINT "fk_password_reset_otp" FOREIGN KEY ("otp_challenge_id") REFERENCES "otp_challenges"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "password_reset_tokens" ADD CONSTRAINT "fk_password_reset_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "trusted_devices" ADD CONSTRAINT "trusted_devices_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_sessions" ADD CONSTRAINT "user_sessions_trustedDeviceId_fkey" FOREIGN KEY ("trustedDeviceId") REFERENCES "trusted_devices"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_sessions" ADD CONSTRAINT "user_sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "refresh_tokens" ADD CONSTRAINT "refresh_tokens_parent_token_id_fkey" FOREIGN KEY ("parent_token_id") REFERENCES "refresh_tokens"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "refresh_tokens" ADD CONSTRAINT "refresh_tokens_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "user_sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "refresh_tokens" ADD CONSTRAINT "refresh_tokens_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "oauth_pkce_states" ADD CONSTRAINT "oauth_pkce_states_risk_evaluation_id_fkey" FOREIGN KEY ("risk_evaluation_id") REFERENCES "signup_risk_evaluations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "oauth_identities" ADD CONSTRAINT "oauth_identities_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "auth_audit_logs" ADD CONSTRAINT "auth_audit_logs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

