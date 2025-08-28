# E-commerce Monorepo Starter (Local + Global Ready)

This is a **Turborepo** monorepo starter for a local+global e‑commerce web app.

## Apps
- `apps/web` – Next.js 14 storefront
- `apps/admin` – Next.js 14 admin dashboard
- `apps/api` – NestJS API server

## Packages
- `packages/db` – Prisma schema & client
- `packages/ui` – Shared UI components
- `packages/config` – Shared config/env/constants

## Quickstart
```bash
# 1) Install pnpm if you don't have it
#    https://pnpm.io/installation

# 2) Install dependencies
pnpm install

# 3) Setup environment variables
cp .env.example .env

# 4) Prepare database (PostgreSQL)
pnpm db:push      # pushes Prisma schema

# 5) Run apps (in separate terminals)
pnpm dev:web
pnpm dev:admin
pnpm dev:api
```

## Notes
- Payments: Slots for **KBZPay/Wave** (local) and **Stripe/PayPal** (global) are stubbed in `apps/api`.
- i18n: Basic EN/MM wiring in `apps/web` via simple util (can swap to next-intl).
- Multi-currency: Basic display logic (USD/MMK) with placeholder rates.
- This is a **starter**; harden security, validations, and production configs before launch.
