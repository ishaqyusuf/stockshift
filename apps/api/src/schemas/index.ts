import { z } from "zod";

export const RESERVED_BUSINESS_NAMES = [
  "admin",
  "administrator",
  "stockshift",
  "stockshift app",
  "api",
  "dashboard",
  "demo",
  "root",
  "support",
  "system",
  "test",
] as const;

const RESERVED_BUSINESS_NAME_KEYS = new Set(
  RESERVED_BUSINESS_NAMES.map((name) => normalizeBusinessName(name)),
);

export function normalizeBusinessName(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function isReservedBusinessName(value: string) {
  return RESERVED_BUSINESS_NAME_KEYS.has(normalizeBusinessName(value));
}

export const businessTypeSchema = z.enum([
  "feed_and_animal_supplies",
  "grain_and_rice",
  "farm_inputs",
  "retail_shop",
  "food_supply",
  "general_inventory",
]);

export const roleSchema = z.enum(["owner", "admin", "manager", "sales_rep"]);
export const paymentMethodSchema = z.enum([
  "cash",
  "transfer",
  "pos",
  "card",
  "credit",
  "mixed",
  "other",
]);

const businessNameSchema = z
  .string()
  .trim()
  .min(1, "Business name is required")
  .refine((value) => !isReservedBusinessName(value), {
    message: "Use your business name instead of a reserved StockShift name",
  });

const decimalNumberSchema = z.coerce.number().finite();
const positiveDecimalSchema = decimalNumberSchema.positive();

export const onboardingSchema = z.object({
  businessName: businessNameSchema,
  businessType: businessTypeSchema.default("general_inventory"),
  currencyCode: z.string().trim().length(3).default("NGN"),
  timezone: z.string().trim().min(1).default("Africa/Lagos"),
});

export const createProductSchema = z.object({
  lowStockBaseQty: decimalNumberSchema.nonnegative().optional(),
  name: z.string().trim().min(1),
  sku: z.string().trim().optional().or(z.literal("")),
  units: z
    .array(
      z.object({
        conversionToBaseUnit: positiveDecimalSchema,
        isSellable: z.boolean().default(true),
        kind: z.enum(["main", "derived"]).default("derived"),
        name: z.string().trim().min(1),
        priceMinorUnit: z.coerce.number().int().nonnegative().optional(),
        shortName: z.string().trim().min(1),
        sortOrder: z.coerce.number().int().default(0),
      }),
    )
    .min(1),
});

export const recordDeliverySchema = z.object({
  note: z.string().trim().optional(),
  productId: z.string().min(1),
  quantityUnit: positiveDecimalSchema,
  sourceLabel: z.string().trim().optional(),
  unitId: z.string().min(1),
});

export const rebagSchema = z.object({
  note: z.string().trim().optional(),
  productId: z.string().min(1),
  sourceQuantityUnit: positiveDecimalSchema,
  sourceUnitId: z.string().min(1),
  targetQuantityUnit: positiveDecimalSchema,
  targetUnitId: z.string().min(1),
});

export const clockInSchema = z.object({
  deviceId: z.string().trim().optional(),
  openingNote: z.string().trim().optional(),
});

export const inventoryCountSchema = z.object({
  actualQtyUnit: decimalNumberSchema.nonnegative(),
  expectedQtyUnit: decimalNumberSchema.nonnegative(),
  note: z.string().trim().optional(),
  productId: z.string().min(1),
  unitId: z.string().min(1),
});

export const confirmOpeningInventorySchema = z.object({
  counts: z.array(inventoryCountSchema).min(1),
  shiftId: z.string().min(1),
});

export const createSaleSchema = z.object({
  customerName: z.string().trim().optional(),
  customerPhone: z.string().trim().optional(),
  discountMinorUnit: z.coerce.number().int().nonnegative().default(0),
  lines: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantityUnit: positiveDecimalSchema,
        unitId: z.string().min(1),
        unitPriceMinorUnit: z.coerce.number().int().nonnegative().optional(),
      }),
    )
    .min(1),
  note: z.string().trim().optional(),
  offlineCreatedAt: z.coerce.date().optional(),
  paymentMethod: paymentMethodSchema.default("cash"),
  shiftId: z.string().min(1).optional(),
});

export const submitCloseoutSchema = z.object({
  confirmedCashMinorUnit: z.coerce.number().int().nonnegative(),
  confirmedTotalMinorUnit: z.coerce.number().int().nonnegative(),
  counts: z.array(inventoryCountSchema).default([]),
  note: z.string().trim().optional(),
  shiftId: z.string().min(1),
});

export const queueSyncItemSchema = z.object({
  actionType: z.string().trim().min(1),
  deviceId: z.string().trim().optional(),
  entityId: z.string().trim().optional(),
  entityType: z.string().trim().min(1),
  idempotencyKey: z.string().trim().min(1),
  payloadJson: z.unknown(),
});

export const syncItemStatusSchema = z.enum([
  "queued",
  "syncing",
  "synced",
  "failed",
  "conflict",
]);

export const conflictStatusSchema = z.enum([
  "none",
  "pending_admin_review",
  "resolved_keep_local",
  "resolved_keep_server",
  "resolved_manual",
]);

export const updateSyncItemStatusSchema = z.object({
  conflictStatus: conflictStatusSchema.optional(),
  errorMessage: z.string().trim().optional(),
  idempotencyKey: z.string().trim().min(1),
  status: syncItemStatusSchema,
});

export const listSyncItemsSchema = z
  .object({
    conflictStatus: conflictStatusSchema.optional(),
    deviceId: z.string().trim().optional(),
    limit: z.coerce.number().int().min(1).max(200).default(100),
    status: syncItemStatusSchema.optional(),
  })
  .optional();

export const resolveSyncConflictSchema = z.object({
  idempotencyKey: z.string().trim().min(1),
  note: z.string().trim().optional(),
  resolution: z.enum([
    "resolved_keep_local",
    "resolved_keep_server",
    "resolved_manual",
  ]),
  status: z.enum(["synced", "failed"]).default("synced"),
});
