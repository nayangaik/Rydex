# Auth and Gateway CI/CD

This document describes the repository pipeline setup for Auth and Gateway. It does not provision AWS resources. ECR, ECS, networking, databases, secrets, and IAM will be configured in a later infrastructure effort.

## Pipeline behavior

### Pull request

1. Jenkins discovers PRs through a multibranch job/webhook and checks out the PR revision.
2. The path map selects Auth for `backend/auth-service/**` and its imported shared package (`backend/shared/internal-client/**`); Gateway for `backend/gateway/**`; both only when both service path groups change. `infra/**` runs infrastructure validation only. Unrelated microservices do not trigger Auth/Gateway jobs.
3. Auth validation installs from its lockfile, validates/generates Prisma, runs available checks/tests, and builds a container image locally.
4. Gateway validation installs from its lockfile, runs available checks/tests, and builds a container image locally.
5. Shared dependency changes run checks for mapped consumers.
6. PR CI never publishes a release image, deploys, or uses production secrets.

### Merge to `main`

1. Recheck the exact merge commit and determine affected services.
2. Build each affected component's Docker image and publish it with the Git commit SHA as an immutable tag, once registry configuration is supplied.
3. Capture the image digest for deployment provenance.
4. Run a migration as a one-off controlled task if required; never migrate from every service replica at startup.
5. Update only the affected ECS service, wait for health, run smoke checks, and record the outcome once AWS is configured.
6. Production promotion requires approval and uses the same image digest tested in Dev.

## Current limits and required later configuration

The repository has no AWS environment configured. The pipeline must not pretend a cloud deployment succeeded. Before enabling ECR/ECS stages, configure:

- ECR repository names/regions and Jenkins AWS role or credentials.
- Dev and Production ECS cluster/service names and task-definition settings.
- Auth database, secret references, networking, health checks, and migration task behavior.
- Gateway service endpoint configuration and health/smoke-test URLs.
- Protected Production approval and rollback policy.

Terraform/IaC implementation and applying AWS resources are intentionally deferred. Store secrets only in Jenkins credentials or the eventual cloud secret store. Never commit real `.env` values.

## Service independence

- Auth source or migration change: build/publish/deploy Auth only.
- Gateway source or proxy configuration change: build/publish/deploy Gateway only.
- `backend/shared/internal-client/**`: currently imported by Auth, so run Auth only. Gateway has no current dependency on it.
- `infra/**`: run Terraform formatting/validation only; do not build or deploy application services.
- Unrelated microservice paths: no Auth/Gateway pipeline or deployment.
- A shared dependency used by both services: run both only after adding the actual dependency to both and updating the consumer map.
- An Auth deployment does not require Gateway replacement when its stable internal address and API contract remain compatible.

## Migrations and release identity

Prisma migrations are checked in with the schema change and validated against disposable CI databases. Do not run `prisma migrate dev` in production. Use `prisma migrate deploy` as an explicitly controlled, single-run release action. Favor expand-and-contract migrations so old and new tasks can coexist and application rollback remains possible.

Build once. Use an immutable commit-SHA tag and record the registry digest; deploy by digest rather than `latest`. Record component, source SHA, digest, environment, task revision, migration status, approver, and result.
