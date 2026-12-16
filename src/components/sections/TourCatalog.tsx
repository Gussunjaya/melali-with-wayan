"use client";

import { m } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { TourInquiryModal } from "@/components/interactive/TourInquiryModal";
import { TourDossierDrawer } from "@/components/interactive/tour-dossier/TourDossierDrawer";
import { useTourModalHistory } from "@/components/interactive/tour-dossier/useTourModalHistory";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { tourPackages } from "@/data/tour-packages";
import type { Region, TourCategory, TourPackage } from "@/data/types";
import { TourCard } from "./TourCard";

const CATEGORY_OPTIONS: readonly {
  value: "all" | TourCategory;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "day-tour", label: "Private Tours with Wayan" },
  { value: "sunrise-adventure", label: "Adventure & Local Experiences" },
];

const REGION_OPTIONS: readonly { value: "all" | Region; label: string }[] = [
  { value: "all", label: "All Regions" },
  { value: "ubud", label: "Ubud" },
  { value: "highlands", label: "Highlands" },
  { value: "east", label: "East Bali" },
  { value: "north", label: "North Bali" },
  { value: "west", label: "West & Tanah Lot" },
  { value: "south", label: "South & Uluwatu" },
];

export function TourCatalog() {
  const [category, setCategory] = useState<"all" | TourCategory>("all");
  const [region, setRegion] = useState<"all" | Region>("all");
  const { activeTour: dossierTour, openTour, closeTour } = useTourModalHistory();
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const regionParam = params.get("region");
    const catParam = params.get("category");
    const validRegion = REGION_OPTIONS.some((o) => o.value === regionParam)
      ? (regionParam as "all" | Region)
      : null;
    const validCategory = CATEGORY_OPTIONS.some((o) => o.value === catParam)
      ? (catParam as "all" | TourCategory)
      : null;
    if (!validRegion && !validCategory) return;
    const frame = window.requestAnimationFrame(() => {
      if (validRegion) setRegion(validRegion);
      if (validCategory) setCategory(validCategory);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const syncFilterUrl = (
    nextCategory: "all" | TourCategory,
    nextRegion: "all" | Region
  ) => {
    const params = new URLSearchParams(window.location.search);
    if (nextCategory === "all") params.delete("category");
    else params.set("category", nextCategory);
    if (nextRegion === "all") params.delete("region");
    else params.set("region", nextRegion);
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  };

  const filtered = useMemo(
    () =>
      tourPackages.filter(
        (tour) =>
          (category === "all" || tour.category === category) &&
          (region === "all" || tour.region === region)
      ),
    [category, region]
  );

  return (
    <section className="py-6 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-6 sm:space-y-8">
        <div className="rounded-md border border-border bg-surface p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="group"
              aria-label="Filter by tour type"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORY_OPTIONS.map((opt) => {
                const active = category === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setCategory(opt.value);
                      syncFilterUrl(opt.value, region);
                    }}
                    className={`relative min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "border border-border bg-ivory/70 text-charcoal hover:bg-linen"
                    }`}
                  >
                    {active ? (
                      <m.span
                        layoutId="catalog-category-tab"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-forest"
                      />
                    ) : null}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-ink-muted tabular-nums">
              Showing {filtered.length} of {tourPackages.length} tours
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter by Bali region"
            className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap gap-1.5 border-t border-border/70 pt-3"
          >
            {REGION_OPTIONS.map((opt) => {
              const active = region === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setRegion(opt.value);
                    syncFilterUrl(category, opt.value);
                  }}
                  className={`relative min-h-[40px] shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "text-white"
                      : "border border-border bg-ivory/60 text-charcoal hover:bg-linen"
                  }`}
                >
                  {active ? (
                    <m.span
                      layoutId="catalog-region-tab"
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-charcoal"
                    />
                  ) : null}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <Card className="p-8 text-center space-y-3">
            <p className="font-display text-xl font-semibold text-ink">
              No preset tours match that combination
            </p>
            <p className="text-sm text-ink-muted">
              Reset the filters or mix any regions you like in our Custom Tour
              Builder.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setCategory("all");
                setRegion("all");
                syncFilterUrl("all", "all");
              }}
            >
              Show all {tourPackages.length} tour packages
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr items-stretch">
            {filtered.map((tour, index) => (
              <TourCard
                key={tour.slug}
                tour={tour}
                index={index}
                eagerImage={index < 3}
                headingAs="h2"
                onOpenDetail={openTour}
                onOpenQuoteModal={setSelectedTour}
              />
            ))}
          </div>
        )}
      </div>

      <TourDossierDrawer
        tour={dossierTour}
        onClose={closeTour}
        onOpenQuoteModal={(tour) => setSelectedTour(tour)}
      />

      <TourInquiryModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
      />
    </section>
  );
}
