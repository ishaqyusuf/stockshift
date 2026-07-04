# Coding Standards

## Core Rules
- Preserve copied source architecture.
- Keep edits scoped and avoid unrelated formatting churn.
- Use `rg` for searching.
- Use Bun scripts from the root where possible.
- Do not start dev servers unless explicitly requested.

## Database Rule
- For Prisma database updates, use `bun run db:migrate` locally and `bun run db:push` for production.
- Do not manually create migration files.
- Update Brain database docs when schema changes.

## Mobile Rule
- Mobile is the primary launch surface.
- Keep Expo Router and Halaal mobile file-system patterns unless approved.
