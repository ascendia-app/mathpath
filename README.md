# P3 Diagnosis Engine

A production-ready Cambridge International A-Level Mathematics 9709 Pure Mathematics 3 exam intelligence platform. The application does not solve questions; it teaches pattern recognition, examiner thinking, hidden structures, concept identification, and exam strategy.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS with shadcn-style UI primitives
- Server Actions and React Server Components
- OpenAI structured outputs
- Prisma with PostgreSQL
- Zod validation
- Upstash Redis rate limiting
- next-themes dark mode
- Framer Motion animations
- Vercel deployment

## Features

- Question diagnosis with structured examiner-style analysis
- Similar question generation with increasing difficulty and no solutions
- Weakness analysis comparing a question with a student solution
- Searchable, filterable, paginated question library
- Searchable trigger flashcards
- Rapid recognition training mode with a 15-second timer and local score tracking
- Theme preferences and deployment health guidance

## Local setup

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

## Required environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL database connection string |
| `OPENAI_API_KEY` | OpenAI API key |
| `OPENAI_MODEL` | Optional model override, defaults to `gpt-4.1-mini` |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token |
| `NEXT_PUBLIC_APP_URL` | Canonical app URL for metadata |

If Upstash variables are absent in local development, rate limiting fails open so the UI remains testable. Production deployments should set both Upstash variables.

## Database

Generate Prisma Client:

```bash
npm run db:generate
```

Apply migrations in production:

```bash
npm run db:migrate
```

Push schema in local development:

```bash
npm run db:push
```

Seed library and trigger data:

```bash
npm run db:seed
```

## Verification

```bash
npm run lint
npm run typecheck
npm run prisma:validate
npm run build
```

## Vercel deployment

1. Create a PostgreSQL database and set `DATABASE_URL` in Vercel.
2. Create an OpenAI API key and set `OPENAI_API_KEY`.
3. Create an Upstash Redis database and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
4. Deploy the repository to Vercel.
5. Run `npm run db:migrate && npm run db:seed` from a trusted environment connected to the production database.

The included `vercel.json` runs the production build and expects migrations to be applied before or immediately after deployment.
