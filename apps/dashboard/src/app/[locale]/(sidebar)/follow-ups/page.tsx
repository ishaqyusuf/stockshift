import type { Metadata } from "next";
import { StaticStockShiftPage } from "@/components/stockshift/static-page";

export const metadata: Metadata = {
  title: "Sales | StockShift",
  description: "Monitor StockShift sales, payments, and closeout totals.",
};

export default function SalesPage() {
  return (
    <StaticStockShiftPage
      badge="Sales"
      title="Sales and payments"
      description="Track sales from the mobile app by rep, product, unit, payment method, and offline sync status."
      primaryAction="New manual sale"
      stats={[
        { label: "Sales today", value: "64", detail: "Across all active reps" },
        { label: "Cash expected", value: "₦276k", detail: "Before variance review" },
        { label: "Credit sales", value: "₦42k", detail: "Needs collection review" },
      ]}
      sections={[
        {
          title: "Payment split",
          description: "Separate cash, transfer, credit, and mixed payment records.",
          rows: [
            "Cash counted during closeout",
            "Transfers matched by reference",
            "Credit sales remain visible",
          ],
        },
        {
          title: "Offline sync",
          description: "Mobile sales can queue locally and sync when reps regain network access.",
          rows: [
            "Idempotency keys prevent duplicate sale replay",
            "Admin sees queued and failed sync items",
            "Conflict review is handled centrally",
          ],
        },
      ]}
    />
  );
}
