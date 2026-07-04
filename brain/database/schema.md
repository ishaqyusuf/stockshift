# Database Schema

## Purpose
Documents the StockShift Prisma schema.

## Current Schema File
`packages/db/prisma/schema.prisma`

## Core Models
- `User`, `Session`, `Account`, `Verification`: auth identity.
- `Business`: SaaS business/account workspace.
- `BusinessMembership`, `BusinessInvite`: roles and staff access.
- `Product`: sellable stock item.
- `ProductUnit`: unit definitions and base-unit conversion.
- `ProductPrice`: price history per product/unit.
- `InventoryMovement`: immutable stock ledger.
- `Shift`: sales-rep work session.
- `ShiftInventoryCount`: opening inventory confirmation.
- `Sale`, `SaleLine`, `SalePayment`: sales and payments.
- `Closeout`, `CloseoutInventoryCount`: end-of-day reconciliation.
- `SyncQueueItem`: offline queue and conflict state.
- `Subscription`, `BillingEvent`: SaaS billing.

## Unit Model
Each product has a base unit and derived units. Example:
- Bag: conversion `1.0`.
- Half bag: conversion `0.5`.
- Quarter bag: conversion `0.25`.

## Stock Model
Stock-changing actions create `InventoryMovement` rows. Expected stock is derived from movement totals; opening and closeout counts are stored separately for audit.
