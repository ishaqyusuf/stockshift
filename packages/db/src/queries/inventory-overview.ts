import type { PrismaClient } from "../../generated/prisma/client";

const openShiftStatuses = [
  "clocked_in",
  "opening_pending",
  "active",
  "closeout_due",
] as const;

function startOfToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

function toNumber(value: unknown) {
  return Number(value ?? 0);
}

function toTitleLabel(value: string) {
  return value
    .split("_")
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(" ");
}

export async function getInventoryOverview(
  db: PrismaClient,
  businessId: string,
) {
  const todayStart = startOfToday();

  const [
    movementTotals,
    deliveredToday,
    rebaggedToday,
    recentMovements,
    openShifts,
    submittedCloseouts,
  ] = await Promise.all([
    db.inventoryMovement.groupBy({
      by: ["productId"],
      _sum: { quantityBase: true },
      where: { businessId },
    }),
    db.inventoryMovement.aggregate({
      _sum: { quantityBase: true },
      where: {
        businessId,
        occurredAt: { gte: todayStart },
        type: "delivery",
      },
    }),
    db.inventoryMovement.aggregate({
      _sum: { quantityBase: true },
      where: {
        businessId,
        occurredAt: { gte: todayStart },
        type: "rebag_in",
      },
    }),
    db.inventoryMovement.findMany({
      include: {
        product: { select: { name: true } },
        unit: { select: { shortName: true } },
      },
      orderBy: { occurredAt: "desc" },
      take: 6,
      where: { businessId },
    }),
    db.shift.findMany({
      select: {
        id: true,
        openingCounts: {
          select: {
            unit: { select: { conversionToBaseUnit: true } },
            varianceQtyUnit: true,
          },
        },
        status: true,
      },
      where: {
        businessId,
        status: { in: [...openShiftStatuses] },
      },
    }),
    db.closeout.findMany({
      select: {
        id: true,
        inventoryCounts: {
          select: {
            unit: { select: { conversionToBaseUnit: true } },
            varianceQtyUnit: true,
          },
        },
        status: true,
      },
      where: {
        businessId,
        status: { in: ["submitted", "needs_review"] },
      },
    }),
  ]);

  const totalStockBase = movementTotals.reduce(
    (total, item) => total + toNumber(item._sum.quantityBase),
    0,
  );
  const openShiftVarianceBase = openShifts.reduce(
    (total, shift) =>
      total +
      shift.openingCounts.reduce(
        (sum, count) =>
          sum +
          Math.abs(
            toNumber(count.varianceQtyUnit) *
              toNumber(count.unit.conversionToBaseUnit),
          ),
        0,
      ),
    0,
  );
  const closeoutVarianceBase = submittedCloseouts.reduce(
    (total, closeout) =>
      total +
      closeout.inventoryCounts.reduce(
        (sum, count) =>
          sum +
          Math.abs(
            toNumber(count.varianceQtyUnit) *
              toNumber(count.unit.conversionToBaseUnit),
          ),
        0,
      ),
    0,
  );

  return {
    counts: {
      openShifts: openShifts.length,
      submittedCloseouts: submittedCloseouts.length,
    },
    movements: {
      deliveredTodayBase: toNumber(deliveredToday._sum.quantityBase),
      rebaggedTodayBase: toNumber(rebaggedToday._sum.quantityBase),
      totalStockBase,
    },
    recentMovements: recentMovements.map((movement) => ({
      id: movement.id,
      label: toTitleLabel(movement.type),
      occurredAt: movement.occurredAt.toISOString(),
      productName: movement.product.name,
      quantityBase: toNumber(movement.quantityBase),
      quantityUnit:
        movement.quantityUnit === null ? null : toNumber(movement.quantityUnit),
      sourceLabel: movement.sourceLabel,
      unit: movement.unit?.shortName ?? null,
    })),
    variance: {
      closeoutVarianceBase,
      openShiftVarianceBase,
      totalVarianceBase: openShiftVarianceBase + closeoutVarianceBase,
    },
  };
}
