-- Data-preserving transition from the existing auth schema to auth-service.
-- The existing user/auth records are retained through in-place table, column,
-- and enum renames. Do not replace this with a from-empty migration.
BEGIN;

-- Refuse to narrow text columns if concurrent writes have introduced values
-- beyond the new Prisma limits since the pre-migration inspection.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM auth.auth_audit_logs WHERE length(nginx_request_id) > 128
      OR length(device_fingerprint_hash) > 64) THEN
    RAISE EXCEPTION 'auth_audit_logs contains values too long for the target Prisma schema';
  END IF;
  IF EXISTS (SELECT 1 FROM auth.oauth_identities WHERE length(provider_name) > 120) THEN
    RAISE EXCEPTION 'oauth_identities.provider_name contains values longer than 120 characters';
  END IF;
  IF EXISTS (SELECT 1 FROM auth.otp_challenges WHERE length(pending_oauth_sub) > 255
      OR length(pending_oauth_name) > 120) THEN
    RAISE EXCEPTION 'otp_challenges contains OAuth values too long for the target Prisma schema';
  END IF;
  IF EXISTS (SELECT 1 FROM auth.signup_risk_evaluations
      WHERE length(waf_ip_reputation) > 64 OR length(nginx_request_id) > 128
         OR length(coarse_location) > 120) THEN
    RAISE EXCEPTION 'signup_risk_evaluations contains values too long for the target Prisma schema';
  END IF;
  IF EXISTS (SELECT 1 FROM auth.trusted_devices WHERE length(coarse_location) > 120) THEN
    RAISE EXCEPTION 'trusted_devices.coarse_location contains values longer than 120 characters';
  END IF;
END $$;

-- Rename enum types in place; their existing values and row data remain intact.
ALTER TYPE auth."AccountStatus" RENAME TO account_status;
ALTER TYPE auth."AuthFlowIntent" RENAME TO auth_flow_intent;
ALTER TYPE auth."GatewayDecisionStatus" RENAME TO gateway_decision_status;
ALTER TYPE auth."GatewayPolicyStatus" RENAME TO gateway_policy_status;
ALTER TYPE auth."NginxLimitStatus" RENAME TO nginx_limit_status;
ALTER TYPE auth."OAuthLinkMethod" RENAME TO oauth_link_method;
ALTER TYPE auth."OAuthProvider" RENAME TO oauth_provider;
ALTER TYPE auth."OtpOriginatingFlow" RENAME TO otp_originating_flow;
ALTER TYPE auth."OtpPurpose" RENAME TO otp_purpose;
ALTER TYPE auth."RiskDecision" RENAME TO risk_decision;
ALTER TYPE auth."SecurityEventType" RENAME TO security_event_type;
ALTER TYPE auth."SessionRevokeReason" RENAME TO session_revoke_reason;
ALTER TYPE auth."UserRole" RENAME TO user_role;
ALTER TYPE auth."WafChallengeStatus" RENAME TO waf_challenge_status;
ALTER TYPE auth."WafChallengeType" RENAME TO waf_challenge_type;
ALTER TYPE auth."WafSecurityAction" RENAME TO waf_security_action;

-- Rename the existing users table instead of dropping/recreating it.
ALTER TABLE auth.users RENAME TO identifier;
ALTER TABLE auth.identifier RENAME CONSTRAINT users_pkey TO identifier_pkey;
ALTER TABLE auth.identifier ADD COLUMN image TEXT;

-- Rename legacy camelCase columns in place; PostgreSQL keeps their data,
-- defaults, indexes, and foreign-key dependencies attached to the columns.
ALTER TABLE auth.auth_audit_logs RENAME COLUMN "userId" TO user_id;
ALTER TABLE auth.oauth_identities RENAME COLUMN "userId" TO user_id;
ALTER TABLE auth.otp_challenges RENAME COLUMN "userId" TO user_id;
ALTER TABLE auth.otp_challenges RENAME COLUMN "maxAttempts" TO max_attempts;
ALTER TABLE auth.otp_challenges RENAME COLUMN "isLocked" TO is_locked;
ALTER TABLE auth.refresh_tokens RENAME COLUMN "sessionId" TO session_id;
ALTER TABLE auth.refresh_tokens RENAME COLUMN "userId" TO user_id;
ALTER TABLE auth.refresh_tokens RENAME COLUMN "isRevoked" TO is_revoked;
ALTER TABLE auth.trusted_devices RENAME COLUMN "userId" TO user_id;
ALTER TABLE auth.trusted_devices RENAME COLUMN "isRevoked" TO is_revoked;
ALTER TABLE auth.user_sessions RENAME COLUMN "userId" TO user_id;
ALTER TABLE auth.user_sessions RENAME COLUMN "trustedDeviceId" TO trusted_device_id;

