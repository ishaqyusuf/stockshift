import { Card, CardContent, CardHeader, CardTitle } from "@stockshift/ui";
import {
  BadgeCheck,
  Boxes,
  Building2,
  Clock3,
  History,
  WifiOff,
} from "lucide-react";

export function LandingFeatures() {
  const features = [
    {
      title: "Flexible Unit Setup",
      description:
        "Create a main unit like bag, then add half bag, quarter bag, pack, bottle, case, or any reusable conversion template.",
      icon: <Boxes className="h-6 w-6" />,
    },
    {
      title: "Sales Rep Clock-In",
      description:
        "Reps confirm opening inventory at the start of the day and close with counted stock, cash, transfer, and credit totals.",
      icon: <Clock3 className="h-6 w-6" />,
    },
    {
      title: "Price History",
      description:
        "Keep a dated price record for every product and unit so old sales stay auditable when prices change.",
      icon: <History className="h-6 w-6" />,
    },
    {
      title: "Offline Selling",
      description:
        "Record sales, stock counts, and closeouts without a connection, then sync with idempotency and conflict review.",
      icon: <WifiOff className="h-6 w-6" />,
    },
    {
      title: "Multi-Business Accounts",
      description:
        "One account can register and switch between multiple businesses, each with its own reps, products, and inventory.",
      icon: <Building2 className="h-6 w-6" />,
    },
    {
      title: "Admin Control",
      description:
        "Owners add reps, monitor shift status, review discrepancies, record deliveries, and approve rebagging movement.",
      icon: <BadgeCheck className="h-6 w-6" />,
    },
  ];

  return (
    <section
      id="features"
      className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-8"
    >
      <div className="mb-16 text-center">
        <h2 className="mb-4 text-3xl font-extrabold text-foreground sm:text-4xl lg:text-5xl">
          Built for Real Stock Movement
        </h2>
        <p className="mx-auto max-w-xl text-muted-foreground">
          Start with rabbit feed, rice, grain, retail packs, or any product
          where reps sell from shared inventory in flexible unit sizes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card
            key={feature.title}
            className="bg-card shadow-sm transition-all duration-300 hover:border-[#009b98]/40 dark:shadow-none"
          >
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                {feature.icon}
              </div>
              <CardTitle className="text-xl font-bold text-foreground">
                {feature.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
