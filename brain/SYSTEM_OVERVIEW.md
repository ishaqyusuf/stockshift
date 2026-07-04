# StockShift System Overview

## Purpose
High-level map of the StockShift system.

## Apps
- `apps/website`: copied from After Service; public marketing/signup surface.
- `apps/dashboard`: copied from After Service; admin, owner, reports, billing, and operations dashboard.
- `apps/api`: copied from After Service; Hono/tRPC-style API entrypoint and backend routes.
- `apps/mobile`: copied from Halaal Cooperative; Expo mobile app for sales reps and mobile-first operations.

## Packages
- `packages/db`: Prisma/Postgres schema and generated client.
- `packages/auth`: auth integration and trusted origins.
- `packages/ui`: shared web UI components.
- `packages/utils`: URL/env helpers and shared utilities.
- `packages/events`, `packages/jobs`, `packages/notifications`, `packages/whatsapp`, `packages/plans`: retained from After Service for later adaptation.

## Ports
- Website: `4090`.
- Dashboard: `4091`.
- API: `4092`.
- Mobile Expo: `4093`.
- Local Postgres host port: `55409`.

## Database
Postgres is defined in `compose.yaml` with database/user/password `stockshift`. Prisma schema lives at `packages/db/prisma/schema.prisma`.
