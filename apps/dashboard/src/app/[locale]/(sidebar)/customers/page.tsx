import { auth } from "@stockshift/auth";
import { getDbClient, getSalesRepsOverview } from "@stockshift/db";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { StaticStockShiftPage } from "@/components/stockshift/static-page";

export const metadata: Metadata = {
  title: "Sales reps | StockShift",
  description: "Manage StockShift sales reps, clock-ins, and shift health.",
};

function formatMoney(minor: number, currencyCode: string) {
  return new Intl.NumberFormat("en-NG", {
    currency: currencyCode,
    maximumFractionDigits: 0,
    style: "currency",
  }).format(minor / 100);
}

export default async function SalesRepsPage() {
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
          currencyCode: true,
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

  const reps = await getSalesRepsOverview(db, membership.business.id);
  const repRows =
    reps.openShifts.length > 0
      ? reps.openShifts.map(
          (shift) =>
            `${shift.salesRepName}: ${shift.status}, ${shift.sales} sales, ${shift.openingCounts} opening counts`,
        )
      : reps.salesReps.length > 0
        ? reps.salesReps.map((salesRep) => `${salesRep.name}: ${salesRep.email}`)
        : [
            "Invite the first sales rep",
            "Reps clock in and confirm opening stock",
            "Closeout review starts after end-of-day submission",
          ];
  const reviewRows =
    reps.recentCloseouts.length > 0
      ? reps.recentCloseouts.map(
          (closeout) =>
            `${closeout.salesRepName}: ${closeout.status}, ${formatMoney(
              closeout.varianceMinorUnit,
              membership.business.currencyCode,
            )} variance`,
        )
      : [
          `${reps.counts.pendingCloseouts} closeouts waiting for review`,
          `${reps.counts.missedOpeningCounts} opening counts missing today`,
          `${reps.counts.syncAttentionItems} sync items need admin attention`,
        ];

  return (
    <StaticStockShiftPage
      badge="People"
      title="Sales reps"
      description="Add reps, monitor clock-ins, confirm opening inventory, and review who has closed accounts for the day."
      primaryAction="Add rep"
      stats={[
        {
          label: "Active reps",
          value: String(reps.counts.activeSalesReps),
          detail: `${reps.counts.clockedInToday} clocked in today`,
        },
        {
          label: "Pending closeout",
          value: String(reps.counts.pendingCloseouts),
          detail: "Need end-of-day confirmation",
        },
        {
          label: "Missed opening count",
          value: String(reps.counts.missedOpeningCounts),
          detail: `${reps.counts.openShifts} currently open shifts`,
        },
      ]}
      sections={[
        {
          title: "Rep workflow",
          description: "Each rep must start and end the day with inventory accountability.",
          rows: repRows,
        },
        {
          title: "Admin review",
          description: "Managers can spot variance, late closeouts, and offline sync risk.",
          rows: reviewRows,
        },
      ]}
    />
  );
}
