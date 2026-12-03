-- Final alignment with the current auth Prisma schema.
BEGIN;

-- Prisma models waf_bot_signals as an optional unsupported PostgreSQL array.
-- It is currently the only auth table with no rows. Abort if that changes so
-- this column replacement can never discard newly written values unnoticed.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM auth.signup_risk_evaluations) THEN
    RAISE EXCEPTION 'signup_risk_evaluations is no longer empty; preserve waf_bot_signals before aligning its Prisma type';
  END IF;
END $$;

ALTER TABLE auth.oauth_pkce_states
  ALTER COLUMN client_ip TYPE inet USING client_ip::inet;

ALTER TABLE auth.signup_risk_evaluations
  DROP COLUMN waf_bot_signals,
  ADD COLUMN waf_bot_signals text[];

ALTER TABLE auth.user_sessions
  ALTER COLUMN family_id SET DEFAULT gen_random_uuid();

COMMIT;
