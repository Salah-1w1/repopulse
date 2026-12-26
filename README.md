# RepoPulse

RepoPulse is a local-first skeleton for exploring GitHub Actions workflow health. Milestone 1 provides the npm workspace, shared contracts, Prisma schema and migration, Docker Compose PostgreSQL service, API health endpoint, and React client shell. Workflow fetching, rerun analysis, metrics, fixtures, scheduling, webhooks, and queues are deferred to later milestones.

## Quickstart

Requirements: Node.js 22+, npm, Docker Compose.

```sh
docker compose up -d postgres
npm ci
Copy-Item apps/api/.env.example apps/api/.env # PowerShell; use cp on macOS/Linux
npm run db:generate
npm run db:migrate
npm run dev -w @repopulse/api
```

In another terminal run `npm run dev -w @repopulse/web`. API health/readiness: `http://localhost:3000/api/v1/health` (runs `SELECT 1` against PostgreSQL); Vite: `http://localhost:5173`.

## Checks

Run the same checks as CI:

```sh
npm run db:generate
npm run db:migrate
npm run lint
npm run format
npm run typecheck
npm test
npm run build
```

CI starts a PostgreSQL 16 service, applies the committed migration with `npm run db:migrate`, runs every check above, then smoke-tests the built API health endpoint and web shell. `npm run db:migrate` requires `DATABASE_URL` in the environment or `apps/api/.env`.

## Provider ID contract

Prisma stores provider IDs as PostgreSQL/Prisma `BigInt`. Shared transport DTOs represent IDs as decimal strings because JSON cannot serialize JavaScript `BigInt` directly. `parseProviderId` accepts only canonical nonnegative decimal strings from a lossless JSON parser, rejects JavaScript number inputs (including already-rounded values) and malformed strings before conversion, and `providerIdToBigInt` performs the explicit `BigInt` conversion. No GitHub provider integration, API fetching, or write action is implemented in M1.
