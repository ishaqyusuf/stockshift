import { appMetadata } from "@stockshift/utils";
import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata({
    title: "Terms of Service | StockShift",
    description:
      "Terms of service placeholder for StockShift, the mobile-first sales and inventory SaaS for unit-based teams.",
    path: "/terms",
  });
}

export default async function TermsPage() {
  return (
    <main className="site-page">
      <span className="site-kicker">Legal</span>
      <h1>Terms of service</h1>
      <p>
        StockShift gives businesses tools to manage products, unit conversions,
        price history, sales reps, inventory movements, offline sync, closeouts,
        reports, and subscription billing.
      </p>
      <p>
        Operators are responsible for accurate inventory records, authorized
        staff access, lawful customer data handling, and reviewing closeout
        variance before relying on reports.
      </p>
      <a href="/signup">Start setup</a>
      <p className="site-note">
        This placeholder is for MVP readiness and should be reviewed by counsel
        before public launch of {appMetadata.name}.
      </p>
    </main>
  );
}
