import type { SeoFaqItem } from "../components/seo-faq";

export type SolutionPage = {
  audience: string;
  cadence: Array<{
    action: string;
    timing: string;
  }>;
  description: string;
  faqs: SeoFaqItem[];
  hero: string;
  outcomes: string[];
  pain: string;
  path: string;
  slug: string;
  title: string;
  workflows: string[];
};

export type GuidePage = {
  description: string;
  faqs: SeoFaqItem[];
  intro: string;
  path: string;
  sections: Array<{
    body: string[];
    checklist?: string[];
    example?: string;
    title: string;
  }>;
  slug: string;
  title: string;
};

export type FeaturePage = {
  description: string;
  faqs: SeoFaqItem[];
  highlights: string[];
  path: string;
  practicalNotes: Array<{
    body: string;
    title: string;
  }>;
  slug: string;
  title: string;
  workflow: string[];
};

export const solutionPages: SolutionPage[] = [
  {
    audience: "Rabbit feed sellers",
    cadence: [
      {
        action:
          "Create the feed product, set bag as the main unit, and add half and quarter bag conversions.",
        timing: "Setup day",
      },
      {
        action:
          "Reps clock in, confirm opening inventory, sell by unit, and keep records queued offline when network quality drops.",
        timing: "Every sales day",
      },
      {
        action:
          "Admins review closeouts, stock variance, cash totals, deliveries, and rebagging movements.",
        timing: "End of day",
      },
    ],
    description:
      "Mobile sales and inventory software for rabbit feed teams selling bags, half bags, and quarter bags through field reps.",
    faqs: [
      {
        question: "Can StockShift track full, half, and quarter feed bags?",
        answer:
          "Yes. The product model stores one base unit and derived units with conversion factors, so sales, deliveries, rebagging, and counts can all reconcile back to bag equivalents.",
      },
      {
        question: "Can reps sell feed offline?",
        answer:
          "The mobile-first workflow is designed for offline records. Sales, counts, and closeouts queue locally and sync when the device is back online.",
      },
    ],
    hero: "Sell feed by bag, half bag, or quarter bag without losing stock control.",
    outcomes: [
      "Know what each rep started with and closed with.",
      "Keep rebagging auditable instead of editing stock silently.",
      "Review cash, transfer, credit, and inventory variance together.",
    ],
    pain: "Feed teams often sell from shared stock in small units while reps work away from the office. Paper counts and chat messages make it hard to trust stock and cash at closeout.",
    path: "/solutions/rabbit-feed-sellers",
    slug: "rabbit-feed-sellers",
    title: "Rabbit feed sales management software | StockShift",
    workflows: [
      "Set Rabbit Feed as a product and define bag, half bag, and quarter bag units.",
      "Record production deliveries as inventory movements.",
      "Let reps clock in and sell from confirmed opening stock.",
      "Close the day with counted inventory, payment totals, and variance notes.",
    ],
  },
  {
    audience: "Rice and grain distributors",
    cadence: [
      {
        action:
          "Create products with sack, half sack, paint bucket, bowl, or other local unit templates.",
        timing: "Setup day",
      },
      {
        action:
          "Record unit sales and payment methods from the mobile app while preserving price history.",
        timing: "During sales",
      },
      {
        action:
          "Compare calculated stock against physical counts before closing the shift.",
        timing: "End of day",
      },
    ],
    description:
      "Unit-based inventory and rep accountability for rice, grain, and food supply businesses.",
    faqs: [
      {
        question: "Can StockShift support local selling units?",
        answer:
          "Yes. Businesses can create reusable unit templates with explicit conversion factors for the way products are actually sold.",
      },
      {
        question: "Does changing a price rewrite old sales?",
        answer:
          "No. StockShift keeps price history so past sales remain tied to the price that was active when the sale happened.",
      },
    ],
    hero: "Track grain sales in the units your market actually uses.",
    outcomes: [
      "Create reusable unit templates for different products.",
      "Keep price changes auditable.",
      "See stock on hand as base-unit equivalents and sellable units.",
    ],
    pain: "Grain businesses often sell the same product in several local units. Without explicit conversions, reports become guesswork and stock variance is hard to explain.",
    path: "/solutions/rice-grain-distributors",
    slug: "rice-grain-distributors",
    title: "Rice and grain inventory sales software | StockShift",
    workflows: [
      "Choose a base unit for each product.",
      "Add sellable unit conversions and prices.",
      "Record rep sales by unit and payment method.",
      "Use closeouts to reconcile cash and stock.",
    ],
  },
  {
    audience: "Farm input retailers",
    cadence: [
      {
        action:
          "Set up seed, feed, fertilizer, chemical, and input products with pack or bag units.",
        timing: "Setup day",
      },
      {
        action:
          "Use role-based admin and rep workflows to protect stock-changing actions.",
        timing: "Daily operations",
      },
      {
        action:
          "Review low-stock alerts, delivery records, and rep performance from the admin dashboard.",
        timing: "Weekly review",
      },
    ],
    description:
      "Sales rep, stock movement, and closeout controls for farm input retailers with mobile field selling.",
    faqs: [
      {
        question: "Can admins control what reps can do?",
        answer:
          "Yes. The system separates owner, admin, manager, and sales rep roles so sensitive product, delivery, and review actions stay controlled.",
      },
      {
        question: "Can one account manage more than one shop?",
        answer:
          "Yes. StockShift is designed so one account can register and switch between multiple businesses.",
      },
    ],
    hero: "Give every rep a clean daily stock and sales account.",
    outcomes: [
      "Track deliveries and stock movements.",
      "Review reps by clock-in, sales, and closeout status.",
      "Keep low-stock and variance signals visible.",
    ],
    pain: "Input retailers need simple controls for reps, deliveries, stock counts, and collections without forcing the team into heavyweight ERP software.",
    path: "/solutions/farm-input-retailers",
    slug: "farm-input-retailers",
    title: "Farm input sales management software | StockShift",
    workflows: [
      "Add product categories and unit templates.",
      "Invite reps and assign roles.",
      "Record deliveries and daily sales.",
      "Review closeouts and inventory variance.",
    ],
  },
  {
    audience: "General inventory teams",
    cadence: [
      {
        action:
          "Create a business, choose product categories, and configure units that match how products are sold.",
        timing: "Setup day",
      },
      {
        action:
          "Use mobile-first selling, offline queueing, and closeout confirmation for daily control.",
        timing: "Every shift",
      },
      {
        action:
          "Review reporting, subscription limits, and multi-business operations as the team grows.",
        timing: "Growth stage",
      },
    ],
    description:
      "A reusable sales management system for small businesses that sell inventory through reps and flexible units.",
    faqs: [
      {
        question: "Is StockShift only for feed businesses?",
        answer:
          "No. Feed is the beachhead, but the unit, product, inventory, rep, and closeout model works for many unit-based sales businesses.",
      },
      {
        question: "What makes StockShift mobile first?",
        answer:
          "The rep workflow starts on mobile: clock in, confirm stock, sell, queue offline writes, and close the day from the device.",
      },
    ],
    hero: "A simple SaaS base for unit-based sales management.",
    outcomes: [
      "Launch with quick-start unit templates.",
      "Use one account for multiple businesses.",
      "Scale from mobile MVP to subscription plans and admin reporting.",
    ],
    pain: "Many small inventory businesses need the same core loop: stock comes in, reps sell, cash is collected, and the day must close with inventory confirmed.",
    path: "/solutions/general-inventory-teams",
    slug: "general-inventory-teams",
    title: "Simple inventory sales management SaaS | StockShift",
    workflows: [
      "Register a business and choose a quick-start template.",
      "Create products, units, prices, and starting stock.",
      "Invite reps and begin mobile selling.",
      "Use closeouts and reports to keep daily operations accountable.",
    ],
  },
];