-- Apply compatible target types without removing any stored values.
ALTER TABLE auth.auth_audit_logs
  ALTER COLUMN nginx_request_id TYPE VARCHAR(128) USING nginx_request_id::VARCHAR(128),
  ALTER COLUMN device_fingerprint_hash TYPE CHAR(64) USING device_fingerprint_hash::CHAR(64);
ALTER TABLE auth.oauth_identities
  ALTER COLUMN provider_name TYPE VARCHAR(120) USING provider_name::VARCHAR(120),
  ALTER COLUMN updated_at SET DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE auth.otp_challenges
  ALTER COLUMN pending_oauth_sub TYPE VARCHAR(255) USING pending_oauth_sub::VARCHAR(255),
  ALTER COLUMN pending_oauth_name TYPE VARCHAR(120) USING pending_oauth_name::VARCHAR(120);
ALTER TABLE auth.signup_risk_evaluations
  ALTER COLUMN waf_ip_reputation TYPE VARCHAR(64) USING waf_ip_reputation::VARCHAR(64),
  ALTER COLUMN nginx_request_id TYPE VARCHAR(128) USING nginx_request_id::VARCHAR(128),
  ALTER COLUMN coarse_location TYPE VARCHAR(120) USING coarse_location::VARCHAR(120),
  ALTER COLUMN waf_bot_signals DROP NOT NULL,
  ALTER COLUMN waf_bot_signals DROP DEFAULT;
ALTER TABLE auth.trusted_devices
  ALTER COLUMN coarse_location TYPE VARCHAR(120) USING coarse_location::VARCHAR(120);

-- Rename unique indexes to Prisma's generated unique names and keep the
-- separately declared regular indexes required by the current schema.
ALTER INDEX auth.idx_oauth_pkce_state_hash RENAME TO oauth_pkce_states_state_hash_key;
CREATE INDEX idx_oauth_pkce_state_hash ON auth.oauth_pkce_states(state_hash);
ALTER INDEX auth.idx_refresh_tokens_hash RENAME TO refresh_tokens_token_hash_key;
CREATE INDEX idx_refresh_tokens_hash ON auth.refresh_tokens(token_hash);
ALTER INDEX auth.idx_sessions_family_id RENAME TO user_sessions_family_id_key;
CREATE INDEX idx_sessions_family_id ON auth.user_sessions(family_id);

-- Rebuild only foreign-key metadata where the target schema changes the
-- constraint name or delete action. Existing FK validation proves the rows
-- already reference existing parent records.
ALTER TABLE auth.auth_audit_logs DROP CONSTRAINT "auth_audit_logs_userId_fkey";
ALTER TABLE auth.auth_audit_logs ADD CONSTRAINT auth_audit_logs_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES auth.identifier(id) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE auth.oauth_identities DROP CONSTRAINT "oauth_identities_userId_fkey";
ALTER TABLE auth.oauth_identities ADD CONSTRAINT oauth_identities_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES auth.identifier(id) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE auth.otp_challenges DROP CONSTRAINT "otp_challenges_userId_fkey";
ALTER TABLE auth.otp_challenges ADD CONSTRAINT otp_challenges_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES auth.identifier(id) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE auth.password_reset_tokens DROP CONSTRAINT fk_password_reset_otp;
ALTER TABLE auth.password_reset_tokens DROP CONSTRAINT fk_password_reset_user;
ALTER TABLE auth.password_reset_tokens ADD CONSTRAINT password_reset_tokens_otp_challenge_id_fkey
  FOREIGN KEY (otp_challenge_id) REFERENCES auth.otp_challenges(id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE auth.password_reset_tokens ADD CONSTRAINT password_reset_tokens_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES auth.identifier(id) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE auth.refresh_tokens DROP CONSTRAINT "refresh_tokens_sessionId_fkey";
ALTER TABLE auth.refresh_tokens DROP CONSTRAINT "refresh_tokens_userId_fkey";
ALTER TABLE auth.refresh_tokens ADD CONSTRAINT refresh_tokens_session_id_fkey
  FOREIGN KEY (session_id) REFERENCES auth.user_sessions(id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE auth.refresh_tokens ADD CONSTRAINT refresh_tokens_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES auth.identifier(id) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE auth.trusted_devices DROP CONSTRAINT "trusted_devices_userId_fkey";
ALTER TABLE auth.trusted_devices ADD CONSTRAINT trusted_devices_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES auth.identifier(id) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE auth.user_sessions DROP CONSTRAINT "user_sessions_userId_fkey";
ALTER TABLE auth.user_sessions DROP CONSTRAINT "user_sessions_trustedDeviceId_fkey";
ALTER TABLE auth.user_sessions ADD CONSTRAINT user_sessions_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES auth.identifier(id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE auth.user_sessions ADD CONSTRAINT user_sessions_trusted_device_id_fkey
  FOREIGN KEY (trusted_device_id) REFERENCES auth.trusted_devices(id) ON DELETE SET NULL ON UPDATE CASCADE;

COMMIT;
