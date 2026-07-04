import { auth } from "@stockshift/auth";
import { getDashboardOverview, getDbClient } from "@stockshift/db";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { StaticStockShiftPage } from "@/components/stockshift/static-page";

export const metadata: Metadata = {
  title: "Dashboard overview | StockShift",
  description: "Overview of StockShift sales, inventory, reps, and sync health.",
};

function formatMoney(minor: number, currencyCode: string) {
  return new Intl.NumberFormat("en-NG", {
    currency: currencyCode,
    maximumFractionDigits: 0,
    style: "currency",
  }).format(minor / 100);
}

function formatBaseUnits(value: number) {
  return `${value.toFixed(2)} bags`;
}

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  const db = getDbClient();
  const membership = await db.businessMembership.findFirst({
    include: {
      business: {
        select: {
          id: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
    where: {
      isActive: true,
      userId: session.user.id,
    },
  });

  if (!membership) {
    redirect("/onboarding");
  }

  const overview = await getDashboardOverview(db, membership.business.id);
  const closeoutRows = [
    `${overview.counts.pendingCloseouts} closeouts waiting for review`,
    `${overview.counts.openShifts} reps currently in an open shift`,
    `${overview.counts.conflictedSyncItems} sync conflicts need admin decision`,
  ];
  const inventoryRows =
    overview.recentMovements.length > 0
      ? overview.recentMovements.map(
          (movement) =>
            `${movement.productName}: ${movement.type.replaceAll(
              "_",
              " ",
            )} ${formatBaseUnits(Math.abs(movement.quantityBase))}`,
        )
      : [
          `${overview.counts.products} active products configured`,
          `${overview.stock.lowStockProducts.length} products are below reorder point`,
          "Record deliveries and rebag movements to build live stock history",
        ];

  return (
    <StaticStockShiftPage
      badge="Admin overview"
      title={`Today at ${overview.business.name}`}
      description="Monitor field sales, opening inventory, closeout status, and offline sync health from one operating view."
      primaryAction="Review closeouts"
      secondaryAction="Record delivery"
      stats={[
        {
          label: "Revenue today",
          value: formatMoney(
            overview.totals.revenueTodayMinor,
            overview.business.currencyCode,
          ),
          detail: `${overview.counts.salesToday} completed sales across ${overview.counts.salesReps} sales reps`,
        },
        {
          label: "Stock on hand",
          value: formatBaseUnits(overview.stock.totalBase),
          detail: `${overview.counts.lowStockProducts} products are at or below low-stock threshold`,
        },
        {
          label: "Sync queue",
          value: String(overview.counts.pendingSyncItems),
          detail: `${overview.counts.conflictedSyncItems} conflicts require admin review`,
        },
      ]}
      sections={[
        {
          title: "Closeout attention",
          description:
            "End-of-day accounts that need admin review before the shift can be marked clean.",
          rows: closeoutRows,
        },
        {
          title: "Inventory attention",
          description:
            "Stock movements and rebagging events that affect what reps can sell.",
          rows: inventoryRows,
        },
      ]}
    />
  );
}
