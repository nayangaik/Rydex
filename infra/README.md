# Rydex Terraform

This Terraform root builds the Dev AWS foundation described in `../Aws_Cloud_infra.md`. It provisions networking, ALB/WAF, optional CloudFront, ECR, ECS cluster and Auth/Gateway service definitions, private PostgreSQL and Redis, Secrets Manager entries, S3, SQS/EventBridge, CloudWatch logging/alarms, KMS, CloudTrail, AWS Config, and Jenkins EC2 instance profiles/security group.

## Component layout

The root is the composition layer: it configures providers and shared tags, passes input variables to `module.platform`, and exposes the module outputs. Resource definitions live in focused files inside `modules/platform/`, so each AWS component can be reviewed independently while shared resources and references stay in one Terraform module.

| Component file | Responsibility |
| --- | --- |
| `modules/platform/networking.tf` | VPC, subnets, gateways, routes, and VPC endpoints |
| `modules/platform/alb.tf` | Application Load Balancer, listeners, target groups, and ALB WAF |
| `modules/platform/ecr.tf` | Per-service container image repositories and retention |
| `modules/platform/compute.tf` | ECS cluster, task definitions, services, and service discovery |
| `modules/platform/cloudfront.tf` | CloudFront distribution, OAC, and private static asset bucket |
| `modules/platform/waf.tf` | CloudFront edge WAF rules, logging, data redaction, and log encryption |
| `modules/platform/route53.tf` | Hosted zone lookup/creation and application DNS records |
| `modules/platform/data.tf` | PostgreSQL, Redis, and their secrets |
| `modules/platform/storage.tf` | Upload and audit buckets and their security settings |
| `modules/platform/iam.tf` | ECS, Jenkins, and AWS Config roles and policies |
| `modules/platform/security.tf` | KMS keys and aliases |
| `modules/platform/eventing.tf` | SQS queues and EventBridge bus |
| `modules/platform/observability.tf` | CloudWatch log groups and alarms |
| `modules/platform/governance.tf` | CloudTrail and AWS Config recorder |
| `modules/platform/locals.tf`, `outputs.tf` | Shared derived values and module outputs |

`moved.tf` declares state moves from the previous root-level resource addresses into `module.platform`; keep it during the migration so Terraform can retain existing infrastructure instead of planning replacement solely because of the file/module reorganization.

The app services are created with desired count `0` so the first apply does not try to pull container images that have not been built. Jenkins raises a service to at least one task when a main-branch release deploys. Terraform ignores service `desired_count` and `task_definition` drift to allow Jenkins releases without Terraform reverting them.

## State bootstrap and first apply

Use an AWS identity with permission to create the listed resources. Do not use root credentials. Run the bootstrap root once to create the locked, versioned, private state bucket:

```sh
terraform -chdir=infra/bootstrap init
terraform -chdir=infra/bootstrap apply -var='state_bucket_name=your-globally-unique-state-bucket'
```

The bootstrap state remains local unless you separately protect it. Copy `infra/backend.hcl.example` to `infra/backend.hcl`, set the bucket and region, then initialize the main root:

```sh
terraform -chdir=infra init -backend-config=backend.hcl
Copy-Item infra/terraform.tfvars.example infra/terraform.tfvars
terraform -chdir=infra plan -var-file=terraform.tfvars
terraform -chdir=infra apply -var-file=terraform.tfvars
```

`backend.hcl` and `terraform.tfvars` are local environment files; do not commit them. S3 state uses native S3 lock files (`use_lockfile = true`) and server-side encryption. The main state contains generated database credentials and the connection URL, so restrict bucket access and enable versioning as configured.

## Required environment values

