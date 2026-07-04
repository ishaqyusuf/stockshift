# Database Migrations

## Rule
Database update commands:

```sh
# Local development only
bun run db:migrate

# Production schema push only, after .env.production has the real DATABASE_URL
bun run db:push
```

- `db:migrate` is the local migration command.
- `db:push` is the production push command.
- Do not manually create Prisma migration files.

## Local Database
- Start Postgres with `bun run db:start`.
- Local URL is `postgresql://stockshift:stockshift@localhost:55409/stockshift`.

## Current State
- Copied After Service migrations were removed from the new StockShift repo.
- Local migration `20260704132751_nit_stockshift_schema` was created by `bun run db:migrate` and applied to local Postgres.
- Production `bun run db:push` is pending until a real production `DATABASE_URL` replaces the placeholder in `.env.production`.
