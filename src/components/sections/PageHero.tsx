export interface PageHeroProps {
  title: string;
  subtitle: string;
  kicker?: string;
  metaItems?: string[];
}

export function PageHero({
  title,
  subtitle,
  kicker,
  metaItems = [],
}: PageHeroProps) {
  return (
    <section className="border-b border-border bg-paper-deep/55">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-9 sm:pt-14 sm:pb-12">
        <div className="max-w-3xl space-y-4">
          {kicker ? (
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-segara" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-segara">
                {kicker}
              </span>
            </div>
          ) : null}

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            {title}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-ink-muted">
            {subtitle}
          </p>
        </div>

        {metaItems.length > 0 ? (
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs sm:text-sm font-medium text-ink">
            {metaItems.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-4">
                <span>{item}</span>
                {idx < metaItems.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="text-ink-muted/45 select-none"
                  >
                    /
                  </span>
                ) : null}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
