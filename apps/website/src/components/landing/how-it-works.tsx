export function LandingHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative z-10 border-y border-border bg-muted py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-20 text-center">
          <h2 className="mb-4 text-3xl font-extrabold text-foreground sm:text-4xl lg:text-5xl">
            Launch the Daily Sales Loop
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            StockShift starts with the operating rhythm your reps already use:
            stock in, sales out, account closed, inventory confirmed.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-xl font-bold text-primary">
              1
            </div>
            <h3 className="mb-2 text-xl font-bold text-foreground">
              Set Products and Units
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Add the business, product, base unit, half and quarter units,
              conversion rules, starting price, and inventory baseline.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-xl font-bold text-primary">
              2
            </div>
            <h3 className="mb-2 text-xl font-bold text-foreground">
              Sell Through Mobile
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Reps clock in, confirm opening stock, record sales by unit, and
              keep working offline when network quality drops.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-xl font-bold text-primary">
              3
            </div>
            <h3 className="mb-2 text-xl font-bold text-foreground">
              Close and Reconcile
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              End the day with counted inventory, payment totals, closeout
              review, discrepancy notes, and admin confirmation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
