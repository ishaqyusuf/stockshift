export const memberServices = [
  { action: "clockIn", icon: "Clock", label: "Clock in", tone: "primary" },
  { action: "newSale", icon: "ShoppingCart", label: "New sale", tone: "success" },
  { action: "inventory", icon: "Boxes", label: "Inventory", tone: "accent" },
  { action: "closeout", icon: "ClipboardCheck", label: "Closeout", tone: "primary" },
  { action: "closeout", icon: "Banknote", label: "Cash count", tone: "success" },
  { action: "rebag", icon: "PackageOpen", label: "Rebag", tone: "accent" },
  { action: "inventory", icon: "Tags", label: "Price list", tone: "primary" },
  { action: "sync", icon: "RefreshCcw", label: "Sync", tone: "success" },
] as const;

export const adminStats = [
  { label: "Revenue today", value: "₦418k", detail: "Across 6 active reps" },
  {
    label: "Stock on hand",
    value: "312 bags",
    detail: "Main equivalent available",
  },
  { label: "Open shifts", value: "6", detail: "2 reps pending closeout" },
] as const;

export const adminExceptions = [
  {
    label: "Closeouts awaiting review",
    value: "2 accounts",
    detail: "Inventory variance is above the business tolerance.",
  },
  {
    label: "Low stock alerts",
    value: "3 products",
    detail: "Rabbit Grower 25kg is below the reorder point.",
  },
  {
    label: "Offline sync pending",
    value: "14 records",
    detail: "Sales and inventory movements are queued from mobile devices.",
  },
] as const;

export const detailSections = {
  commitments: {
    title: "New Sale",
    subtitle:
      "Record product, unit, quantity, customer, payment, and offline sync status.",
    rows: [
      "Rabbit Grower selected",
      "Half bag demo sale available",
      "Receipt queues offline",
    ],
  },
  financing: {
    title: "Inventory",
    subtitle:
      "Confirm opening stock, record deliveries, and rebag full units into smaller units.",
    rows: [
      "Opening count can be confirmed",
      "Rebag movement queues offline",
      "Current stock updates locally",
    ],
  },
  shares: {
    title: "Closeout",
    subtitle:
      "End the shift with cash, transfer, credit, and inventory counts reconciled.",
    rows: [
      "Cash total comes from recorded sales",
      "Inventory variance stays visible",
      "Closeout queues for admin review",
    ],
  },
  members: {
    title: "Sales Reps",
    subtitle:
      "Add reps, monitor clock-ins, assign businesses, and review shift health.",
    rows: [
      "6 reps clocked in",
      "2 closeouts pending",
      "1 missed opening inventory",
    ],
  },
  finance: {
    title: "Products",
    subtitle:
      "Manage products, units, price history, deliveries, and rebagging rules.",
    rows: [
      "Rabbit Feed has 3 unit sizes",
      "Current bag price ₦7,500",
      "Price history retained",
    ],
  },
  reports: {
    title: "Reports",
    subtitle:
      "Review sales, inventory, rep performance, and end-of-day closeout reports.",
    rows: [
      "Daily sales summary",
      "Inventory variance report",
      "Rep productivity view",
    ],
  },
};
