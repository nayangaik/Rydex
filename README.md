# Rydex Demo

> A vehicle booking platform organized as a monorepo, with a Next.js web app, Node.js services, and a realtime socket server.

## Project layout

```text
Rydex Demo/
├── .github/
│   └── workflows/
│       └── ci.yml                 # Pull request and main-branch checks
├── backend/
│   ├── admin-service/
│   ├── auth-service/
│   ├── booking-service/
│   ├── gateway/                   # API entry point
│   ├── location-service/
│   ├── notification-service/
│   ├── shared/
│   │   └── database/              # Shared database utilities
│   ├── user-service/
│   ├── vendor-service/
│   └── docker-compose.yml         # Local database services
├── Readme_Files/
│   └── README.md                  # Authentication documentation
├── rydex/                         # Next.js frontend
│   ├── prisma/                    # Schema and migrations
│   ├── public/                    # Static assets
│   ├── scripts/                   # Project scripts
│   └── src/
│       ├── app/                   # Routes and pages
│       ├── components/
│       ├── contexts/
│       ├── hooks/
│       ├── lib/
│       ├── redux/
│       ├── services/
│       └── types/
├── socketServer/                  # Socket.IO server
│   ├── lib/
│   ├── models/
│   └── test/
├── BRANCHING.md                   # Branch and pull request workflow
└── DEPLOYMENT.md                  # Deployment planning and requirements
```

## Delivery workflow

- **Branches and reviews:** See [BRANCHING.md](./BRANCHING.md) for the proposed GitHub Flow, pull request checks, and repository settings.
- **Auth/Gateway CI/CD:** Jenkins is the planned orchestrator. See [DEPLOYMENT.md](./DEPLOYMENT.md) for the service-specific pipeline stages, path filters, and AWS configuration still needed before deployment.
- **Continuous delivery:** See [DEPLOYMENT.md](./DEPLOYMENT.md). A production deployment workflow can be added after the hosting platform and runtime topology are selected.

## Working in this monorepo

Each application or service keeps its own `package.json` and dependencies. Install dependencies and run scripts from the relevant directory. Keep service-specific configuration beside that service, and commit `.env.example` templates only; local `.env` files contain machine-specific values and secrets.

```text
Frontend changes  → rydex/
API changes       → backend/<service>/
Realtime changes  → socketServer/
CI changes        → jenkins/Jenkinsfile
Workflow docs     → BRANCHING.md, DEPLOYMENT.md
```

## More documentation

- [Authentication guide](./Readme_Files/README.md)
- [Backend service notes](./backend/)
- [Frontend guide](./rydex/README.md)
- [Socket server guide](./socketServer/README.md)
