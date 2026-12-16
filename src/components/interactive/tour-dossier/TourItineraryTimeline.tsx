import Image from "next/image";
import type { TourItineraryStop } from "@/data/types";

export interface TourItineraryTimelineProps {
  stops: TourItineraryStop[];
}

export function TourItineraryTimeline({ stops }: TourItineraryTimelineProps) {
  if (stops.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="font-display text-xl font-semibold text-charcoal">
        Route itinerary stops
      </h3>

      <ol className="relative space-y-5 border-l border-border pl-5 sm:pl-6">
        {stops.map((stop, idx) => (
          <li key={stop.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[25px] sm:-left-[29px] top-1.5 h-2 w-2 bg-forest"
            />

            <div className="flex flex-col sm:flex-row gap-3.5 sm:items-start">
              <div className="relative aspect-[4/3] w-full sm:w-28 shrink-0 overflow-hidden rounded-md border border-border bg-linen">
                <Image
                  src={stop.image.src}
                  alt={stop.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 112px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest tabular-nums">
                  Stop {String(idx + 1).padStart(2, "0")}
                </p>
                <h4 className="font-display text-base sm:text-lg font-semibold text-charcoal leading-snug">
                  {stop.title}
                </h4>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {stop.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
