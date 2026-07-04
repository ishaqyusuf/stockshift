import { appMetadata } from "@stockshift/utils";
import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata({
    title: "Privacy Policy | StockShift",
    description:
      "Privacy policy placeholder for StockShift, the mobile-first sales and inventory SaaS for unit-based teams.",
    path: "/privacy",
  });
}

export default async function PrivacyPage() {
  return (
    <main className="site-page">
      <span className="site-kicker">Legal</span>
      <h1>Privacy policy</h1>
      <p>
        StockShift stores account, business, sales rep, product, unit,
        inventory movement, sale, closeout, offline sync, subscription, and
        billing data so teams can run sales and inventory workflows.
      </p>
      <p>
        Production deployments should configure database access, auth secrets,
        billing webhooks, observability, and retention policies before
        collecting live customer or sales data.
      </p>
      <a href="/signup">Start setup</a>
      <p className="site-note">
        This placeholder is for MVP readiness and should be reviewed by counsel
        before public launch of {appMetadata.name}.
      </p>
    </main>
  );
}
