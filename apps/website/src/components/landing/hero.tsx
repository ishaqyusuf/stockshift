"use client";

import { LogEvents } from "@stockshift/events";
import { useTrack } from "@stockshift/events/client";
import { Button } from "@stockshift/ui";
import { ArrowRight } from "lucide-react";

const inventoryRows = [
  ["Rabbit Grower 25kg", "28 bags", "18 half", "8 quarter"],
  ["Starter Feed 20kg", "16 bags", "10 half", "12 quarter"],
  ["Layer Mash 25kg", "42 bags", "6 half", "0 quarter"],
] as const;

export function LandingHero() {
  const track = useTrack();

  const showPricing = () => {
    track({
      event: LogEvents.PricingViewed.name,
      channel: LogEvents.PricingViewed.channel,
      location: "landing_hero",
    });

    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-16 text-center sm:px-8 sm:pt-20">
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#009b98]/25 bg-[#eef8f0] px-3 py-1.5 text-sm font-medium text-[#17232b] transition-colors duration-300 dark:border-[#009b98]/35 dark:bg-[#0c1815] dark:text-[#dff8ee]">
        <span className="h-2 w-2 rounded-full bg-[#009b98]" />
        <span>Mobile-first launch for sales reps and small distributors</span>
      </div>

      <h1 className="mx-auto mb-6 max-w-5xl text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
        StockShift
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#009b98] via-[#4bbbaa] to-[#a9d3b7]">
          sells stock by any unit
        </span>
      </h1>

      <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
        Set products, units, prices, deliveries, rebagging rules, sales reps,
        clock-ins, closeouts, and offline sync for businesses selling bags, half
        bags, quarter bags, packs, bottles, cases, or custom units.
      </p>

      <div className="mb-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button
          asChild
          size="lg"
          className="flex h-14 w-full items-center justify-center gap-2 px-8 text-base font-bold shadow-lg shadow-[#009b98]/20 sm:w-auto"
        >
          <a
            href="/signup"
            className="w-full sm:w-auto"
            onClick={() =>
              track({
                event: LogEvents.JoinFreeBeta.name,
                channel: LogEvents.JoinFreeBeta.channel,
                location: "landing_hero",
              })
            }
          >
            Start Free Beta
            <ArrowRight className="ml-1 h-5 w-5" />
          </a>
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="h-14 w-full px-8 text-base font-bold sm:w-auto"
          onClick={showPricing}
        >
          See SaaS Plans
        </Button>
      </div>

      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card p-4 text-left shadow-xl backdrop-blur-sm transition-colors duration-300 dark:border-[#17332d] dark:bg-[#0b100e] dark:shadow-[0_24px_80px_rgba(0,155,152,0.14)]">
        <div className="mb-4 flex items-center gap-2 border-b border-border pb-3">
          <span className="h-3 w-3 rounded-full bg-red-500/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <span className="h-3 w-3 rounded-full bg-green-500/80" />
          <span className="ml-4 font-mono text-xs text-muted-foreground">
            app.stockshift.co/mobile-shift
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-xl border border-border bg-background p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase text-muted-foreground">
                  Yusuf Sales
                </p>
                <h3 className="text-xl font-bold text-foreground">
                  Open shift
                </h3>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                Offline ready
              </span>
            </div>
            <div className="grid gap-3">
              {[
                ["Sales today", "₦86,000"],
                ["Expected cash", "₦52,500"],
                ["Queued sync", "3 records"],
                ["Closeout status", "Inventory due"],
              ].map(([label, value]) => (
                <div
                  className="flex items-center justify-between rounded-lg bg-muted px-3 py-3"
                  key={label}
                >
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <span className="text-sm font-bold text-foreground">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase text-muted-foreground">
                  Morning Feed Depot
                </p>
                <h3 className="text-xl font-bold text-foreground">
                  Unit inventory
                </h3>
              </div>
              <span className="rounded-full border border-[#009b98]/25 px-3 py-1 text-xs font-bold text-primary">
                Price history on
              </span>
            </div>
            <div className="grid gap-2">
              {inventoryRows.map(([product, bag, half, quarter]) => (
                <div
                  className="grid grid-cols-[1.2fr_0.7fr_0.7fr_0.7fr] items-center gap-2 rounded-lg border border-border px-3 py-3 text-sm"
                  key={product}
                >
                  <span className="font-semibold text-foreground">
                    {product}
                  </span>
                  <span className="text-muted-foreground">{bag}</span>
                  <span className="text-muted-foreground">{half}</span>
                  <span className="text-muted-foreground">{quarter}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
