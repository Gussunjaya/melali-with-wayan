"use client";

import { Check, Clock } from "lucide-react";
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

  return (
    <section className="border-y border-border bg-paper-deep/55 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div className="max-w-2xl space-y-2">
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
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper-deep transition-colors"
          >
            Browse all {tourPackages.length} tours
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((tour, index) => (
            <Reveal key={tour.id} delay={index * 0.06}>
              <Card className="flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-paper-deep">
                  <Image
                    src={tour.image.src}
                    alt={tour.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-5">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-segara">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{tour.durationLabel}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-ink">
                      {tour.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-ink-muted">
                      {tour.shortDescription}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {tour.highlights.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-ink"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-segara" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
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
