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

function displayName(user: { email: string; name: string }) {
  return user.name.trim() || user.email;
}

function statusLabel(value: string) {
  return value.replaceAll("_", " ");
}

export async function getSalesRepsOverview(
  db: PrismaClient,
  businessId: string,
) {
  const todayStart = startOfToday();

  const [
    salesRepMemberships,
    clockedInToday,
    openShifts,
    pendingCloseouts,
    missedOpeningCounts,
    recentCloseouts,
    syncAttentionItems,
  ] = await Promise.all([
    db.businessMembership.findMany({
      include: {
        user: {
          select: {
            email: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: "asc" },
      where: {
        businessId,
        isActive: true,
        role: "sales_rep",
      },
    }),
    db.shift.count({
      where: {
        businessId,
        clockedInAt: { gte: todayStart },
      },
    }),
    db.shift.findMany({
      include: {
        _count: {
          select: {
            openingCounts: true,
            sales: true,
          },
        },
        salesRep: {
          select: {
            email: true,
            name: true,
          },
        },
      },
      orderBy: { clockedInAt: "desc" },
      take: 5,
      where: {
        businessId,
        status: { in: [...openShiftStatuses] },
      },
    }),
    db.closeout.count({
      where: {
        businessId,
        status: { in: ["submitted", "needs_review"] },
      },
    }),
    db.shift.count({
      where: {
        businessId,
        clockedInAt: { gte: todayStart },
        openingConfirmedAt: null,
        status: { in: [...openShiftStatuses] },
      },
    }),
    db.closeout.findMany({
      include: {
        shift: {
          select: {
            salesRep: {
              select: {
                email: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: { updatedAt: "desc" },
      take: 5,
      where: {
        businessId,
        status: { in: ["submitted", "needs_review"] },
      },
    }),
    db.syncQueueItem.count({
      where: {
        businessId,
        status: { in: ["failed", "conflict"] },
      },
    }),
  ]);

  return {
    counts: {
      activeSalesReps: salesRepMemberships.length,
      clockedInToday,
      missedOpeningCounts,
      openShifts: openShifts.length,
      pendingCloseouts,
      syncAttentionItems,
    },
    openShifts: openShifts.map((shift) => ({
      clockedInAt: shift.clockedInAt.toISOString(),
      id: shift.id,
      openingCounts: shift._count.openingCounts,
      sales: shift._count.sales,
      salesRepName: displayName(shift.salesRep),
      status: statusLabel(shift.status),
    })),
    recentCloseouts: recentCloseouts.map((closeout) => ({
      id: closeout.id,
      salesRepName: displayName(closeout.shift.salesRep),
      status: statusLabel(closeout.status),
      varianceMinorUnit: closeout.varianceMinorUnit,
    })),
    salesReps: salesRepMemberships.slice(0, 5).map((membership) => ({
      email: membership.user.email,
      id: membership.id,
      name: displayName(membership.user),
    })),
  };
}
