# StockShift Brain

## Purpose
This directory is the project memory for StockShift. It tracks product decisions, copied-source constraints, architecture, database schema, API contracts, tasks, and implementation progress.

## Current Product Truth
- Product name: StockShift.
- Product type: mobile-first SaaS for sales management, unit-based inventory, sales-rep shifts, offline sales, and end-of-day closeout.
- First use case: selling bags of rabbit feed with bag, half bag, and quarter bag units.
- Broader SaaS use case: rice, grains, farm inputs, food supply, retail stock, and other unit-based goods.
- Launch direction: mobile app first, with web/dashboard retained from the copied After Service architecture for admin and marketing surfaces.
- Main differentiator: mobile sales accountability with inventory confirmation, rebagging, offline queue, sync, and closeout review.

## Source Projects
- Web/API/dashboard base: `/Users/M1PRO/Documents/code/micro-startups/after-service`.
- Mobile app base: `/Users/M1PRO/Documents/code/halaal-coperative/apps/mobile`.
- New project path: `/Users/M1PRO/Documents/code/micro-startups/stockshift`.

## Active Rules
- Preserve source-project architecture.
- Use ports `4090`, `4091`, `4092`, and `4093`.
- Use local Postgres on `localhost:55409`.
- For database updates, use `bun run db:migrate` locally and `bun run db:push` only for production schema push; do not manually create migration files.
- Keep Brain tasks updated as progress is made.

## Copied Documentation Notice
Some copied Brain files from After Service may still exist. The active source of truth is this file plus the StockShift-specific files linked in `brain/PROJECT_INDEX.md`.
