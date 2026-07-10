# Cardano Atlas

Cardano Atlas is a production-grade ecosystem hub for Cardano discovery, live network context, roadmap tracking, governance visibility, tooling, and community project updates.

## Stack

- Next.js 15 App Router, React, TypeScript
- Tailwind CSS with local shadcn-style UI primitives
- Framer Motion, React Flow, Recharts, Lucide icons
- API routes for metrics, projects, tools, roadmap, governance, refresh, and submissions
- PostgreSQL/Supabase-ready schema with seeded local fallback
- Blockfrost and Koios adapters for live Cardano network snapshots

## Quick Start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`, or the alternate port printed by Next if 3000 is already in use.

## Environment

Copy `.env.example` to `.env.local` and fill values as needed.

```bash
BLOCKFROST_PROJECT_ID=
DATABASE_URL=
KOIOS_API_URL=https://api.koios.rest/api/v1
WALLET_SIGNATURE_REQUIRED=false
```

The app runs without keys by using the seeded repository. When `BLOCKFROST_PROJECT_ID` is configured, `/api/metrics` pulls live epoch, block, stake, and treasury context. Koios is used as a public fallback when reachable.

## Data Layer

Core models live in `src/lib/types.ts`.

Seeded data lives in `src/lib/data/seed.ts` and covers:

- Projects and dApps
- Developer/user tools
- Roadmap eras and upgrade tracks
- Governance proposals
- Network snapshot fallback

Durable storage is ready through `database/migrations/001_initial_schema.sql`. Apply it to Supabase or PostgreSQL, then set `DATABASE_URL`.

## APIs

- `GET /api/projects?q=&category=&status=&tag=&sort=`
- `GET /api/projects/:slug`
- `GET /api/tools?q=`
- `GET /api/metrics`
- `GET /api/roadmap`
- `GET /api/governance`
- `GET /api/feed`
- `POST /api/submissions`
- `POST /api/refresh`
- `GET /api/health`

API responses use envelopes with generated time, cache TTL, source, and confidence metadata.

## Assets

The hero background is a generated placeholder at `public/assets/cardano-atlas-hero.png`.

Asset constants live in `src/lib/assets.ts`.

TODO: Replace the hero image, logo path, and project logo folder with user-provided approved assets.

## Extension Guide

Add a project:

1. Add a record to `src/lib/data/seed.ts`, or insert into the `projects` table.
2. Include official links and tags.
3. Set metrics to `confidence: "seed"` unless backed by a provider.
4. Give the node a `map` position for the ecosystem canvas.

Add a live provider:

1. Create an adapter in `src/lib/integrations`.
2. Keep fetches timeout-bound through `fetchJson` or `fetchText`.
3. Merge provider results in `src/lib/data/repository.ts`.
4. Update `.env.example`.

Moderation and claims:

- `POST /api/submissions` validates input with Zod and rate limits by IP.
- Set `WALLET_SIGNATURE_REQUIRED=true` when claim/update requests should require a wallet signature.
- The wallet button uses CIP-30 detection and is ready to connect to Nami, Eternl, Lace, and other compatible wallets.

## Validation

```bash
pnpm test
pnpm build
```

The build is optimized for Vercel/Netlify-style deployment. Use provider environment variables for live data, and attach Supabase/PostgreSQL for durable community submissions and watchlists.
