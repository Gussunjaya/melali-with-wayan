import { Quote } from "lucide-react";
import { Card } from "@/components/ui/Card";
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
  subtitle = "Sample guest feedback formatted for launch—replace with Wayan's verified guest reviews.",
}: TestimonialGridProps) {
  const items = limit ? testimonials.slice(0, limit) : testimonials;

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl space-y-2 mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            {title}
          </h2>
          <p className="text-base text-ink-muted">{subtitle}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <Card className="flex h-full flex-col justify-between p-6 space-y-4">
                <div className="space-y-3">
                  <Quote className="h-6 w-6 text-senja/75" />
                  <p className="text-sm sm:text-base leading-relaxed text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-border pt-3">
                  <p className="text-sm font-semibold text-ink">
                    {item.guestName}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {item.country} — {item.tripType}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
