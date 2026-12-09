# Jenkins Shared Library setup

The reusable pipeline steps live at the repository root in `vars/`. The multibranch pipeline uses the library name `rydex-shared-library` from the `@Library` annotation in `jenkins/Jenkinsfile`.

## Configure the library once in Jenkins

1. Install the Pipeline and GitHub Branch Source plugins (plus the GitHub integration required by your chosen webhook setup).
2. In **Manage Jenkins → System → Global Pipeline Libraries**, add a library:
   - **Name:** `rydex-shared-library` (must match the annotation exactly)
   - **Default version:** `main`
   - **Retrieval method:** Modern SCM / Git
   - **Project repository:** this GitHub monorepo URL
   - **Credentials:** a Jenkins GitHub credential with read access to the repository, if it is private
   - **Load implicitly:** enabled
3. Create an Organization Folder or Multibranch Pipeline for this repository. Set **Script Path** to `jenkins/Jenkinsfile` and configure branch/PR discovery.
4. Configure the GitHub webhook through the GitHub Branch Source integration. Use webhook authentication/secret validation and restrict administrative Jenkins UI access; the webhook endpoint should be the only public Jenkins route required.
5. Run jobs on a Linux agent with the pinned Node.js 22 runtime, npm, Docker, Terraform, AWS CLI, `jq`, `curl`, and Trivy. The agent must be able to run disposable `postgres:16-alpine` containers for Auth and Booking CI. Give it a scoped instance/workload role for ECR/ECS operations. Do not store AWS long-lived keys or application secrets in this repository.

The shared library currently provides:

- `rydexChangedComponents(paths)`: maps changed files and shared-package consumers to frontend, backend, Socket.IO, and infrastructure checks.
- `rydexNodeCi(commands)`: runs deterministic `npm ci` followed by the component's available validation commands.
- `rydexWithPostgres(name, schema, closure)`: creates an isolated PostgreSQL container/network for DB-backed CI and removes it afterward.
- `rydexTerraformValidate()`: runs Terraform format/init/validate only when non-empty Terraform configuration exists.

The component dependency map is in `vars/rydexChangedComponents.groovy`. Update its consumer map when a service begins importing another shared package. Auth and Gateway currently have Dockerfiles and image/health checks. Auth CI uses disposable PostgreSQL and validates/applies committed migrations; Booking CI uses disposable PostgreSQL for Prisma validation and client generation. The other services do not yet have Dockerfiles, image startup checks, or ECS release configuration, so those checks and deployments remain unavailable for them.

For main-branch Auth deployment, configure `AUTH_PRIVATE_SUBNET_IDS` and `AUTH_SECURITY_GROUP_IDS` as comma-separated AWS IDs. The pipeline starts one Fargate task from the new Auth task definition with the Prisma migration command, checks its exit status, and only then updates the Auth service. The task definition must include the correct Secrets Manager references, execution/task roles, private networking, and database connectivity. The same service deployment settings documented in `Aws_Cloud_infra.md` are required for Auth/Gateway.

## Webhook and branch behavior

- Pushes and pull request open/update/reopen events should trigger branch jobs. PR jobs validate changed components and must not publish release images or deploy.
- Merge commits on `main` trigger the main branch job. `DEPLOY_ENV` defaults to `dev`; set it to `none` to validate without release. AWS image publication and ECS deployment are currently configured for Auth/Gateway only and require their environment variables and IAM permissions.
- Configure `main` protection so required reviews and the relevant Jenkins status checks must pass before merge.
- Configure Jenkins quiet period/concurrency and retention to suit the team; do not run untrusted fork code with AWS deployment credentials.

The library is loaded from the configured default version before a branch job checks out its own source. Keep library changes backward-compatible until merged to `main`; after merge, branch jobs load the updated library revision.
