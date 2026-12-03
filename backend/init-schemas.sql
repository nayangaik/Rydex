-- Rydex — PostgreSQL Schema Initialization
-- Run automatically on first `docker compose up` via docker-entrypoint-initdb.d
-- Creates one isolated schema per microservice.
-- Each service's Prisma _prisma_migrations table lives inside its own schema.

CREATE SCHEMA IF NOT EXISTS auth;
CREATE SCHEMA IF NOT EXISTS "user";
CREATE SCHEMA IF NOT EXISTS vendor;
CREATE SCHEMA IF NOT EXISTS booking;
CREATE SCHEMA IF NOT EXISTS location;
CREATE SCHEMA IF NOT EXISTS admin;
CREATE SCHEMA IF NOT EXISTS notification;

-- Grant the application user full access to all schemas
-- (The POSTGRES_USER already owns the DB; this is for future dedicated per-service users)
GRANT ALL ON SCHEMA auth         TO rydex;
GRANT ALL ON SCHEMA "user"       TO rydex;
GRANT ALL ON SCHEMA vendor       TO rydex;
GRANT ALL ON SCHEMA booking      TO rydex;
GRANT ALL ON SCHEMA location     TO rydex;
GRANT ALL ON SCHEMA admin        TO rydex;
GRANT ALL ON SCHEMA notification TO rydex;
