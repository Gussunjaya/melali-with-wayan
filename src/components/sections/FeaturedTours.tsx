"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { TourInquiryModal } from "@/components/interactive/TourInquiryModal";
import { TourDossierDrawer } from "@/components/interactive/tour-dossier/TourDossierDrawer";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getDestinationAlt } from "@/data/destination-media";
import { tourPackages } from "@/data/tour-packages";
import type { TourPackage } from "@/data/types";
import { ZONE_LABELS } from "@/lib/route-zones";

export function FeaturedTours() {
  const [dossierTour, setDossierTour] = useState<TourPackage | null>(null);
  const [quoteTour, setQuoteTour] = useState<TourPackage | null>(null);
  const featured = tourPackages.slice(0, 3);
  const leadTour = featured[0];
  const secondaryLeft = featured[1];
  const secondaryRight = featured[2];

  return (
    <section className="border-y border-border bg-linen/55 py-12 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal">
              Popular private Bali day routes
            </h2>
            <p className="text-base text-ink-muted">
              Open any tour for full stop notes and photo galleries, or ask
              Wayan for a direct vehicle quote on WhatsApp.
            </p>
          </div>
          <Link
            href="/tours"
            prefetch={false}
            className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-charcoal hover:bg-linen hover:border-charcoal/35 transition-colors"
          >
            <span>Browse all {tourPackages.length} tours</span>
            <ArrowUpRight
              className="h-4 w-4 text-forest transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {leadTour ? (
          <Reveal>
            <article className="group grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
              <button
                type="button"
                onClick={() => setDossierTour(leadTour)}
                aria-label={`Open full details for ${leadTour.title}`}
                className="relative aspect-[16/10] lg:col-span-7 overflow-hidden rounded-md border border-border bg-surface text-left cursor-pointer"
              >
                <Image
                  src={leadTour.images[0]}
                  alt={getDestinationAlt(leadTour.images[0], leadTour.title)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </button>

              <div className="flex flex-col justify-between lg:col-span-5 space-y-5">
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                    {ZONE_LABELS[leadTour.region]} / {leadTour.durationLabel}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-charcoal">
                    <button
                      type="button"
                      onClick={() => setDossierTour(leadTour)}
                      className="text-left hover:text-forest transition-colors cursor-pointer"
                    >
                      {leadTour.title}
                    </button>
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                    {leadTour.summary}
                  </p>
                  <ul className="space-y-2 border-t border-border pt-3.5">
                    {leadTour.stops.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-charcoal"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Button
                    variant="primary"
                    size="md"
                    className="flex-1"
                    onClick={() => setDossierTour(leadTour)}
                  >
                    View Route &amp; Photos
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => setQuoteTour(leadTour)}
                  >
                    Ask Wayan for a Quote
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ) : null}

        {secondaryLeft || secondaryRight ? (
          <div className="grid gap-8 border-t border-border pt-8 lg:grid-cols-12 lg:gap-0">
            {secondaryLeft ? (
              <Reveal className="lg:col-span-7 lg:pr-8">
                <article className="group flex h-full flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setDossierTour(secondaryLeft)}
                      aria-label={`Open full details for ${secondaryLeft.title}`}
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-surface text-left cursor-pointer"
                    >
                      <Image
                        src={secondaryLeft.images[0]}
                        alt={getDestinationAlt(
                          secondaryLeft.images[0],
                          secondaryLeft.title
                        )}
                        fill
                        sizes="(max-width: 1024px) 100vw, 56vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="space-y-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                        {ZONE_LABELS[secondaryLeft.region]} /{" "}
                        {secondaryLeft.durationLabel}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-charcoal">
                        <button
                          type="button"
                          onClick={() => setDossierTour(secondaryLeft)}
                          className="text-left hover:text-forest transition-colors cursor-pointer"
                        >
                          {secondaryLeft.title}
                        </button>
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                        {secondaryLeft.summary}
                      </p>
                      <ul className="space-y-1.5 border-t border-border/80 pt-3">
                        {secondaryLeft.stops.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-charcoal"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Button
                      variant="primary"
                      onClick={() => setDossierTour(secondaryLeft)}
                    >
                      View Route &amp; Photos
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setQuoteTour(secondaryLeft)}
                    >
                      Ask Wayan for a Quote
                    </Button>
                  </div>
                </article>
              </Reveal>
            ) : null}

            {secondaryRight ? (
              <Reveal
                delay={0.06}
                className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:col-span-5 lg:pl-8"
              >
                <article className="group flex h-full flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setDossierTour(secondaryRight)}
                      aria-label={`Open full details for ${secondaryRight.title}`}
                      className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-border bg-surface text-left cursor-pointer"
                    >
                      <Image
                        src={secondaryRight.images[0]}
                        alt={getDestinationAlt(
                          secondaryRight.images[0],
                          secondaryRight.title
                        )}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="space-y-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                        {ZONE_LABELS[secondaryRight.region]} /{" "}
                        {secondaryRight.durationLabel}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-charcoal">
                        <button
                          type="button"
                          onClick={() => setDossierTour(secondaryRight)}
                          className="text-left hover:text-forest transition-colors cursor-pointer"
                        >
                          {secondaryRight.title}
                        </button>
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                        {secondaryRight.summary}
                      </p>
                      <ul className="space-y-1.5 border-t border-border/80 pt-3">
                        {secondaryRight.stops.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-charcoal"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Button
                      variant="primary"
                      onClick={() => setDossierTour(secondaryRight)}
                    >
                      View Route &amp; Photos
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setQuoteTour(secondaryRight)}
                    >
                      Ask Wayan for a Quote
                    </Button>
                  </div>
                </article>
              </Reveal>
            ) : null}
          </div>
        ) : null}
      </div>

      <TourDossierDrawer
        tour={dossierTour}
        onClose={() => setDossierTour(null)}
        onOpenQuoteModal={(tour) => setQuoteTour(tour)}
      />

      <TourInquiryModal
        tour={quoteTour}
        onClose={() => setQuoteTour(null)}
      />
    </section>
  );
}
