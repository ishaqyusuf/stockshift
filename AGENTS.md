# StockShift Agent Instructions

## Brain Protocol

`brain/` is the project memory and source of truth for product direction, architecture, tasks, database, API, and implementation state. Treat Brain documentation as part of the definition of done for every meaningful change.

Before starting work:

- Read the relevant Brain files for the task. Start with `brain/BRAIN.md`, `brain/SYSTEM_OVERVIEW.md`, `brain/system/overview.md`, `brain/system/architecture.md`, `brain/engineering/ai-rules.md`, `brain/engineering/coding-standards.md`, and `brain/tasks/in-progress.md`.
- For feature, product, marketing, pricing, or research work, also read the matching file under `brain/features/`, `brain/product/`, `brain/marketing/`, or `brain/research/`.
- For API, auth, permission, database, or migration work, read the matching files under `brain/api/` and `brain/database/`.

After code changes:

- Run a Brain documentation impact check before finishing.
- Update `brain/database/schema.md`, `brain/database/relationships.md`, or `brain/database/migrations.md` for database changes.
- For Prisma database updates, use root `bun run db:migrate` for local migration and `bun run db:push` for production push. Do not manually create migration files.
- Update `brain/api/endpoints.md`, `brain/api/contracts.md`, or `brain/api/permissions.md` for API, contract, auth, or permission changes.
- Update or create `brain/features/<feature>.md` for feature behavior changes.
- Add an ADR under `brain/decisions/` for durable architecture, product, integration, or implementation decisions.
- Update `brain/tasks/backlog.md`, `brain/tasks/in-progress.md`, `brain/tasks/done.md`, or `brain/tasks/roadmap.md` when task state changes.

Final responses must include the Brain files updated, or `No Brain documentation updates required` with a short rationale.

## Project Commands

- Package manager: `bun`.
- Local ports: website `4090`, dashboard `4091`, API `4092`, mobile Expo `4093`.
- Local database: Postgres via `compose.yaml`, exposed on `localhost:55409`.
- Start local Postgres with `bun run db:start`.
- Run local migrations with `bun run db:migrate`.
- Push production schema with `bun run db:push`.
- Start website work with `bun run dev:website`.
- Start dashboard work with `bun run dev:dashboard`.
- Start API work with `bun run dev:api`.
- Start mobile work with `bun run dev:mobile`.
- Prefer portless scripts when debugging auth, callback, or generated links.

## Product And UI Rules

- The product brand is `StockShift`.
- The code package namespace is `@stockshift/*`.
- The product is mobile-first. Web/dashboard exists, but mobile sales-rep workflows lead the MVP.
- Preserve the copied After Service monorepo architecture and file-system patterns.
- Preserve the copied Halaal Cooperative mobile app architecture and file-system patterns.
- Do not drift into a new framework or folder layout unless explicitly approved.
- Do not edit real secrets into `.env*` files.
