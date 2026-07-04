import type { Metadata } from "next";
import { JsonLd } from "../components/json-ld";
import { landingFaqs } from "../components/landing/faq";
import { LaunchedPage } from "../components/launched";
import { getPricingResolution } from "../lib/pricing-request";
import {
  createPageMetadata,
  faqJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
} from "../lib/seo";

type HomePageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata({
    title: "StockShift | Mobile sales and inventory for unit-based teams",
    description:
      "Mobile-first sales management software for field reps selling products by bag, half bag, quarter bag, case, bottle, pack, or custom unit.",
    path: "/",
  });
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const initialPricing = await getPricingResolution(searchParams);

  return (
    <>
      <JsonLd
        data={[
          organizationJsonLd(),
          softwareApplicationJsonLd(),
          faqJsonLd(landingFaqs),
        ]}
      />
      <LaunchedPage initialPricing={initialPricing} />
    </>
  );
}
