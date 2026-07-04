# Database Relationships

## Business
`Business` owns products, memberships, sales, shifts, inventory movements, closeouts, subscriptions, and sync queue items.

## Product And Units
`Product` has many `ProductUnit` records. Sales and inventory movements point to the exact unit used.

## Price History
`ProductPrice` belongs to a product and unit. Sales copy the unit price at sale time so historical totals do not change after price edits.

## Inventory
`InventoryMovement` links to business, product, optional unit, optional shift, and optional sale line.

## Shifts
`Shift` belongs to a business and sales rep. It owns opening counts, sales, inventory movements, and one closeout.

## Offline Sync
`SyncQueueItem` belongs to a business and optionally a user/device. It stores idempotency keys, payload JSON, sync status, and conflict status.
