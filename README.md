# Kolkata Kitchen

A full-stack Next.js starter web app based on the repository plan.

## Features included

- Next.js App Router frontend
- API routes for health and menu item CRUD (create + list + update + delete)
- PostgreSQL data model using Prisma + checked-in migration
- Zod request validation
- Docker Compose for local Postgres and production-like deployment
- TypeScript + ESLint + Vitest baseline

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy env vars:

   ```bash
   cp .env.example .env
   ```

3. Start Postgres:

   ```bash
   docker compose up -d
   ```

4. Generate Prisma client and run migration:

   ```bash
   npm run prisma:generate
   npx prisma migrate dev
   ```

5. Start dev server:

   ```bash
   npm run dev
   ```

Open `http://localhost:3000`.

## Deploy

### Local production deployment via Docker

```bash
npm run deploy:local
```

Then open `http://localhost:3000`.

### Vercel deployment

1. Create a managed Postgres database and set `DATABASE_URL` in Vercel project env vars.
2. Connect this repo to Vercel.
3. Build command: `npm run build`
4. Install command: `npm install`
5. Run post-deploy migration command: `npm run prisma:migrate:deploy`

## Checks

```bash
npm run lint
npm run typecheck
npm run test
```
