import { Reveal } from "@/components/ui/Reveal";
import {
  directExpectations,
  testimonials,
} from "@/data/testimonials-gallery";

export interface TestimonialGridProps {
  limit?: number;
  title?: string;
  subtitle?: string;
}

export function TestimonialGrid({
  limit,
  title,
  subtitle,
}: TestimonialGridProps) {
  const hasVerifiedReviews = testimonials.length > 0;

  if (!hasVerifiedReviews) {
    return (
      <section className="border-t border-border bg-linen/45 py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-2.5">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-charcoal">
                Direct With Wayan: What to Expect
              </h2>
              <p className="max-w-sm text-sm sm:text-base leading-relaxed text-ink-muted">
                Clear communication, honest route timing, and one private car
                from WhatsApp chat to drop-off.
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
              {directExpectations.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <article className="border-t border-border pt-4 space-y-1.5">
                    <h3 className="font-display text-xl font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                      {item.detail}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const items = limit ? testimonials.slice(0, limit) : testimonials;
  const lead = items[0];
  const rest = items.slice(1);
  const heading = title ?? "Kind words from travelers";
  const subheading =
    subtitle ??
    "Notes from guests who spent their Bali days on the road with Wayan.";

  return (
    <section className="border-t border-border bg-linen/45 py-12 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-7 sm:space-y-9">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal">
            {heading}
          </h2>
          <p className="text-base text-ink-muted">{subheading}</p>
        </div>

        {limit === 3 && lead ? (
          <Reveal>
            <div className="grid gap-8 border-t border-border pt-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-7 lg:border-r lg:border-border lg:pr-10 space-y-6">
                <p className="font-display text-2xl sm:text-[1.75rem] leading-[1.35] text-charcoal">
                  &ldquo;{lead.quote}&rdquo;
                </p>
                <div className="border-t border-border/70 pt-4">
                  <p className="text-sm font-semibold text-charcoal">
                    {lead.guestName}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {lead.country} / {lead.tripType}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border lg:col-span-5">
                {rest.map((item, idx) => (
                  <div key={item.id} className={idx === 0 ? "pb-6" : "pt-6"}>
                    <p className="text-sm sm:text-base leading-relaxed text-charcoal">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <p className="mt-3 text-sm font-semibold text-charcoal">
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
                  <p className="text-base leading-relaxed text-charcoal">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">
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
