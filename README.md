# VibeAny — Next.js 14 Multilingual SaaS Starter

English | [简体中文](./README.zh-CN.md)

A production-ready SaaS starter with localization, auth, one-time and subscription flows (via Creem), credits, AI image generation, marketing pages, and a dashboard. Clear layering and solid DX out of the box.

## Overview
- Localization: Next.js App Router + `next-intl` (`en`/`zh`/`es`)
- Auth & sessions: Supabase Auth (email/password + optional OAuth)
- Payments: Creem (validated). Hidden by default until configured.
- Credits: Usage-based with optional packages and expiry
- AI example: Image generation via DashScope (credits-based)
- Data: PostgreSQL + Drizzle ORM
- UI & theme: Tailwind CSS + shadcn/ui + dark/light
- Content & blog: MDX (`content/blog`) + Velite pipeline
- DX: TypeScript, ESLint, lightweight unit tests, handy scripts

Docs rules: see `docs/AGENTS.md` and `CLAUDE.md`.

## Tech Stack
- Framework: Next.js 14 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS, `@tailwindcss/typography`
- UI: shadcn/ui, Lucide icons
- Auth: Supabase Auth (SSR/client helpers)
- Database: PostgreSQL + Drizzle ORM
- Forms & validation: React Hook Form + Zod
- State: TanStack Query
- i18n: next-intl
- Analytics: Google Analytics / Microsoft Clarity (optional)

## Prerequisites
- Node.js 24.0.1 and npm 11.3.0 (see `.nvmrc`)
- PostgreSQL (local or hosted)
- Supabase project (auth & sessions)

## Getting Started
1) Install
```bash
npm install
```

2) Configure environment from `.env.example`
```bash
cp .env.example .env.local
```
Minimum:
```env
# Database (Drizzle)
DATABASE_URL=postgresql://user:password@localhost:5432/vibeany

# Supabase (Auth)
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# Public URLs
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Payments UI off by default
NEXT_PUBLIC_ENABLE_PAYMENTS=false
```

3) Initialize DB (pick one)
```bash
# Run .sql migrations (recommended)
npm run db:migrate

# Or Drizzle push
npm run db:push
```

4) Start dev
```bash
npm run dev
```
Open http://localhost:3000 (middleware prefixes with `/en`). You can also visit `/zh`, `/es`.

## Payments (Creem)
- Set provider (when ready): `PAYMENTS_PROVIDER=creem`
- Required env: `CREEM_API_KEY`, `CREEM_WEBHOOK_SECRET`
- Optional: `CREEM_API_BASE` (defaults to Creem API; sandbox supported)
- Product mapping (one-time packs / landing): `CREEM_PRODUCT_LANDING_BASIC`, `CREEM_PRODUCT_LANDING_PRO`, `CREEM_PRODUCT_CREDITS_SMALL|MEDIUM|LARGE`
- Subscriptions mapping: `CREEM_PRODUCT_STARTER_MONTHLY|ANNUAL`, `CREEM_PRODUCT_PRO_MONTHLY|ANNUAL`, `CREEM_PRODUCT_ENTERPRISE_MONTHLY|ANNUAL`
- Routes:
  - `POST /api/payments/webhook` — provider-normalized webhook (Creem supported)
  - `POST /api/payments/confirm` — verify return signature and upsert minimal state
- Toggle UI after config: set `NEXT_PUBLIC_ENABLE_PAYMENTS=true`

## AI Image Generation
- Provider: DashScope via unified adapter (`lib/media-providers`)
- API: `POST /api/generate-image` (requires login; consumes credits)
- Env: `DASHSCOPE_API_KEY`

Example:
```bash
curl -X POST http://localhost:3000/api/generate-image \
  -H "Content-Type: application/json" \
  -d '{"prompt":"a cozy coffee shop, warm light","size":"1024*1024","n":1}'
```

## i18n & Routing
- Config: `i18n/routing.ts`, `i18n/request.ts`
- Pages: `app/[locale]/...` (default `en`)
- Scripts:
  - `npm run i18n:validate` structure checks
  - `npm run i18n:coverage` coverage report
  - `npm run i18n:add <domain> <ns>` scaffold namespace
  - `npm run i18n:translate <file> <locale>` generate translation prompt

## Project Structure
```
app/
  [locale]/              # Localized pages (auth, dashboard, marketing, ...)
  api/                   # Server routes (payments, contact, generate-image, ...)
components/              # UI/marketing/payments components
content/                 # Blog content (MDX)
drizzle/                 # SQL migrations
i18n/                    # i18n config and scripts
lib/                     # Domain (db, supabase, stripe, creem, services, providers)
scripts/                 # Ops/tooling (migrations, webhook replay, blog manifest)
tests/                   # Lightweight unit tests (node + esbuild)
```

## Scripts
```bash
# Dev & build
npm run dev
npm run build
npm run start
npm run lint

# Unit tests
npm run test:unit

# Database
npm run db:migrate
npm run db:push
npm run db:studio

# Blog
npm run blog:manifest

# i18n
npm run i18n:validate
npm run i18n:coverage
npm run i18n:add <domain> <ns>
npm run i18n:translate <file> <locale>
```

## Deploy
- Vercel recommended. Configure:
  - `DATABASE_URL`
  - Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `NEXT_PUBLIC_SITE_URL`
- Optional analytics: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`

## License
MIT

## Acknowledgements
- shadcn/ui
- Drizzle ORM
- Supabase
- TanStack Query

—

Happy building! 🚀
