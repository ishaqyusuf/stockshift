# Product Roadmap

## Phase 1: Bootstrap
- Copy After Service web/API/dashboard monorepo.
- Copy Halaal Cooperative mobile app.
- Rename project/package namespace to StockShift.
- Configure 409X ports and local Postgres.
- Replace copied Prisma schema with StockShift domain schema.
- Initialize Brain.

## Phase 2: Mobile MVP Shape
- Convert mobile app shell to StockShift navigation.
- Build sales-rep Today screen.
- Add clock-in and opening inventory confirmation.
- Add fast sale entry with product/unit/quantity/payment.
- Add inventory list and product detail.
- Add offline queue UI.
- Add closeout wizard.

## Phase 3: API And Data
- Replace copied After Service routers with StockShift routers.
- Add business/product/unit/price/inventory/sale/shift/closeout endpoints.
- Add offline sync idempotency and conflict review.
- Add seed data for rabbit feed unit presets.

## Phase 4: Admin Dashboard
- Shape dashboard for owner/admin workflows.
- Add products, deliveries, rebagging, reps, closeout review, reports, and billing.
- Current active dashboard pages are StockShift MVP shells; preserved copied modules still need rewrite before full dashboard launch.

## Phase 4.5: Public Website Shell
- Public landing page explains StockShift as mobile-first unit sales and inventory SaaS.
- Feature, solution, guide, pricing, legal, signup, and OpenGraph pages use StockShift language.
- Decide whether to keep all generated solution/guide pages or reduce the launch sitemap.

## Phase 5: Launch
- Add subscription plans.
- Run pilot with a feed or rice seller.
- Harden offline conflict handling.
- Prepare app store assets.
