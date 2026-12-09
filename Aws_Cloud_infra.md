# Rydex AWS Cloud Infrastructure Blueprint

This document describes the target AWS deployment for the current repository layout. Terraform under `infra/` now implements the shared Dev foundation and ECS deployment resources for Auth and Gateway. Other service workloads in the diagram remain target architecture until their container definitions and deployment configuration are ready. The implementation uses ECS on Fargate and keeps the database and cache in isolated private data subnets.

## Repository components mapped to AWS

| Repository area | AWS workload |
| --- | --- |
| `rydex/` | Next.js frontend service |
| `backend/gateway/` | API gateway service |
| `backend/*-service/` | Auth, user, vendor, booking, location, notification, and admin services |
| `socketServer/` | Socket.IO realtime service |
| `infra/` | Terraform root/module definitions for the AWS resources below |
| `jenkins/` | Jenkins pipeline that builds images and deploys infrastructure/services |

The diagram intentionally does not include a pricing service because there is no corresponding service directory in the current repository structure. The Terraform baseline provisions PostgreSQL and Redis for Dev. Confirm service-specific database ownership, schema/user permissions, and production sizing before using this baseline for production.

## AWS target architecture

```mermaid
flowchart TB
    USERS["Rydex users: browser and mobile"]
    DNS["Route 53 hosted zone"]

    subgraph EDGE["Edge and public entry points"]
        CF["CloudFront distribution<br/>TLS via ACM; static/cache policy"]
        WAF["AWS WAF web ACL<br/>managed rules, rate limits"]
        SHIELD["AWS Shield Standard"]
        ALB["Public Application Load Balancer<br/>HTTPS listener; health checks"]
        CERT["ACM certificate<br/>in the CloudFront/ALB required region"]
    end

    subgraph AWS["AWS account and selected region"]
        subgraph VPC["Rydex VPC across at least two Availability Zones"]
            IGW["Internet Gateway"]
            subgraph PUB["Public subnets: AZ-A and AZ-B"]
                ALB
                NAT["NAT Gateway per AZ<br/>or approved egress design"]
            end

            subgraph APP["Private application subnets: AZ-A and AZ-B"]
                subgraph ECS["ECS cluster: Fargate services"]
                    WEB["Next.js frontend<br/>rydex/"]
                    NGINX["Optional NGINX reverse proxy<br/>only if app routing requires it"]
                    GW["Backend API gateway<br/>backend/gateway/"]
                    AUTH["Auth service"]
                    USER["User service"]
                    VENDOR["Vendor service"]
                    BOOKING["Booking service"]
                    LOCATION["Location service"]
                    NOTIFY["Notification service"]
                    ADMIN["Admin service"]
                    SOCKET["Socket.IO service<br/>socketServer/"]
                end
                DISCOVERY["AWS Cloud Map<br/>private service discovery"]
                QUEUE["SQS queues and dead-letter queues<br/>async work where required"]
                EVENTS["EventBridge event bus<br/>domain events where required"]
            end

            subgraph DATA["Isolated private data subnets: AZ-A and AZ-B"]
                DB["Amazon RDS PostgreSQL<br/>Multi-AZ, private, encrypted, backups"]
                REDIS["ElastiCache Redis<br/>private replication group"]
            end

            subgraph CICDNET["Private CI/CD connectivity"]
                JENKINS["Jenkins controller / agent<br/>prefer managed or isolated host"]
            end

            VPCE["VPC endpoints where supported<br/>ECR, S3, CloudWatch Logs, Secrets Manager"]
        end

        subgraph PLATFORM["AWS platform and account services"]
            ECR["ECR repositories<br/>immutable image tags / scan"]
            SECRETS["Secrets Manager<br/>app secrets and DB credentials"]
            KMS["KMS customer-managed keys<br/>data and secret encryption"]
            LOGS["CloudWatch Logs and metrics<br/>alarms, dashboards, alarms"]
            S3["S3 buckets<br/>assets, uploads, logs, backups as needed"]
            IAM["IAM task roles and deploy role<br/>least privilege"]
            AUDIT["CloudTrail and AWS Config<br/>account audit and drift visibility"]
            PARAM["SSM Parameter Store<br/>non-secret configuration"]
        end
    end

    USERS --> DNS --> CF
    SHIELD -. protects .-> CF
    CF --> WAF --> ALB
    CERT -. TLS .-> CF
    CERT -. TLS .-> ALB
    IGW --- ALB
    ALB --> WEB
    ALB --> GW
    ALB --> SOCKET
    WEB -->|"HTTPS API calls"| GW
    GW --> DISCOVERY
    DISCOVERY -. routes .-> AUTH
    DISCOVERY -. routes .-> USER
    DISCOVERY -. routes .-> VENDOR
    DISCOVERY -. routes .-> BOOKING
    DISCOVERY -. routes .-> LOCATION
    DISCOVERY -. routes .-> NOTIFY
    DISCOVERY -. routes .-> ADMIN
    GW --> AUTH
    GW --> USER
    GW --> VENDOR
    GW --> BOOKING
    GW --> LOCATION
    GW --> NOTIFY
    GW --> ADMIN
    USERS -->|"WSS realtime connection"| CF
    CF -->|"WebSocket forwarding"| ALB
    SOCKET --> REDIS
    BOOKING -->|"booking/realtime events"| EVENTS
    LOCATION -->|"location/realtime events"| EVENTS
    EVENTS --> SOCKET
    BOOKING --> QUEUE
    QUEUE --> NOTIFY
    AUTH --> DB
    USER --> DB
    VENDOR --> DB
    BOOKING --> DB
    LOCATION --> DB
    ADMIN --> DB
    NOTIFY --> DB
    ECS -->|"outbound dependency access"| NAT
    ECS -. image pulls .-> ECR
    ECS -. secrets at runtime .-> SECRETS
    ECS -. configuration .-> PARAM
    ECS -. task logs and metrics .-> LOGS
    ECS -. task permissions .-> IAM
    DB -. encryption .-> KMS
    REDIS -. encryption .-> KMS
    SECRETS -. encryption .-> KMS
    ECS --> VPCE
    VPCE --> ECR
    VPCE --> S3
    VPCE --> LOGS
    VPCE --> SECRETS
    JENKINS --> ECR
    JENKINS -->|"Terraform plan/apply and ECS deploy"| ECS
    JENKINS -. deploy credentials via .-> IAM
    S3 -->|"uploads/assets access via scoped policy"| WEB
    AUDIT -. observes .-> AWS
```

