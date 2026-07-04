# API Endpoints

## Purpose
Tracks current and planned StockShift API surfaces.

## Current tRPC Routers
- `business`: current business, business list, onboarding.
- `products`: list and create products with units and initial prices.
- `inventory`: movement list, delivery recording, rebagging.
- `shifts`: current shift, clock-in, opening inventory confirmation.
- `sales`: today list and sale creation.
- `closeouts`: closeout submission.
- `sync`: offline queue list and enqueue.
- `health`: API health.

## Current Hono Routes
- `GET /health`.
- `/api/trpc/*`.
- `/trpc/*`.
- `/api/auth/*`.
- `POST /api/onboarding`.

## Still Needed
- Admin closeout review endpoint.
- Price update endpoint with history.
- Staff invite and sales rep management endpoints.
- Subscription provider endpoints.
- Conflict resolution endpoint for offline sync.
