# API Contracts

## Mobile-First Contract Requirements
- Every offline-capable write must include an idempotency key.
- Mobile queue payloads should be shaped for `sync.queue` with `actionType`, `entityType`, optional `entityId`, `deviceId`, `idempotencyKey`, and `payloadJson`.
- Mobile replay should retry queued or failed records, set in-flight records to syncing, and persist synced, failed, or conflict outcomes locally.
- API sync status updates are recorded through `sync.updateStatus` by idempotency key with `queued`, `syncing`, `synced`, `failed`, or `conflict`.
- Admin sync review uses filtered `sync.list` plus `sync.resolveConflict` for conflict resolution.
- Sales writes must include product, unit, quantity, unit price, payment method, and local timestamp.
- Inventory writes must include movement type, product, unit, quantity, base quantity, actor, and timestamp.
- Sync responses must distinguish synced, failed, and conflict states.

## Admin Contract Requirements
- Closeout review must expose expected stock, confirmed stock, variance, expected cash, confirmed cash, and notes.
- Price history must preserve effective date and changed-by user.