## Network and security boundaries

- Place the ALB in public subnets in at least two Availability Zones. Put ECS tasks, RDS, and Redis in private subnets; put RDS and Redis in separate isolated data subnets with no direct internet route.
- Use security groups as workload boundaries: internet to ALB on 443; ALB only to service target ports; services only to required service, database, cache, and queue endpoints. Do not expose task, database, Redis, or Jenkins administration ports to the internet.
- Use private task egress through NAT or VPC endpoints. Keep public IP assignment disabled for ECS tasks. Choose NAT Gateway count based on availability and cost requirements.
- Terminate HTTPS at CloudFront and the ALB as appropriate. CloudFront-to-ALB origin access should be restricted (for example, with a secret origin header plus ALB/WAF controls); do not treat a secret header as the sole security control.
- Use task execution roles for image pulls/log delivery and per-service task roles for application permissions. Do not place long-lived AWS keys in Jenkins or application environment files.
- Store credentials in Secrets Manager, encrypt data and logs with KMS where required, enable RDS backups and deletion protection for production, and avoid logging credentials or personal data.

## Runtime, data, and realtime behavior

- Run each independently deployable frontend, gateway, backend service, and Socket.IO workload as its own ECS service/task definition. Set CPU/memory, desired count, health check, deployment limits, and autoscaling per workload.
- Route public HTTP/API paths through the ALB to the appropriate services. Keep internal microservice calls on private service discovery. The optional NGINX tier is omitted from the critical path unless the existing application requires it; the ALB can route directly to the gateway and frontend.
- Configure CloudFront to forward WebSocket upgrade headers and use suitable cache policies for realtime routes. Ensure ALB idle timeout, Socket.IO ping interval/timeout, and client reconnect behavior are compatible.
- Socket.IO replicas need a shared adapter such as Redis for cross-task broadcasts when more than one replica is active. Keep Redis private, authenticated, encrypted in transit/at rest where supported, and size/monitor it for connection and pub/sub load.
- Use SQS with dead-letter queues for retryable asynchronous work such as notifications. Use EventBridge only for events that benefit from event routing; neither queue nor event bus is required until the application has those flows implemented.
- The diagram shows a shared PostgreSQL instance only as a starting shape. Confirm the services' actual database engine, schemas, ownership, migration strategy, and connection pooling before provisioning. Prefer separate databases/schemas and credentials per service where practical.
- Serve user uploads from private S3 buckets using short-lived presigned URLs or a controlled upload API. Keep frontend build assets and user uploads in separate buckets/policies where their access patterns differ.

## CI/CD flow

The Jenkins hosting layout for this project is a controller in a restricted public ingress subnet (or behind a private administrative access path) and a build agent in a private subnet. Expose only the webhook endpoint through an HTTPS reverse proxy/ALB with source restrictions and Jenkins webhook authentication; keep the Jenkins UI behind VPN/SSM or an allowlisted administrative route. Prefer agents that initiate their connection to the controller so the private agent needs no inbound public access. The agent requires Docker, Node.js, Terraform, AWS CLI, `jq`, and `curl`.