- Set `auth_runtime_secret_arn` to an existing Secrets Manager JSON secret with `OTP_HASH_SECRET`, `JWT_PRIVATE_KEY`, `JWT_ISSUER`, `JWT_AUDIENCE`, `EMAIL`, and `EMAIL_PASS` keys. It must exist before starting Auth tasks.
- Set `certificate_arn` to an ACM certificate in the selected region for HTTPS on the ALB. Without it, the ALB serves HTTP; keep that configuration for non-production bootstrap only.
- Set `route53_zone_id` to an existing public hosted zone ID and `route53_record_name` to the public app hostname to create alias records. Or set `create_route53_zone = true` and `route53_zone_name` to create a new zone; after apply, delegate the returned `route53_zone_name_servers` at your domain registrar. CloudFront also creates an AAAA alias for the configured app name.
- `enable_cloudfront` enables the CDN and a CloudFront-scope WAF in `us-east-1`. Set a long random `cloudfront_origin_header_secret`; the distribution forwards dynamic traffic to the ALB and the ALB only accepts CloudFront-origin requests carrying that header. Without a custom record, CloudFront uses its default hostname/certificate. With `route53_record_name`, provide `cloudfront_certificate_arn` from `us-east-1`; the hostname is added as a CloudFront alternate domain name. When CloudFront is disabled, Route 53 aliases directly to the ALB.
- The edge Web ACL is named by `waf_web_acl_name` (default `rydex-edge-web-acl`) and is attached to the existing distribution through its `web_acl_id`. It uses AWS IP Reputation, Anonymous IP, Common, Known Bad Inputs, SQLi, and Common Bot Control managed groups; Anonymous IP and Common Rule Set matches start in COUNT. Set `waf_common_rule_action = "BLOCK"` after reviewing WAF metrics and logs. Selected Bot Control signals are counted for label-based policy; known managed-rule blocks remain active. Verified crawlers are not explicitly blocked by the custom rules.
- Edge rules allow `GET`, `POST`, `HEAD`, and `OPTIONS` by default, reject URI paths longer than 2 KiB, and reject Auth request bodies over 16 KiB. CloudFront body inspection is configured for 16 KiB; the origin must independently enforce the request-size limit. Global and per-Auth-route rate limits use `waf_rate_limits` and `waf_rate_window_seconds` (AWS-supported windows: 60, 120, 300, or 600 seconds). WAF rate enforcement is approximate and can lag or briefly exceed its threshold; retain application-level distributed controls for precise abuse protection.
- Edge WAF logs go to an encrypted CloudWatch log group in `us-east-1`, with configurable `waf_log_retention_days`. Authorization, cookie, set-cookie, query-string, and inspected body data are substituted in WAF data protection/logging; the logging configuration also redacts credentials and the full query string. Outputs include `cloudfront_web_acl_arn`, `cloudfront_web_acl_id`, `cloudfront_web_acl_name`, and `cloudfront_waf_log_group_arn`.
- `waf_enable_bot_challenge` and `waf_enable_signup_captcha` default to `false`; turn them on only after the clients implement AWS WAF challenge/CAPTCHA token handling. CAPTCHA is limited to automated-browser `POST /auth/signup`; general challenge excludes `/auth/google*` and `/auth/signup`. CAPTCHA/challenge responses can disrupt non-browser API/mobile clients that do not integrate the AWS WAF SDK. `waf_block_scraping_bots` defaults to `false` for observation; enable after reviewing labeled traffic. The endpoint limits are IP-based infrastructure controls, not account lockout or OTP security; those remain in Auth and application rate limiting.
- Shield Standard is automatically included for CloudFront and other supported services; Terraform does not create a Shield subscription.

The edge rule order is: IP reputation; anonymous IP observation; Common Rule Set; Known Bad Inputs; SQLi; Bot Control; optional bot challenge/CAPTCHA/scraping actions and bot-label metrics; method and size validation; global IP rate limit; then endpoint-specific IP limits. The configured defaults are:

| Auth endpoint | Method | Requests per window |
| --- | --- | ---: |
| `/auth/signup` | POST | 20 |
| `/auth/login` | POST | 30 |
| `/auth/otp/verify` | POST | 10 |
| `/auth/otp/resend` | POST | 10 |
| `/auth/password/forgot` | POST | 10 |
| `/auth/password/reset` | POST | 10 |
| `/auth/google` (initiation only) | GET | 30 |

