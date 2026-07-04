import type { Metadata } from "next";
import { StaticStockShiftPage } from "@/components/stockshift/static-page";

export const metadata: Metadata = {
  title: "Billing | StockShift",
  description: "Manage StockShift subscription and billing plans.",
};

export default function BillingPage() {
  return (
    <StaticStockShiftPage
      badge="Subscription"
      title="SaaS billing"
      description="StockShift will be subscription based, with plans shaped around businesses, sales reps, offline sync, and reporting needs."
      primaryAction="Configure plans"
      stats={[
        { label: "Plan", value: "Beta", detail: "Free while MVP is validated" },
        { label: "Businesses", value: "Multi", detail: "One account can own several businesses" },
        { label: "Billing provider", value: "Pending", detail: "Stripe or Polar decision remains open" },
      ]}
      sections={[
        {
          title: "Plan boundaries",
          description: "Likely subscription dimensions for the SaaS product.",
          rows: [
            "Business count",
            "Sales rep seats",
            "Advanced reporting and export",
          ],
        },
        {
          title: "Launch stance",
          description: "Billing is deferred until the mobile-first workflow proves daily usage.",
          rows: [
            "Keep beta free",
            "Collect paid intent during onboarding",
            "Enable billing after production database is ready",
          ],
        },
      ]}
    />
  );
}