Give the build agent an instance profile / workload role for ECR push, ECS task-definition registration/service update, Terraform state access, Secrets Manager reads only when a specific deployment step requires them, and CloudWatch log delivery. Split infrastructure apply permissions from normal application deploy permissions when possible. Use an S3 state bucket with versioning, encryption, public access blocked, and a lock mechanism. Do not put AWS access keys in Jenkins jobs or source files.

The Jenkins multibranch dispatcher selects frontend, Auth, Gateway, user, booking, vendor, location, notification, admin, Socket.IO, and infrastructure checks from changed paths. Reusable mapping, Node, disposable PostgreSQL, and Terraform checks are in the Jenkins Shared Library under `vars/`; setup instructions are in `jenkins/SHARED_LIBRARY_SETUP.md`. PR jobs validate and scan local images without ECR or ECS credentials. Main-branch Auth/Gateway changes can publish immutable images and deploy only affected services to Dev. Auth runs a one-off Fargate Prisma migration task from the new task definition before updating its service. The frontend runs lint/build, Socket.IO runs its available tests, and the other backend components run the checks currently available; only Auth and Gateway have Dockerfiles and ECS release configuration. Set `AWS_REGION`, `AWS_ACCOUNT_ID`, Auth/Gateway ECR repository / ECS cluster / ECS service / task family / container name, `AUTH_PRIVATE_SUBNET_IDS`, `AUTH_SECURITY_GROUP_IDS`, `AUTH_SMOKE_URL`, and `GATEWAY_SMOKE_URL` in Jenkins. Agents need Docker, Node.js 22, Terraform, AWS CLI, `jq`, `curl`, Trivy, and permission to run disposable PostgreSQL containers. Terraform provisions the implemented Dev foundation and Auth/Gateway resources described in [infra/README.md](infra/README.md); Production promotion is not implemented.

```mermaid
flowchart TD
    DEV["Developer"] -->|"Push branch / open or update PR / merge to main"| GH["GitHub monorepo"]
    GH --> WH["GitHub webhook"] --> JC["Jenkins controller"]
    JC --> DISC["Multibranch pipeline discovery"] --> CO["Checkout exact commit"]
    CO --> DIFF["Git diff and changed-path detection"] --> MAP["Component and shared-dependency map"]
    MAP --> WEB["Frontend CI: rydex/"]
    MAP --> AUTH["Auth CI: backend/auth-service/"]
    MAP --> GW["Gateway CI: backend/gateway/"]
    MAP --> USER["User CI: backend/user-service/"]
    MAP --> BOOK["Booking CI: backend/booking-service/"]
    MAP --> VENDOR["Vendor CI: backend/vendor-service/"]
    MAP --> LOCATION["Location CI: backend/location-service/"]
    MAP --> NOTIFY["Notification CI: backend/notification-service/"]
    MAP --> ADMIN["Admin CI: backend/admin-service/"]
    MAP --> SOCKET["Socket CI: socketServer/"]
    MAP --> INFRA["Terraform validation: infra/"]
    LIB["Jenkins Shared Library: vars/"] -.-> WEB
    LIB -.-> AUTH
    LIB -.-> GW
    LIB -.-> USER
    LIB -.-> BOOK
    LIB -.-> VENDOR
    LIB -.-> LOCATION
    LIB -.-> NOTIFY
    LIB -.-> ADMIN
    LIB -.-> SOCKET
    LIB -.-> INFRA
    AUTH -->|"Current image publish and ECS deploy"| ECR["ECR / ECS"]
    GW -->|"Current image publish and ECS deploy"| ECR
```

Use separate AWS accounts or isolated environments for development, staging, and production. Pin Terraform/provider versions, keep state in a versioned and encrypted S3 backend with locking, and review plans before production applies. Run Jenkins on a private, hardened host or use an approved managed CI runner; expose its UI only through a restricted administrative path. Grant the deployment identity only the permissions needed for the target environment.

## Implementation notes

The Terraform baseline is configured through `infra/terraform.tfvars`; setup, state bootstrap, prerequisites, outputs, and current service scope are documented in [infra/README.md](infra/README.md). Before applying it, provide Route 53 zone/hostname values if DNS is required, ACM certificates for HTTPS/custom CloudFront names, the Auth runtime secret, region, environment, and desired network/database sizing. Do not apply it to production until service-specific database credentials, production secrets, Jenkins hosting, full-service container definitions, and environment isolation have been completed. Keep environment-specific values in ignored tfvars/backend files and secret values out of version control.