export const guidePages: GuidePage[] = [
  {
    description:
      "A practical setup guide for products, base units, derived units, and reusable quick-start templates in StockShift.",
    faqs: [
      {
        question: "What is a base unit?",
        answer:
          "The base unit is the unit used for inventory math. Other sellable units convert back to it, such as half bag equals 0.5 bag.",
      },
      {
        question: "Can a product have multiple sellable units?",
        answer:
          "Yes. A product can have a main unit and multiple derived units, each with its own conversion and price history.",
      },
    ],
    intro:
      "Good unit setup is the foundation of reliable sales and inventory reports. StockShift keeps units explicit so reps can sell in local terms while admins still reconcile stock.",
    path: "/guides/unit-setup",
    sections: [
      {
        title: "1. Choose the inventory base",
        body: [
          "Pick the unit that should anchor stock math. For feed, this is usually a bag. For rice, it may be a sack. For retail, it may be a case or pack.",
          "Every delivery, sale, rebagging movement, and closeout count should be convertible back to this base unit.",
        ],
        checklist: [
          "Base unit name",
          "Display abbreviation",
          "Decimal precision",
          "Whether the base unit is sellable",
        ],
      },
      {
        title: "2. Add derived units",
        body: [
          "Derived units represent how reps actually sell. A half bag can be 0.5 of a bag and a quarter bag can be 0.25 of a bag.",
          "Keep conversions simple and auditable. If a unit conversion changes later, create a new setup rather than rewriting old sales.",
        ],
        example: "Rabbit Feed: Bag = 1, Half bag = 0.5, Quarter bag = 0.25.",
      },
      {
        title: "3. Save reusable templates",
        body: [
          "Templates make onboarding faster for similar businesses. A feed seller, rice seller, and retail pack seller can each start with a different unit base.",
          "Templates should be editable after setup because local market units often vary.",
        ],
      },
    ],
    slug: "unit-setup",
    title: "How to set up product units in StockShift | StockShift",
  },
  {
    description:
      "How StockShift should handle offline mobile selling, queued writes, sync conflicts, and end-of-day closeouts.",
    faqs: [
      {
        question: "What can a rep do offline?",
        answer:
          "The target mobile workflow supports clock-in, opening counts, sales, inventory counts, and closeout records while offline.",
      },
      {
        question: "How are duplicate sync records avoided?",
        answer:
          "Queued writes use idempotency keys so replaying the same offline action does not create duplicate server records.",
      },
    ],
    intro:
      "Offline support is not a decoration for StockShift. It is part of the core sales loop because reps may sell where network coverage is unreliable.",
    path: "/guides/offline-closeout",
    sections: [
      {
        title: "1. Queue every offline write",
        body: [
          "Sales, inventory confirmations, rebagging requests, and closeouts should be stored locally first when the network is unavailable.",
          "Each queued write needs an action type, payload, device id, user id, timestamp, and idempotency key.",
        ],
      },
      {
        title: "2. Sync safely",
        body: [
          "When the device reconnects, queued writes should replay in order. The API should accept repeated idempotency keys without duplicating stock or sales.",
          "Failed writes stay visible to the rep and admin until resolved.",
        ],
      },
      {
        title: "3. Close the day with counts",
        body: [
          "A closeout should compare expected stock from movements against counted stock from the rep.",
          "Cash, transfer, card, credit, and mixed payment totals should be confirmed before the shift is marked closed.",
        ],
        checklist: [
          "Expected stock by unit",
          "Counted stock by unit",
          "Payment totals",
          "Variance notes",
          "Admin review status",
        ],
      },
    ],
    slug: "offline-closeout",
    title: "Offline sales and closeout workflow | StockShift",
  },
  {
    description:
      "How to manage price changes, delivery records, and inventory movements without losing audit history.",
    faqs: [
      {
        question: "Why store price history?",
        answer:
          "Price history keeps old sales auditable. A price change should affect future sales, not rewrite the price used for past sales.",
      },
      {
        question: "Why use inventory movements?",
        answer:
          "Movements explain why stock changed. Deliveries, sales, rebagging, adjustments, and closeouts become traceable events.",
      },
    ],
    intro:
      "StockShift should make inventory explainable. Every stock change needs a reason, and every sale should keep the price that was active at the time.",
    path: "/guides/price-history-inventory",
    sections: [
      {
        title: "1. Treat price changes as new records",
        body: [
          "When a product price changes, create a new effective price record. Do not update historical sale lines.",
          "Admins should be able to see when a price changed and who changed it.",
        ],
      },
      {
        title: "2. Record stock-changing events",
        body: [
          "Deliveries add stock, sales remove stock, and rebagging converts stock between units.",
          "Manual adjustments should require notes because they change inventory without a sale or delivery.",
        ],
      },
      {
        title: "3. Report from movements",
        body: [
          "Inventory reports should reconcile from movement history and physical counts.",
          "This gives the admin a defensible way to explain stock on hand, variance, and rep accountability.",
        ],
      },
    ],
    slug: "price-history-inventory",
    title: "Price history and inventory movement guide | StockShift",
  },
];

