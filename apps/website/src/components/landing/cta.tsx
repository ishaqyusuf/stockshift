"use client";

import { LogEvents } from "@stockshift/events";
import { useTrack } from "@stockshift/events/client";
import { Button } from "@stockshift/ui";

export function LandingCTA() {
  const track = useTrack();

  return (
    <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-32 pt-16 sm:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-12 text-center shadow-lg transition-colors duration-300 dark:border-[#17332d] dark:bg-[#0b100e] dark:shadow-[0_24px_80px_rgba(0,155,152,0.14)]">
        <h2 className="mb-4 text-3xl font-extrabold leading-tight text-foreground sm:text-5xl">
          Put every rep, unit, sale, and closeout in one system.
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-base text-muted-foreground">
          Join the free beta. Start with mobile sales and inventory, then grow
          into admin reporting, subscriptions, and multi-business controls.
        </p>
        <a
          href="/signup"
          className="inline-block"
          onClick={() =>
            track({
              event: LogEvents.JoinFreeBeta.name,
              channel: LogEvents.JoinFreeBeta.channel,
              location: "landing_bottom",
            })
          }
        >
          <Button
            size="lg"
            className="h-14 px-8 text-base font-bold shadow-lg shadow-[#009b98]/20"
          >
            Start Free Beta
          </Button>
        </a>
      </div>
    </section>
  );
}
