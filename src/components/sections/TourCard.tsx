"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useMemo } from "react";
import { AutoSlider } from "@/components/ui/AutoSlider";
import { CARD_SLIDER } from "@/config/sliders";
import { getDestinationAlt } from "@/data/destination-media";
import { siteConfig } from "@/data/site-config";
import type { TourPackage } from "@/data/types";
import { trackConversion } from "@/lib/meta-pixel";
import { REGION_SHORT_LABELS, ZONE_LABELS } from "@/lib/route-zones";
import { buildTourDossierMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export interface TourCardProps {
  tour: TourPackage;
  index?: number;
  eagerImage?: boolean;
  headingAs?: "h2" | "h3";
  onOpenDetail: (tour: TourPackage) => void;
  onOpenQuoteModal?: (tour: TourPackage) => void;
}

export function TourCard({
  tour,
  index = 0,
  eagerImage = false,
  headingAs = "h3",
  onOpenDetail,
}: TourCardProps) {
  const HeadingTag = headingAs;
  const regionLabel = ZONE_LABELS[tour.region];
  const visibleStops = tour.stops.slice(0, 3);
  const extraCount = Math.max(0, tour.stops.length - visibleStops.length);

  const sliderImages = useMemo(
    () =>
      tour.images.map((src, idx) => ({
        src,
        alt: getDestinationAlt(src, `${tour.title} stop ${idx + 1}`),
      })),
    [tour.images, tour.title]
  );

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    buildTourDossierMessage({
      packageTitle: tour.title,
      regionLabel,
      durationLabel: tour.durationLabel,
    })
  );

  return (
    <article
      data-tour-card={tour.slug}
      className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface transition-colors hover:border-charcoal/35"
    >
      <AutoSlider
        images={sliderImages}
        interval={CARD_SLIDER.interval}
        transition={CARD_SLIDER.transition}
        pauseOnHover
        showDots
        aspect="aspect-[4/3]"
        startDelay={index * 400}
        eagerFirst={eagerImage}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        ariaLabel={`${tour.title} photo gallery`}
        onContainerClick={() => onOpenDetail(tour)}
        className="shrink-0"
      />

      <div className="flex flex-1 flex-col p-5 space-y-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">
          <span className="truncate">{REGION_SHORT_LABELS[tour.region]}</span>
          <span className="shrink-0 text-ink-muted">
            {tour.category === "day-tour"
              ? "Private with Wayan"
              : "Adventure & Local"}
          </span>
        </div>

        <HeadingTag
          onClick={() => onOpenDetail(tour)}
          className="font-display text-xl font-semibold leading-snug text-charcoal line-clamp-2 min-h-[3.25rem] cursor-pointer hover:text-forest transition-colors"
        >
          {tour.title}
        </HeadingTag>

        <p className="text-sm leading-relaxed text-ink-muted line-clamp-2 min-h-[2.8rem]">
          {tour.summary}
        </p>

        <ul aria-label="Key stops" className="flex flex-wrap gap-1.5 pt-0.5">
          {visibleStops.map((stop) => (
            <li
              key={stop}
              className="max-w-full truncate rounded-sm border border-border bg-ivory px-2 py-1 text-xs font-medium text-charcoal"
            >
              {stop}
            </li>
          ))}
          {extraCount > 0 ? (
            <li className="rounded-sm border border-border bg-linen px-2 py-1 text-xs font-semibold text-forest">
              +{extraCount} more
            </li>
          ) : null}
        </ul>

        <div className="mt-auto border-t border-border/80 pt-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-ink-muted">
            <span>{tour.durationLabel}</span>
            {tour.minPax ? (
              <span className="font-semibold text-terracotta">
                Min. {tour.minPax} guests
              </span>
            ) : (
              <span>Private car</span>
            )}
          </div>

          <p className="text-[11px] text-ink-muted truncate">
            {tour.serviceNote}
          </p>

          <div className="flex items-center gap-2 pt-0.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversion({
                  contentName: `${tour.title} (Card Quote WA)`,
                  category: "fixed_tour",
                  method: "whatsapp",
                })
              }
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md bg-whatsapp px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-whatsapp-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Ask Wayan for a quote</span>
            </a>

            <button
              type="button"
              aria-label={`Details for ${tour.title}`}
              onClick={() => onOpenDetail(tour)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 rounded-md border border-border bg-surface px-3 py-2 text-xs font-semibold text-charcoal hover:bg-linen transition-colors cursor-pointer"
            >
              <span>Details</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
