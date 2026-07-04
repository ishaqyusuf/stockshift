type Stat = {
  label: string;
  value: string;
  detail: string;
};

type Section = {
  title: string;
  description: string;
  rows: string[];
};

export type StaticPageConfig = {
  badge: string;
  title: string;
  description: string;
  primaryAction?: string;
  secondaryAction?: string;
  stats: Stat[];
  sections: Section[];
};

export function StaticStockShiftPage({
  badge,
  description,
  primaryAction,
  secondaryAction,
  sections,
  stats,
  title,
}: StaticPageConfig) {
  return (
    <div className="space-y-6 py-4">
      <section className="border-b border-border pb-6">
        <div className="mb-3 inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {badge}
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>
          {(primaryAction || secondaryAction) && (
            <div className="flex flex-wrap gap-2">
              {secondaryAction && (
                <button
                  className="h-10 rounded-md border border-border px-4 text-sm font-medium text-foreground"
                  type="button"
                >
                  {secondaryAction}
                </button>
              )}
              {primaryAction && (
                <button
                  className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
                  type="button"
                >
                  {primaryAction}
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            className="rounded-md border border-border bg-card p-4"
            key={stat.label}
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              {stat.value}
            </p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {stat.detail}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {sections.map((section) => (
          <div
            className="rounded-md border border-border bg-card p-5"
            key={section.title}
          >
            <h2 className="text-lg font-semibold text-foreground">
              {section.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {section.description}
            </p>
            <div className="mt-4 grid gap-2">
              {section.rows.map((row) => (
                <div
                  className="rounded-md bg-muted px-3 py-2 text-sm text-foreground"
                  key={row}
                >
                  {row}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
