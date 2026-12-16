"use client";

import {
  ArrowUpRight,
  Backpack,
  Check,
  Clock,
  Compass,
  MessageCircle,
  Minus,
  SlidersHorizontal,
  UserCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { TourItineraryTimeline } from "@/components/interactive/tour-dossier/TourItineraryTimeline";
import { AutoSlider } from "@/components/ui/AutoSlider";
import { HOME_SLIDER } from "@/config/sliders";
import { getDestinationAlt } from "@/data/destination-media";
import { siteConfig } from "@/data/site-config";
import type { TourPackage } from "@/data/types";
import { trackConversion } from "@/lib/meta-pixel";
import { ZONE_LABELS } from "@/lib/route-zones";
import { buildTourDossierMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export interface TourDetailContentProps {
  tour: TourPackage;
  variant: "page" | "modal";
  onCustomizeClick?: () => void;
  onOpenQuoteModal?: (tour: TourPackage) => void;
}

export function TourDetailContent({
  tour,
  variant,
  onCustomizeClick,
  onOpenQuoteModal,
}: TourDetailContentProps) {
  const regionLabel = ZONE_LABELS[tour.region];

  const sliderImages = useMemo(
    () =>
      tour.images.map((src, idx) => ({
        src,
        alt: getDestinationAlt(src, `${tour.title} photo ${idx + 1}`),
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
    <div className="space-y-7">
      <div data-dossier-gallery>
        <AutoSlider
          images={sliderImages}
          interval={HOME_SLIDER.interval}
          transition={HOME_SLIDER.transition}
          pauseOnHover
          showArrows
          showDots
          showCounter
          showProgress
          showPauseButton
          eagerFirst
          aspect={
            variant === "page"
              ? "aspect-[16/10] sm:aspect-[16/9]"
              : "aspect-[16/10]"
          }
          sizes={
            variant === "page"
              ? "(max-width: 1024px) 100vw, 960px"
              : "(max-width: 768px) 100vw, 640px"
          }
          ariaLabel={`${tour.title} photo gallery`}
          className="rounded-md border border-border"
        />
      </div>

      {variant === "page" ? (
        <header className="space-y-3 border-b border-border pb-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.15em] text-forest">
            <span>{regionLabel}</span>
            <span className="text-border">/</span>
            <span>
              {tour.category === "day-tour"
                ? "Private Tours with Wayan"
                : "Adventure & Local Experiences"}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.1] text-charcoal">
            {tour.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm font-medium text-charcoal">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-forest" aria-hidden="true" />
              <span>{tour.durationLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink-muted">
              <UserCheck className="h-4 w-4 text-forest" aria-hidden="true" />
              <span>{tour.serviceNote}</span>
            </span>
            {tour.minPax ? (
              <span className="inline-flex items-center gap-1.5 text-terracotta font-semibold">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Minimum {tour.minPax} guests</span>
              </span>
            ) : null}
          </div>
        </header>
      ) : null}

      <section className="space-y-2.5 border-b border-border pb-6">
        {variant === "modal" ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-semibold text-charcoal pb-1">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
              <span>{tour.durationLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink-muted">
              <UserCheck className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
              <span>{tour.serviceNote}</span>
            </span>
            {tour.minPax ? (
              <span className="inline-flex items-center gap-1.5 text-terracotta">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Min. {tour.minPax} guests</span>
              </span>
            ) : null}
          </div>
        ) : null}
        <h2 className="font-display text-xl font-semibold text-charcoal">
          About this tour
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
          {tour.summary}
        </p>
      </section>

      {tour.video?.src ? (
        <section className="space-y-2.5">
          <h2 className="font-display text-lg font-semibold text-charcoal">
            Short route clip
          </h2>
          <div className="overflow-hidden rounded-md border border-border bg-charcoal">
            <video
              src={tour.video.src}
              poster={tour.video.poster}
              controls
              playsInline
              preload="metadata"
              aria-label={tour.video.caption ?? `${tour.title} short clip`}
              className="aspect-video w-full object-cover"
            />
          </div>
          {tour.video.caption ? (
            <p className="text-xs text-ink-muted">{tour.video.caption}</p>
          ) : null}
        </section>
      ) : null}

      <TourItineraryTimeline stops={tour.stops} schedule={tour.schedule} />

      {tour.options?.length ? (
        <section className="rounded-md border border-border bg-surface p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-charcoal">
            <SlidersHorizontal
              className="h-4 w-4 text-forest"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-semibold">Options</h2>
          </div>
          <ul className="space-y-1.5 text-sm text-charcoal">
            {tour.options.map((opt) => (
              <li key={opt} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-forest"
                />
                <span>{opt}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
        <div className="space-y-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Included
          </h2>
          <ul className="space-y-2 text-sm text-charcoal">
            {tour.included.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
            Not included
          </h2>
          <ul className="space-y-2 text-sm text-ink-muted">
            {tour.excluded.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Minus
                  className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
        <div className="rounded-md border border-border bg-linen/55 p-4 sm:p-5 space-y-2">
          <div className="flex items-center gap-2 text-charcoal">
            <Clock className="h-4 w-4 text-forest" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold">Pick-up times</h2>
          </div>
          <ul className="space-y-1.5 text-sm text-ink-muted">
            {tour.pickup.map((slot) => (
              <li key={slot}>{slot}</li>
            ))}
          </ul>
        </div>

        {tour.bring?.length ? (
          <div className="rounded-md border border-border bg-linen/55 p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-charcoal">
              <Backpack className="h-4 w-4 text-forest" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold">
                What to bring
              </h2>
            </div>
            <ul className="space-y-1.5 text-sm text-ink-muted">
              {tour.bring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {variant === "page" ? (
        <div
          data-submit-zone
          className="sticky bottom-3 md:static z-20 rounded-md border border-border bg-ivory/95 p-3.5 sm:p-4 backdrop-blur-sm shadow-sm md:shadow-none"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversion({
                  contentName: `${tour.title} (Tour Page Quote WA)`,
                  category: "fixed_tour",
                  method: "whatsapp",
                })
              }
              className="group inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-whatsapp-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Ask Wayan for a quote</span>
              <ArrowUpRight
                className="h-4 w-4 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <Link
              href={`/custom-tour/?fromTour=${tour.slug}`}
              prefetch={false}
              onClick={onCustomizeClick}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-forest bg-surface px-4 py-2.5 text-sm font-semibold text-forest hover:bg-forest hover:text-white transition-colors"
            >
              <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Customize this route</span>
            </Link>

            {onOpenQuoteModal ? (
              <button
                type="button"
                onClick={() => onOpenQuoteModal(tour)}
                className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-border bg-surface px-4 py-2.5 text-xs sm:text-sm font-semibold text-charcoal hover:bg-linen transition-colors cursor-pointer"
              >
                Add date &amp; hotel details
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
