import type { PrismaClient } from "../../generated/prisma/client";

const openShiftStatuses = [
  "clocked_in",
  "opening_pending",
  "active",
  "closeout_due",
] as const;

const attentionSyncStatuses = [
  "queued",
  "syncing",
  "failed",
  "conflict",
] as const;

function startOfToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

function toNumber(value: unknown) {
  return Number(value ?? 0);
}

export async function getDashboardOverview(
  db: PrismaClient,
  businessId: string,
) {
  const todayStart = startOfToday();

  const [
    business,
    salesToday,
    openShifts,
    salesReps,
    submittedCloseouts,
    pendingSyncItems,
    conflictedSyncItems,
    products,
    movementTotals,
    recentMovements,
  ] = await Promise.all([
    db.business.findUniqueOrThrow({
      select: {
        currencyCode: true,
        id: true,
        name: true,
        slug: true,
        timezone: true,
        type: true,
      },
      where: { id: businessId },
    }),
    db.sale.aggregate({
      _count: { _all: true },
      _sum: { totalMinorUnit: true },
      where: {
        businessId,
        soldAt: { gte: todayStart },
        status: "completed",
      },
    }),
    db.shift.count({
      where: {
        businessId,
        status: { in: [...openShiftStatuses] },
      },
    }),
    db.businessMembership.count({
      where: {
        businessId,
        isActive: true,
        role: "sales_rep",
      },
    }),
    db.closeout.count({
      where: {
        businessId,
        status: { in: ["submitted", "needs_review"] },
      },
    }),
    db.syncQueueItem.count({
      where: {
        businessId,
        status: { in: [...attentionSyncStatuses] },
      },
    }),
    db.syncQueueItem.count({
      where: {
        businessId,
        status: "conflict",
      },
    }),
    db.product.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        lowStockBaseQty: true,
        name: true,
      },
      where: { businessId },
    }),
    db.inventoryMovement.groupBy({
      by: ["productId"],
      _sum: { quantityBase: true },
      where: { businessId },
    }),
    db.inventoryMovement.findMany({
      include: {
        product: { select: { name: true } },
        unit: { select: { shortName: true } },
      },
      orderBy: { occurredAt: "desc" },
      take: 5,
      where: { businessId },
    }),
  ]);

  const stockByProductId = new Map(
    movementTotals.map((item) => [
      item.productId,
      toNumber(item._sum.quantityBase),
    ]),
  );
  const lowStockProducts = products.filter((product) => {
    if (product.lowStockBaseQty === null) return false;
    return (
      (stockByProductId.get(product.id) ?? 0) <=
      toNumber(product.lowStockBaseQty)
    );
  });
  const totalStockBase = Array.from(stockByProductId.values()).reduce(
    (total, value) => total + value,
    0,
  );

  return {
    business,
    counts: {
      conflictedSyncItems,
      lowStockProducts: lowStockProducts.length,
      openShifts,
      pendingCloseouts: submittedCloseouts,
      pendingSyncItems,
      products: products.length,
      salesReps,
      salesToday: salesToday._count._all,
    },
    recentMovements: recentMovements.map((movement) => ({
      id: movement.id,
      productName: movement.product.name,
      quantityBase: toNumber(movement.quantityBase),
      quantityUnit:
        movement.quantityUnit === null ? null : toNumber(movement.quantityUnit),
      type: movement.type,
      unit: movement.unit?.shortName ?? null,
    })),
    stock: {
      lowStockProducts: lowStockProducts.map((product) => ({
        id: product.id,
        name: product.name,
        stockBase: stockByProductId.get(product.id) ?? 0,
      })),
      totalBase: totalStockBase,
    },
    totals: {
      revenueTodayMinor: salesToday._sum.totalMinorUnit ?? 0,
    },
  };
}