All route limits default to a 300-second evaluation window and are individually configurable in `waf_rate_limits`. Google OAuth callbacks are not included in the initiation limit or challenge rule. State, replay, and PKCE checks remain application responsibilities.
- CloudFront does not cache dynamic pages or `/api/*`. The `/socket.io/*` behavior disables caching, forwards viewer headers/cookies/query strings, supports WebSocket upgrades, and routes to the ALB's Socket.IO target group. The target group is prepared, but it will return no healthy targets until the Socket.IO ECS service is implemented.
- `/_next/static/*` uses a private S3 origin with CloudFront Origin Access Control and a one-year immutable cache policy. After `npm run build` in `rydex/`, upload those files from PowerShell:

  ```powershell
  $assetBucket = terraform -chdir=infra output -raw frontend_assets_bucket_name
  aws s3 sync rydex/.next/static "s3://$assetBucket/_next/static" --cache-control "public,max-age=31536000,immutable"
  ```

  A frontend ECS service and ALB default route are still needed for dynamic Next.js pages; the current ALB default route targets Gateway. Likewise, the Socket.IO ALB target group and CloudFront behavior are ready, but its ECS service must be added before WebSocket connections can succeed.
- Choose NAT count, database/cache sizes, AZ count, environment, and backup settings for the intended availability and budget. The defaults use one NAT gateway and single-node Redis to reduce Dev cost; they are not a production high-availability profile.

## Jenkins integration

The Terraform names are consistent with the Jenkins pipeline defaults:

| Jenkins setting | Terraform value/output |
| --- | --- |
| `AWS_REGION` | `aws_region` input |
| `AWS_ACCOUNT_ID` | Account ID from AWS identity |
| `AUTH_ECR_REPOSITORY` | `<project>-<environment>-auth` |
| `GATEWAY_ECR_REPOSITORY` | `<project>-<environment>-gateway` |
| `AUTH_ECS_CLUSTER`, `GATEWAY_ECS_CLUSTER` | `ecs_cluster_name` |
| `AUTH_ECS_SERVICE` | `<project>-<environment>-auth` |
| `GATEWAY_ECS_SERVICE` | `<project>-<environment>-gateway` |
| `AUTH_TASK_FAMILY`, `GATEWAY_TASK_FAMILY` | `ecs_task_families` output |
| `AUTH_PRIVATE_SUBNET_IDS` | comma-separated `private_app_subnet_ids` |
| `AUTH_SECURITY_GROUP_IDS` | `ecs_security_group_id` |
| Jenkins agent security group | `jenkins_agent_security_group_id` |
| `AUTH_SMOKE_URL` | `http://auth.<environment>.rydex.local:5001/health` from the private Jenkins agent |
| `GATEWAY_SMOKE_URL` | `http://<alb_dns_name>/api/health` or HTTPS when a certificate is configured |
| Public application DNS | `route53_app_fqdn` output |
| Frontend static asset bucket | `frontend_assets_bucket_name` (when CloudFront is enabled) |
| Socket.IO ALB target group | `socket_target_group_arn` |

Attach the `jenkins_agent_instance_profile` to a private Jenkins agent EC2 instance. The role allows ECR publishing, ECS task registration/run/update, task-role passing, optional uploads to the private frontend asset bucket, and optional access to the configured state key prefix. It does not grant Terraform infrastructure-creation permissions; use a separately reviewed infrastructure role for Terraform plan/apply.

## Scope and rollout

Only Auth and Gateway have ECS task definitions, ECR repositories, and services in this Terraform root because they are the only repository components with Dockerfiles today. The other backend services, Next.js frontend, and Socket.IO server need container definitions, ports/health checks, IAM permissions, and task/service configuration before they can be deployed here. Jenkins hosting roles/profiles are created, but EC2 instances and Jenkins installation are deliberately external so the controller can be hardened and managed separately.

The generated PostgreSQL password and Secrets Manager secret values are stored in Terraform state. Protect the state bucket and restrict Terraform/Jenkins IAM access.

The current Auth connection URL uses the RDS master login so that the first database migration can run. Treat this as Dev-only. Before Production, provision a separate least-privilege Auth database login and secret, then update the migration task and app task definition to use it; the master credential must not be used by application tasks in Production.
