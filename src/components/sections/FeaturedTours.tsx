"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { TourInquiryModal } from "@/components/interactive/TourInquiryModal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { tourPackages } from "@/data/tour-packages";
import type { TourPackage } from "@/data/types";

export function FeaturedTours() {
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const featured = tourPackages.filter((t) => t.featured).slice(0, 3);
  const leadTour = featured[0];
  const secondaryTours = featured.slice(1);

  return (
    <section className="border-y border-border bg-paper-deep/55 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-segara" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-segara">
                Regional Routes
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              Popular private Bali day routes
            </h2>
            <p className="text-base text-ink-muted">
              Start with a proven route or customize any stop. Ask Wayan for a
              direct vehicle quote on WhatsApp.
            </p>
          </div>
          <Link
            href="/tours"
            prefetch={false}
            className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper-deep hover:border-ink/30 transition-colors"
          >
            <span>Browse all {tourPackages.length} tours</span>
            <ArrowUpRight
              className="h-4 w-4 text-segara transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {leadTour ? (
          <Reveal>
            <Card className="group grid overflow-hidden lg:grid-cols-12">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:col-span-7 overflow-hidden bg-paper-deep">
                <Image
                  src={leadTour.image.src}
                  alt={leadTour.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 space-y-6">
                <div className="space-y-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-segara">
                    01 / {leadTour.durationLabel}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-ink">
                    {leadTour.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                    {leadTour.shortDescription}
                  </p>
                  <ul className="space-y-2 border-t border-border pt-3.5">
                    {leadTour.highlights.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-ink"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-segara"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={() => setSelectedTour(leadTour)}
                  >
                    Ask Wayan for a Quote
                  </Button>
                </div>
              </div>
            </Card>
          </Reveal>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2">
          {secondaryTours.map((tour, index) => (
            <Reveal key={tour.id} delay={index * 0.06}>
              <Card className="group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-deep">
                  <Image
                    src={tour.image.src}
                    alt={tour.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                  <div className="space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-segara">
                      0{index + 2} / {tour.durationLabel}
                    </p>

                    <h3 className="font-display text-2xl font-semibold text-ink">
                      {tour.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-ink-muted">
                      {tour.shortDescription}
                    </p>

                    <ul className="space-y-1.5 border-t border-border/80 pt-3">
                      {tour.highlights.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-ink"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-segara"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1">
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => setSelectedTour(tour)}
                    >
                      Ask Wayan for a Quote
                    </Button>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>

      <TourInquiryModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
      />
    </section>
  );
}
