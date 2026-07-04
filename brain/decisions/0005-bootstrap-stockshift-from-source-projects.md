# ADR 0005: Bootstrap StockShift From After Service And Halaal Mobile

## Status
Accepted.

## Context
StockShift needs to move quickly while preserving proven local architecture. The user requested copying the After Service web/API/dashboard codebase and the Halaal Cooperative mobile app.

## Decision
- Copy After Service into `/Users/M1PRO/Documents/code/micro-startups/stockshift`.
- Copy Halaal Cooperative `apps/mobile` into `apps/mobile`.
- Rename package namespace to `@stockshift/*`.
- Use 409X app ports.
- Use an independent local Postgres database on `localhost:55409`.
- Keep architecture and file-system design from copied projects.

## Consequences
- Some copied domain code remains and must be reshaped incrementally.
- Active Brain docs identify StockShift truth where copied docs are stale.
- API/mobile/dashboard must be adapted one module at a time.
