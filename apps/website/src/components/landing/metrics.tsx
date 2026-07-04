export function LandingMetrics() {
  return (
    <section className="relative z-10 border-y border-border bg-muted py-12 transition-colors duration-300">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 text-center sm:px-8 md:grid-cols-4">
        <div>
          <h3 className="mb-2 text-3xl font-extrabold text-foreground sm:text-4xl">
            Mobile
          </h3>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:text-sm">
            First Launch
          </p>
        </div>
        <div>
          <h3 className="mb-2 text-3xl font-extrabold text-primary sm:text-4xl">
            3+
          </h3>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:text-sm">
            Unit Sizes
          </p>
        </div>
        <div>
          <h3 className="mb-2 text-3xl font-extrabold text-foreground sm:text-4xl">
            Offline
          </h3>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:text-sm">
            Sales Queue
          </p>
        </div>
        <div>
          <h3 className="mb-2 text-3xl font-extrabold text-primary sm:text-4xl">
            Multi
          </h3>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:text-sm">
            Business Account
          </p>
        </div>
      </div>
    </section>
  );
}
