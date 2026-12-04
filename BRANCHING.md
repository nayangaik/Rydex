# Branching and delivery workflow

This monorepo uses `main` as its only permanent branch. Auth and Gateway are independently buildable and deployable components. AWS infrastructure creation is out of scope for the current pipeline setup.

## Branches and pull requests

- Protect `main`; require PR review and all applicable Jenkins checks. Prohibit direct pushes and force pushes. Prefer squash merge and delete merged topic branches.
- Branch from current `main`, using `feat/auth-...`, `fix/auth-...`, `feat/gateway-...`, `fix/gateway-...`, `chore/...`, `infra/...`, or `docs/...`.
- Keep PRs focused and describe affected components, API compatibility, migrations, rollout considerations, and verification steps.
- Do not create permanent `develop`, `staging`, or `production` branches. Git branches do not represent cloud environments.
- A PR validates code only. A merge to `main` builds/publishes only affected service images. Deployment requires configured environment credentials and target identifiers.

## Auth/Gateway change map

| Changed paths | PR validation | Main pipeline |
|---|---|---|
| `backend/auth-service/**` | Auth install, Prisma validation/generation, checks, tests, image build | Build and push Auth image; deploy Auth only when the deployment environment is configured |
| `backend/gateway/**` | Gateway install, checks, tests, image build | Build and push Gateway image; deploy Gateway only when configured |
| `backend/shared/internal-client/**` | Auth checks (Auth imports this package) | Auth pipeline only |
| `jenkins/**`, component pipeline files | Pipeline syntax/validation where available | Pipeline changes take effect after merge |
| `infra/**` | Terraform formatting/validation pipeline only | No Auth/Gateway build or deploy; no cloud apply until explicitly configured and approved |
| Any unrelated microservice path | No Auth/Gateway checks | No Auth/Gateway build or deploy |

PR pipelines must not deploy, run production migrations, or receive production credentials. Images are identified by commit SHA and registry digest; never use a mutable `latest` tag as the deployment identity. Production should promote the same previously validated digest after an approval gate.

## Example workflow

```text
git switch main
git pull --ff-only
git switch -c feat/auth-password-reset
# edit Auth source, tests, and migration if required
git add backend/auth-service
git commit -m "feat(auth): add password reset"
git push -u origin feat/auth-password-reset
# Open PR to main; wait for Jenkins checks and review.
```

## Git provider settings

Configure `main` protection in the Git provider: require PRs, review, and Auth/Gateway Jenkins checks when their paths change; disallow force pushes; enable squash merge and merged-branch deletion. Configure a multibranch Jenkins job and repository webhook. Credentials belong in Jenkins credentials or an AWS role, never in `.env` commits or pipeline output.

See [DEPLOYMENT.md](DEPLOYMENT.md) for CI/CD stages and the values needed to enable deployment after cloud infrastructure is created.
