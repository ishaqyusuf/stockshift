import { auth } from "@stockshift/auth";
import { getDbClient, getInventoryOverview } from "@stockshift/db";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { StaticStockShiftPage } from "@/components/stockshift/static-page";

export const metadata: Metadata = {
  title: "Inventory | StockShift",
  description: "Manage StockShift inventory, deliveries, and rebagging.",
};

function formatBaseUnits(value: number) {
  return `${value.toFixed(2)} bags`;
}

export default async function InventoryPage() {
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

  const inventory = await getInventoryOverview(db, membership.business.id);
  const movementRows =
    inventory.recentMovements.length > 0
      ? inventory.recentMovements.map((movement) => {
          const unitQuantity =
            movement.quantityUnit === null || movement.unit === null
              ? formatBaseUnits(Math.abs(movement.quantityBase))
              : `${Math.abs(movement.quantityUnit).toFixed(2)} ${movement.unit}`;
          const source = movement.sourceLabel
            ? ` from ${movement.sourceLabel}`
            : "";

          return `${movement.productName}: ${movement.label} ${unitQuantity}${source}`;
        })
      : [
          "Record deliveries to add stock",
          "Record sales to remove stock",
          "Record rebagging to preserve unit conversion history",
        ];
  const countRows = [
    `${inventory.counts.openShifts} open shifts with opening inventory counts`,
    `${inventory.counts.submittedCloseouts} closeouts waiting for count review`,
    `${formatBaseUnits(inventory.variance.totalVarianceBase)} total counted variance`,
  ];

  return (
    <StaticStockShiftPage
      badge="Inventory"
      title="Deliveries and rebagging"
      description="Record incoming production, add bags to inventory, and rebag full units into half and quarter units without losing auditability."
      primaryAction="Record delivery"
      secondaryAction="Rebag stock"
      stats={[
        {
          label: "Delivered today",
          value: formatBaseUnits(inventory.movements.deliveredTodayBase),
          detail: `${formatBaseUnits(inventory.movements.totalStockBase)} currently on hand`,
        },
        {
          label: "Rebagged",
          value: formatBaseUnits(inventory.movements.rebaggedTodayBase),
          detail: "Converted into smaller units today",
        },
        {
          label: "Variance",
          value: formatBaseUnits(inventory.variance.totalVarianceBase),
          detail: "Across open shifts and submitted closeouts",
        },
      ]}
      sections={[
        {
          title: "Inventory movements",
          description: "Stock changes are recorded as movement events rather than silent edits.",
          rows: movementRows,
        },
        {
          title: "Counts",
          description: "Opening and closing counts stay separate from calculated stock.",
          rows: countRows,
        },
      ]}
    />
  );
}
