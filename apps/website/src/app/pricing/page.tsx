import type { Metadata } from "next";
import { LandingFooter } from "../../components/landing/footer";
import { LandingHeader } from "../../components/landing/header";
import { LandingPricing } from "../../components/landing/pricing";
import { getPricingResolution } from "../../lib/pricing-request";
import { createPageMetadata } from "../../lib/seo";

type PricingPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata({
    title: "Pricing | StockShift",
    description:
      "Free early access now, with planned SaaS plans for businesses, reps, products, offline sync, and reporting.",
    path: "/pricing",
  });
}

export default async function PricingPage({ searchParams }: PricingPageProps) {
  const initialPricing = await getPricingResolution(searchParams);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <LandingHeader />
      <LandingPricing initialPricing={initialPricing} />
      <LandingFooter />
    </main>
  );
}
