import { auth } from "@stockshift/auth";
import { getDbClient, getProductCatalogOverview } from "@stockshift/db";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { StaticStockShiftPage } from "@/components/stockshift/static-page";

export const metadata: Metadata = {
  title: "Products | StockShift",
  description: "Manage StockShift products, units, and price history.",
};

function formatMoney(minor: number, currencyCode: string) {
  return new Intl.NumberFormat("en-NG", {
    currency: currencyCode,
    maximumFractionDigits: 0,
    style: "currency",
  }).format(minor / 100);
}

export default async function ProductsPage() {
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

  const catalog = await getProductCatalogOverview(db, membership.business.id);
  const unitRows =
    catalog.products.length > 0
      ? catalog.products.map((product) => {
          const units = product.units
            .map(
              (unit) =>
                `${unit.shortName} = ${unit.conversionToBaseUnit} bag`,
            )
            .join(", ");
          return `${product.name}: ${units || "No units configured"}`;
        })
      : [
          "Create your first product",
          "Add a main unit such as Bag",
          "Add derived units such as Half bag and Quarter bag",
        ];
  const priceRows =
    catalog.latestPrices.length > 0
      ? catalog.latestPrices.map(
          (price) =>
            `${price.unitName}: ${formatMoney(
              price.priceMinorUnit,
              price.currencyCode,
            )} from ${new Date(price.effectiveAt).toLocaleDateString("en-NG")}`,
        )
      : [
          "Set active price by product and unit",
          "Keep effective dates",
          "Preserve audit history for reports",
        ];
  const latestPrice = catalog.latestPrices[0];

  return (
    <StaticStockShiftPage
      badge="Catalog"
      title="Products and units"
      description="Set the products your business sells, define reusable unit conversions, and keep price history for each unit."
      primaryAction="Add product"
      secondaryAction="Unit templates"
      stats={[
        {
          label: "Products",
          value: String(catalog.counts.activeProducts),
          detail: `${catalog.counts.products} total products in this business`,
        },
        {
          label: "Sellable units",
          value: String(catalog.counts.sellableUnits),
          detail: `${catalog.counts.unitTemplates} reusable unit combinations found`,
        },
        {
          label: "Latest price",
          value: latestPrice
            ? formatMoney(latestPrice.priceMinorUnit, latestPrice.currencyCode)
            : "Not set",
          detail: latestPrice
            ? `${latestPrice.unitName} price is active in history`
            : "Add unit prices to start selling",
        },
      ]}
      sections={[
        {
          title: "Unit model",
          description:
            "Every stock movement uses the same explicit conversion rules.",
          rows: unitRows,
        },
        {
          title: "Price history",
          description: "Price changes should never rewrite past sale records.",
          rows: priceRows,
        },
      ]}
    />
  );
}