export const featurePages: FeaturePage[] = [
  {
    description:
      "Create products with base units, derived sellable units, conversion factors, and reusable quick-start templates.",
    faqs: [
      {
        question: "Can I create custom units?",
        answer:
          "Yes. StockShift supports custom product units and conversion factors so businesses can match their real selling model.",
      },
      {
        question: "Can a unit have its own price?",
        answer:
          "Yes. Each sellable unit can have price history while inventory still reconciles to the base unit.",
      },
    ],
    highlights: [
      "Base unit and derived unit setup.",
      "Reusable templates for common product types.",
      "Unit-level prices with inventory conversion.",
    ],
    path: "/features/unit-inventory",
    practicalNotes: [
      {
        title: "Keep conversions explicit",
        body: "A unit like half bag should have a clear numeric relationship to the base unit.",
      },
      {
        title: "Make setup reusable",
        body: "Quick-start templates reduce onboarding work for similar businesses.",
      },
      {
        title: "Preserve old records",
        body: "Changes to unit setup should not rewrite historical sale and inventory records.",
      },
    ],
    slug: "unit-inventory",
    title: "Flexible unit inventory | StockShift",
    workflow: [
      "Create the product.",
      "Set the base unit.",
      "Add sellable units and conversions.",
      "Set unit prices and starting stock.",
    ],
  },
  {
    description:
      "Let sales reps clock in, confirm opening stock, sell by unit, and queue records when offline.",
    faqs: [
      {
        question: "Does the mobile app launch first?",
        answer:
          "Yes. StockShift is mobile-first because the sales rep workflow is the first launch surface.",
      },
      {
        question: "What happens without internet?",
        answer:
          "Writes are queued locally and synced later with idempotency and admin conflict review.",
      },
    ],
    highlights: [
      "Clock-in and opening inventory confirmation.",
      "Unit-based sales from the phone.",
      "Offline queue and sync status visibility.",
    ],
    path: "/features/offline-sales",
    practicalNotes: [
      {
        title: "Start from the rep day",
        body: "The app should open around today's shift, sales tools, inventory, closeout, and sync status.",
      },
      {
        title: "Queue writes locally",
        body: "Offline records need stable ids, timestamps, payloads, and sync state.",
      },
      {
        title: "Show sync health",
        body: "Reps and admins should know which records are synced, queued, failed, or conflicted.",
      },
    ],
    slug: "offline-sales",
    title: "Offline mobile sales | StockShift",
    workflow: [
      "Rep clocks in.",
      "Rep confirms opening stock.",
      "Rep records sales by unit.",
      "Device syncs queued writes when online.",
    ],
  },
  {
    description:
      "Close every sales day with payment totals, counted inventory, variance notes, and admin review.",
    faqs: [
      {
        question: "What is a closeout?",
        answer:
          "A closeout is the end-of-day account where a rep confirms payment totals and physical stock counts.",
      },
      {
        question: "Can admins review variance?",
        answer:
          "Yes. Expected and counted inventory are stored separately so admins can review and resolve differences.",
      },
    ],
    highlights: [
      "Opening and closing inventory counts.",
      "Cash, transfer, card, credit, and mixed payment totals.",
      "Variance review before shift completion.",
    ],
    path: "/features/closeouts",
    practicalNotes: [
      {
        title: "Separate expected and actual",
        body: "Calculated stock and counted stock should be stored separately so variance remains visible.",
      },
      {
        title: "Require notes for variance",
        body: "Discrepancies need manager-readable context before approval.",
      },
      {
        title: "Tie closeout to shift",
        body: "The closeout should belong to a specific rep shift and business.",
      },
    ],
    slug: "closeouts",
    title: "Daily closeout control | StockShift",
    workflow: [
      "Calculate expected inventory from movements.",
      "Rep counts actual inventory.",
      "Rep confirms payment totals.",
      "Admin reviews and marks the shift closed.",
    ],
  },
];

export function getSolutionPage(slug: string) {
  return solutionPages.find((page) => page.slug === slug);
}

export function getGuidePage(slug: string) {
  return guidePages.find((page) => page.slug === slug);
}

export function getFeaturePage(slug: string) {
  return featurePages.find((page) => page.slug === slug);
}
