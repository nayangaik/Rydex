-- Match the Prisma default for optional WAF signal collection.
ALTER TABLE auth.signup_risk_evaluations
  ALTER COLUMN waf_bot_signals SET DEFAULT ARRAY[]::TEXT[];
