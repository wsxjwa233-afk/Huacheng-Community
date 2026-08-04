# Huating Social Server

Shared backend for `miniapp` and `admin-web`.

## Prerequisites

- Node.js 22+
- MySQL 8+
- Docker Desktop with Compose (optional)

## Local setup

```bash
copy .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run start:dev
```

Docker uses MySQL on port `3306`. For the existing local MySQL 8.3 instance used in this workspace, use:

```dotenv
DATABASE_URL="mysql://social:social@127.0.0.1:3307/social"
SHADOW_DATABASE_URL="mysql://social:social@127.0.0.1:3307/social_shadow"
```

When migration directory creation is restricted, `npm exec prisma db push` synchronizes the schema without generating a migration file.

- API: `http://localhost:3000/api`
- Swagger: `http://localhost:3000/docs`
- Health check: `http://localhost:3000/api/health`

Seed accounts:

- Admin: `admin` / `admin123`
- User: `demo-user` / `demo123`

The seed data is only for initializing a local database. Runtime reads and writes go through Prisma and MySQL.
