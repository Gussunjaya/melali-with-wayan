"use client";

import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TourInquiryModal } from "@/components/interactive/TourInquiryModal";
import { TourDossierDrawer } from "@/components/interactive/tour-dossier/TourDossierDrawer";
import { useTourModalHistory } from "@/components/interactive/tour-dossier/useTourModalHistory";
import { tourPackages } from "@/data/tour-packages";
import type { TourCategory, TourPackage } from "@/data/types";
import { TourCard } from "./TourCard";

const CATEGORY_TABS: readonly {
  value: "all" | TourCategory;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "day-tour", label: "Day Tours" },
  { value: "sunrise-adventure", label: "Sunrise & Adventure" },
];

export function FeaturedTours() {
  const [category, setCategory] = useState<"all" | TourCategory>("all");
  const { activeTour: dossierTour, openTour, closeTour } = useTourModalHistory();
  const [quoteTour, setQuoteTour] = useState<TourPackage | null>(null);

  const previewTours = useMemo(() => {
    if (category === "all") {
      const dayTours = tourPackages
        .filter((t) => t.category === "day-tour")
        .slice(0, 3);
      const adventures = tourPackages
        .filter((t) => t.category === "sunrise-adventure")
        .slice(0, 3);
      return [...dayTours, ...adventures];
    }
    return tourPackages.filter((t) => t.category === category).slice(0, 6);
  }, [category]);

  return (
    <section className="border-y border-border bg-linen/55 py-12 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal">
              Bali tour packages and sunrise trips
            </h2>
            <p className="text-base text-ink-muted">
              Every tour is quote-based on WhatsApp with private transport,
              honest timing, and flexible stops.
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

        <div
          role="group"
          aria-label="Filter preview tours by category"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(tab.value)}
                className={`relative min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "text-white"
                    : "border border-border bg-surface text-charcoal hover:bg-linen"
                }`}
              >
                {active ? (
                  <m.span
                    layoutId="home-tour-category-tab"
                    transition={{
                      type: "spring",
                      stiffness: 450,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-md bg-forest"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr items-stretch">
          {previewTours.map((tour, index) => (
            <TourCard
              key={tour.slug}
              tour={tour}
              index={index}
              onOpenDetail={openTour}
              onOpenQuoteModal={setQuoteTour}
            />
          ))}
        </div>
      </div>

      <TourDossierDrawer
        tour={dossierTour}
        onClose={closeTour}
        onOpenQuoteModal={(tour) => setQuoteTour(tour)}
      />

      <TourInquiryModal
        tour={quoteTour}
        onClose={() => setQuoteTour(null)}
      />
    </section>
  );
}
