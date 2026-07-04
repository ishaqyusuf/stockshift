import { buildDashboardUrl } from "@stockshift/utils";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { createPageMetadata } from "../../lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata({
    title: "Start Free Beta | StockShift",
    description:
      "Create a free beta StockShift business for mobile sales, unit inventory, offline sync, and daily closeouts.",
    noIndex: true,
    path: "/signup",
  });
}

export default async function SignupPage() {
  const headerList = await headers();
  const host = headerList.get("host") ?? "";
  const protocol = host.includes("localhost") ? "http" : "https";
  const dashboardUrl = buildDashboardUrl({
    currentHost: host,
    currentProtocol: protocol,
    path: "/sign-up",
  });

  return (
    <main className="site-page">
      <h1>Start Free Beta</h1>
      <p>
        Business setup continues in the dashboard, where you can create the
        first StockShift business and begin configuring products, units, reps,
        and inventory.
      </p>
      <a href={dashboardUrl}>Create business</a>
    </main>
  );
}
