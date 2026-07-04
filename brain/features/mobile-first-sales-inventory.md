# Mobile-First Sales Inventory

## Purpose
Defines the MVP product behavior for the first StockShift launch surface.

## Current Mobile Shell
- Mobile remains inside the copied Halaal Cooperative Expo app architecture.
- User-facing role model is now `sales_rep` and `admin`.
- The sales rep tabs currently render as Today, Sell, Inventory, Closeout, and More.
- The admin tabs currently render as Overview, Reps, Products, Reports, and More.
- Existing route group names from the source app are preserved for now to avoid navigation churn before implementation review.
- The sales rep shell now includes a persisted local demo workflow store for clock-in, opening inventory confirmation, half-bag sales, rebagging, closeout, and queued offline sync records.
- The Sell, Inventory, and Closeout screens are wired to that local state as the first mobile-first product proof before real API sync is connected.
- Offline queue records now use the same contract shape expected by the API sync queue: idempotency key, device id, action type, entity type, entity id, and structured payload JSON.
- The sales rep Sync action now attempts to replay queued/failed records through the existing mobile tRPC client and stores synced, failed, or conflict status locally.

## Sales Rep Flow
1. Clock in.
2. Confirm opening inventory.
3. Sell products by unit.
4. Work offline when needed.
5. Review queued sync items.
6. Close the day with cash and inventory confirmation.

## Admin Flow
1. Add business and products.
2. Configure units and prices.
3. Add sales reps.
4. Record deliveries.
5. Approve/monitor rebagging.
6. Review sales, closeouts, discrepancies, and offline sync conflicts.

## Product Setup
- Product example: Rabbit Feed.
- Main unit: Bag.
- Derived units: Half bag and quarter bag.
- Unit conversion must support reusable quick-start templates for other products like rice, grain, oil, and retail packs.
- Price history is required and must be immutable for auditability.

## Offline Behavior
- Queue writes locally.
- Sync when online.
- Keep idempotency keys for replay.
- Surface conflicts for admin review.
- Reps must be able to clock in, sell, count inventory, and close accounts while offline.
- Next implementation step: replace mock mobile auth with real Better Auth sessions so protected replay succeeds outside local demo mode.
