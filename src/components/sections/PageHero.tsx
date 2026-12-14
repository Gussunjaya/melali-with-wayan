import { Check } from "lucide-react";

export interface PageHeroProps {
  title: string;
  subtitle: string;
  trustChips?: string[];
  badge?: string;
}

export function PageHero({
  title,
  subtitle,
  trustChips = [],
  badge,
}: PageHeroProps) {
  return (
    <section className="border-b border-border bg-paper-deep/65">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 sm:py-14">
        <div className="max-w-3xl space-y-3.5">
          {badge ? (
            <span className="inline-flex items-center rounded-full border border-segara/25 bg-segara/10 px-3 py-1 text-xs font-semibold text-segara">
              {badge}
            </span>
          ) : null}

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
            {title}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-ink-muted">
            {subtitle}
          </p>

          {trustChips.length > 0 ? (
            <ul className="flex flex-wrap gap-2 pt-1">
              {trustChips.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs sm:text-sm font-medium text-ink"
                >
                  <Check className="h-3.5 w-3.5 text-segara" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
