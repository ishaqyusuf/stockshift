import { type PublicPlanId, planPricingUsd } from "@stockshift/plans";

export type PublicPlan = {
  billingNote: string;
  buyer: string;
  cta: string;
  current?: boolean;
  description: string;
  features: string[];
  id: PublicPlanId;
  limits: string[];
  name: string;
  planned?: boolean;
  price: {
    monthlyUsd: number;
    yearlyUsd: number | null;
  };
  priceNote: string;
};

export const publicPlans = [
  {
    billingNote: "No credit card required.",
    buyer: "Early inventory operators",
    cta: "Join free beta",
    current: true,
    description:
      "Use the mobile sales, unit inventory, and closeout workflow while StockShift is in early access.",
    features: [
      "Products and unit templates",
      "Sales rep clock-in",
      "Daily closeouts",
      "Offline sync queue",
    ],
    limits: ["1 business", "3 reps", "10 products", "Basic reports"],
    id: "free_beta",
    name: "Free Beta",
    price: {
      monthlyUsd: planPricingUsd.free_beta.monthly,
      yearlyUsd: planPricingUsd.free_beta.yearly,
    },
    priceNote: "during early access",
  },
  {
    billingNote: "Planned after beta.",
    buyer: "Single-location owner",
    cta: "Planned after beta",
    description:
      "A simple paid plan for one business that needs accountable reps and daily inventory closeout.",
    features: [
      "Core mobile workflows",
      "Price history",
      "Delivery and rebagging records",
      "Standard exports",
    ],
    limits: ["1 business", "5 reps", "50 products", "30-day sync history"],
    id: "starter",
    name: "Starter",
    planned: true,
    price: {
      monthlyUsd: planPricingUsd.starter.monthly,
      yearlyUsd: planPricingUsd.starter.yearly,
    },
    priceNote: "per month planned",
  },
  {
    billingNote: "Planned after beta.",
    buyer: "Small distribution team",
    cta: "Planned after beta",
    description:
      "For operators with multiple reps, daily admin review, and more active products.",
    features: [
      "Rep performance views",
      "Closeout approval workflow",
      "Low-stock alerts",
      "CSV exports",
    ],
    limits: ["2 businesses", "15 reps", "200 products", "1-year sync history"],
    id: "shop",
    name: "Shop",
    planned: true,
    price: {
      monthlyUsd: planPricingUsd.shop.monthly,
      yearlyUsd: planPricingUsd.shop.yearly,
    },
    priceNote: "per month planned",
  },
  {
    billingNote: "Planned after beta.",
    buyer: "Growing multi-business operator",
    cta: "Planned after beta",
    description:
      "For higher-volume operators that need multi-business controls, advanced reporting, and integrations.",
    features: [
      "Multi-business management",
      "Advanced inventory reports",
      "API and webhook sync",
      "Priority support",
    ],
    limits: [
      "Unlimited businesses",
      "50 reps",
      "Unlimited products",
      "Advanced audit history",
    ],
    id: "growth",
    name: "Growth",
    planned: true,
    price: {
      monthlyUsd: planPricingUsd.growth.monthly,
      yearlyUsd: planPricingUsd.growth.yearly,
    },
    priceNote: "per month planned",
  },
] satisfies PublicPlan[];
