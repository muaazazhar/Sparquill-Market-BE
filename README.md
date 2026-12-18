# Sparquill Market Backend

NestJS API for **Sparquill Market**, the Sparquill mobile-first storefront.

## Stack

- NestJS 11 + TypeScript
- TypeORM + PostgreSQL
- JWT auth, email verification, password reset
- Google OAuth
- Nodemailer / Brevo for transactional email
- Docker Compose ready

## Features

- Auth (register, login, verify email, forgot/reset password, Google OAuth)
- Users (customer + admin roles)
- Categories and products (with images and discounts)
- Orders (catalog + custom), payment settings (bank / wallet)
- Demo seed for local demos

## Quick start

### 1. Prerequisites

- Node.js 20+
- PostgreSQL 16 (Docker recommended)

### 2. Install

```bash
cp .env.example .env
# Set DB_PASSWORD, ADMIN_PASSWORD, and mail/OAuth secrets as needed
npm install
```

### 3. Database

Default database name is `store_db` (product name is Sparquill Market; DB name stays `store_db` for Docker Compose compatibility).

Start Postgres with Compose:

```bash
docker compose up -d db
```

Or point `.env` at any local Postgres instance:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=store_db
DB_SSLMODE=disable
```

Use `DB_SSLMODE=require` for hosted Postgres (Neon, Railway, etc.).

### 4. Migrations

```bash
npm run migration:run
```

### 5. Seeds

```bash
# Full demo catalog + admin + customer
npm run seed:demo

# Admin only (requires ADMIN_EMAIL, ADMIN_USERNAME, ADMIN_PASSWORD in .env)
npm run seed:admin
```

### 6. Run API

```bash
npm run start:dev
```

- API: http://localhost:4020/api (default `PORT=4020`, `API_PREFIX=api`)

## Demo accounts (after `seed:demo`)

| Role | Email | Password |
|------|-------|----------|
| Admin | `ADMIN_EMAIL` from `.env` (default `admin@store.com`) | `ADMIN_PASSWORD` (default `admin123`) |
| Customer | customer@store.com | customer123 |

## Scripts

| Script | Description |
|--------|-------------|
| `npm run start:dev` | Dev server with watch |
| `npm run build` | Production build |
| `npm run start:prod` | Run compiled app |
| `npm run migration:run` | Apply TypeORM migrations |
| `npm run migration:revert` | Revert last migration |
| `npm run seed:demo` | Seed demo catalog + users |
| `npm run seed:admin` | Upsert admin from env |

## Environment

See `.env.example`. Important keys:

- `DB_*` — Postgres connection (`DB_NAME=store_db`, local `DB_SSLMODE=disable`)
- `PORT` — API port (default `4020`)
- `API_PREFIX` — global route prefix (default `api`)
- `CORS_ORIGINS` — comma-separated frontend origins
- `ADMIN_*` — admin seed credentials
- `BREVO_*` / `SMTP_*` — transactional email
- `GOOGLE_*` — OAuth (optional)

## Docker

```bash
docker compose up -d --build
```

Compose starts Postgres as `store_db` and the API container on port `3000` (container) when using the full stack. Local `npm run start:dev` still uses `PORT` from `.env` (typically `4020`).

## Project structure

```
src/
  auth/              # login, register, OAuth, verification
  categories/        # category CRUD
  products/          # product catalog
  orders/            # checkout and order management
  users/             # user profiles
  payment-settings/  # bank / wallet settings
  database/          # TypeORM data source, migrations, seeds
  entities/          # TypeORM entities
  common/            # filters, guards, interceptors, logging
```

## License

UNLICENSED (private Sparquill project)
