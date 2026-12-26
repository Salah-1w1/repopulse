# RepoPulse

Local-first GitHub Actions insights skeleton.

## Quickstart

Requires Node.js 22+, npm, and Docker Compose.

```sh
docker compose up -d postgres
npm install
cp apps/api/.env.example apps/api/.env
npm run db:generate
npm run db:migrate
```

Milestone 1 establishes contracts, persistence, and service skeleton. Workflow fetching, metrics, and fixtures are out of scope.
