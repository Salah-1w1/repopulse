# RepoPulse

RepoPulse is a local-first skeleton for exploring GitHub Actions workflow health. This milestone provides the workspace, database contract, service health endpoint, and client shell. Workflow fetching, rerun analysis, metrics, fixtures, scheduling, webhooks, and queues are deferred to later milestones.

## Quickstart

Requirements: Node.js 22+, npm, Docker Compose.

```sh
docker compose up -d postgres
npm install
Copy-Item apps/api/.env.example apps/api/.env # PowerShell; use cp on macOS/Linux
npm run db:generate
npm run db:migrate
npm run dev -w @repopulse/api
```

In another terminal run `npm run dev -w @repopulse/web`. API health/readiness: `http://localhost:3000/api/v1/health`; Vite: `http://localhost:5173`.

Prisma stores provider IDs as PostgreSQL/Prisma `BigInt`. Shared transport DTOs represent IDs as decimal strings because JSON cannot serialize JavaScript BigInt directly. Provider parsing and lossless ID validation are defined as a boundary contract; no provider integration is implemented in M1.
