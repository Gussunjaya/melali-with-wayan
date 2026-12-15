import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials-gallery";

export interface TestimonialGridProps {
  limit?: number;
  title?: string;
  subtitle?: string;
}

export function TestimonialGrid({
  limit,
  title = "Kind words from travelers",
  subtitle = "Notes from guests who spent their Bali days on the road with Wayan.",
}: TestimonialGridProps) {
  const items = limit ? testimonials.slice(0, limit) : testimonials;
  const lead = items[0];
  const rest = items.slice(1);

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-senja" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-segara">
              Guest Notes
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            {title}
          </h2>
          <p className="text-base text-ink-muted">{subtitle}</p>
        </div>

        {limit === 3 && lead ? (
          <Reveal>
            <div className="grid gap-8 border-t border-border pt-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-7 lg:border-r lg:border-border lg:pr-10 space-y-6">
                <p className="font-display text-2xl sm:text-[1.75rem] leading-[1.35] text-ink">
                  &ldquo;{lead.quote}&rdquo;
                </p>
                <div className="border-t border-border/70 pt-4">
                  <p className="text-sm font-semibold text-ink">
                    {lead.guestName}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {lead.country} / {lead.tripType}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border lg:col-span-5">
                {rest.map((item, idx) => (
                  <div
                    key={item.id}
                    className={idx === 0 ? "pb-6" : "pt-6"}
                  >
                    <p className="text-sm sm:text-base leading-relaxed text-ink">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <p className="mt-3 text-sm font-semibold text-ink">
                      {item.guestName}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {item.country} / {item.tripType}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-x-10 gap-y-8 border-t border-border pt-8 md:grid-cols-2">
            {items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <article className="flex h-full flex-col justify-between border-b border-border pb-6 space-y-4">
                  <p className="text-base leading-relaxed text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {item.guestName}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {item.country} / {item.tripType}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
