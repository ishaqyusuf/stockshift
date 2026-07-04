import type { PrismaClient } from "../../generated/prisma/client";

function toNumber(value: unknown) {
  return Number(value ?? 0);
}

export async function getProductCatalogOverview(
  db: PrismaClient,
  businessId: string,
) {
  const products = await db.product.findMany({
    include: {
      prices: {
        include: { unit: true },
        orderBy: { effectiveAt: "desc" },
      },
      units: { orderBy: { sortOrder: "asc" } },
    },
    orderBy: { createdAt: "desc" },
    where: { businessId },
  });
  const activeProducts = products.filter(
    (product) => product.status === "active",
  );
  const sellableUnits = products.flatMap((product) =>
    product.units.filter((unit) => unit.isSellable),
  );
  const latestPricesByUnitId = new Map<
    string,
    (typeof products)[number]["prices"][number]
  >();

  for (const product of products) {
    for (const price of product.prices) {
      if (!latestPricesByUnitId.has(price.unitId)) {
        latestPricesByUnitId.set(price.unitId, price);
      }
    }
  }

  const latestPrices = Array.from(latestPricesByUnitId.values()).sort(
    (a, b) => b.effectiveAt.getTime() - a.effectiveAt.getTime(),
  );
  const lowStockProducts = activeProducts.filter((product) => {
    return (
      product.lowStockBaseQty !== null && toNumber(product.lowStockBaseQty) > 0
    );
  });

  return {
    counts: {
      activeProducts: activeProducts.length,
      lowStockConfigured: lowStockProducts.length,
      products: products.length,
      sellableUnits: sellableUnits.length,
      unitTemplates: new Set(
        products.map((product) =>
          product.units
            .map((unit) => unit.shortName)
            .join(" / "),
        ),
      ).size,
    },
    latestPrices: latestPrices.slice(0, 5).map((price) => ({
      currencyCode: price.currencyCode,
      effectiveAt: price.effectiveAt.toISOString(),
      priceMinorUnit: price.priceMinorUnit,
      productId: price.productId,
      unitName: price.unit.name,
      unitShortName: price.unit.shortName,
    })),
    products: products.slice(0, 5).map((product) => ({
      id: product.id,
      lowStockBaseQty:
        product.lowStockBaseQty === null
          ? null
          : toNumber(product.lowStockBaseQty),
      name: product.name,
      sku: product.sku,
      status: product.status,
      units: product.units.map((unit) => ({
        conversionToBaseUnit: toNumber(unit.conversionToBaseUnit),
        isSellable: unit.isSellable,
        kind: unit.kind,
        name: unit.name,
        shortName: unit.shortName,
      })),
    })),
  };
}
