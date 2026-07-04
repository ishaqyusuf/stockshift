import type { Metadata } from "next";
import { ChangeTheme } from "@/components/change-theme";
import { StaticStockShiftPage } from "@/components/stockshift/static-page";

export const metadata: Metadata = {
  title: "Settings | StockShift",
  description: "Manage StockShift business settings.",
};

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <StaticStockShiftPage
        badge="Settings"
        title="Business settings"
        description="Configure business identity, timezone, currency, units, reps, and sync policies for the active StockShift business."
        primaryAction="Edit business"
        stats={[
          { label: "Currency", value: "NGN", detail: "Default for sale totals" },
          { label: "Timezone", value: "Africa/Lagos", detail: "Used for shifts and closeouts" },
          { label: "Business type", value: "Feed supply", detail: "Quick-start unit templates enabled" },
        ]}
        sections={[
          {
            title: "Business profile",
            description: "Core setup for the active business.",
            rows: [
              "Business name and slug",
              "Business type and unit template",
              "Default currency and timezone",
            ],
          },
          {
            title: "Sync policy",
            description: "Controls for offline-first mobile behavior.",
            rows: [
              "Device registration",
              "Conflict review tolerance",
              "Queued write retention",
            ],
          },
        ]}
      />
      <div className="max-w-[800px]">
        <ChangeTheme />
      </div>
    </div>
  );
}
