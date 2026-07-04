# Architecture

## Purpose
Records the architecture rules for StockShift.

## Source Architecture
- Preserve After Service monorepo structure for web/API/dashboard/packages.
- Preserve Halaal Cooperative Expo app structure for mobile.
- Do not merge mobile into a new pattern unless approved.

## Runtime Shape
- Mobile app talks to API for business data and sync.
- API owns database writes and sync conflict resolution.
- Dashboard provides admin and owner operations.
- Website handles public marketing and signup.

## Data Architecture
- Treat stock-changing actions as immutable inventory movements.
- Keep product units and conversion factors explicit.
- Keep product price history immutable.
- Keep shift opening counts and closeout counts separate from calculated inventory.
- Store offline queue items with idempotency keys.

## Non-Negotiables
- Use `db:migrate` for local migrations and `db:push` for production schema push.
- Do not manually create migration files.
- Keep Brain updated for meaningful changes.
