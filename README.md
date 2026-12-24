# Chem & Bio Pulse

Public intelligence dashboard and open JSON/RSS API for chemistry and biology breakthroughs, bottlenecks, and autonomous-lab opportunities.

The public site is branded **Chem & Bio Pulse**. The repository, npm package, and Vercel project remain `chem-bio-ai-pulse`. Core pulses include AI Chemistry & Materials, AI Biology & Drug Discovery, and Autonomous Labs, inside a broader Chemistry & Biology hub that also covers Bench & Synthetic Chemistry, Wet-Lab Biology & Assays, Computational Chem & Bio, and Pharma & Chemical Ops.

The site reads live data from an existing Neon Postgres database. It does not write to the database.

## Local development

```bash
npm install
cp .env.example .env.local
# set DATABASE_URL in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If `DATABASE_URL` is missing, catalog pages and list APIs still render with empty results so `next build` can succeed in CI. Slug-specific pulse pages, JSON endpoints, and RSS feeds return not found until the pulse catalog can be loaded.

Requires Node.js 20.9 or later.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes for live data | Neon Postgres connection string. A pooled URL is fine for this read-only app. |

The Vercel project `chem-bio-ai-pulse` already has `DATABASE_URL` configured.

## Scripts

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Web UI

- `/` — live counts, topic pulses, filterable signals feed, cluster preview
- `/pulses/[slug]` — one topic pulse. `top-20` shows the top 20 signals by relevance then date. `morning-brief` shows the latest 10 High/Medium signals.
- `/clusters` — opportunity clusters with member signals
- `/watchlist` — tracked X accounts grouped by pulse

## Open API

All JSON, RSS, and `llms.txt` responses include `Access-Control-Allow-Origin: *`.

- `GET /llms.txt` — agent guide
- `GET /api/v1/index.json` — API catalog and item schema
- `GET /api/v1/latest.json` — newest signals
- `GET /api/v1/pulses.json` — active pulses
- `GET /api/v1/pulses/[slug].json` — signals for one pulse
- `GET /api/v1/clusters.json` — opportunity clusters
- `GET /api/v1/all.json?q=&pulse=&relevance=` — up to 500 signals with optional filters
- `GET /feeds/all.xml` — RSS 2.0 for all signals
- `GET /feeds/[slug].xml` — RSS 2.0 for one pulse

## Vercel deployment

This repository is linked to the Vercel project `chem-bio-ai-pulse`. After merge, Vercel builds the Next.js app with the existing `DATABASE_URL` environment variable.

Do not commit `.env.local` or any live connection string.
