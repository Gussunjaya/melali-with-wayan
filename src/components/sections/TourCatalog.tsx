"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Minus } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { TourInquiryModal } from "@/components/interactive/TourInquiryModal";
import { TourDossierDrawer } from "@/components/interactive/tour-dossier/TourDossierDrawer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getDestinationAlt } from "@/data/destination-media";
import { tourPackages } from "@/data/tour-packages";
import type { Region, TourCategory, TourPackage } from "@/data/types";
import { ZONE_LABELS } from "@/lib/route-zones";

const ZONE_OPTIONS: readonly { value: "all" | Region; label: string }[] = [
  { value: "all", label: "All Regions" },
  { value: "ubud", label: "Ubud & Central" },
  { value: "highlands", label: "Highlands" },
  { value: "east", label: "East Bali" },
  { value: "north", label: "North Bali" },
  { value: "west", label: "West & Tanah Lot" },
  { value: "south", label: "South & Uluwatu" },
];

const CATEGORY_OPTIONS: readonly {
  value: "all" | TourCategory;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "day-tour", label: "Day Tours" },
  { value: "sunrise-adventure", label: "Sunrise & Adventure" },
];

export function TourCatalog() {
  const [zone, setZone] = useState<"all" | Region>("all");
  const [category, setCategory] = useState<"all" | TourCategory>("all");
  const [expandedId, setExpandedId] = useState<string | null>(
    tourPackages[0]?.slug ?? null
  );
  const [dossierTour, setDossierTour] = useState<TourPackage | null>(null);
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const regionParam = params.get("region");
    const catParam = params.get("category");
    const validZone = ZONE_OPTIONS.some((o) => o.value === regionParam)
      ? (regionParam as "all" | Region)
      : null;
    const validCategory = CATEGORY_OPTIONS.some((o) => o.value === catParam)
      ? (catParam as "all" | TourCategory)
      : null;
    if (!validZone && !validCategory) return;
    const frame = window.requestAnimationFrame(() => {
      if (validZone) setZone(validZone);
      if (validCategory) setCategory(validCategory);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const syncFilterUrl = (
    nextZone: "all" | Region,
    nextCategory: "all" | TourCategory
  ) => {
    const params = new URLSearchParams(window.location.search);
    if (nextZone === "all") params.delete("region");
    else params.set("region", nextZone);
    if (nextCategory === "all") params.delete("category");
    else params.set("category", nextCategory);
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  };

  const filtered = useMemo(
    () =>
      tourPackages.filter(
        (tour) =>
          (zone === "all" || tour.region === zone) &&
          (category === "all" || tour.category === category)
      ),
    [zone, category]
  );

  const leadIsWide = filtered.length > 1 && filtered.length % 2 === 1;

  return (
    <section className="py-6 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-6 sm:space-y-8">
        <div className="rounded-md border border-border bg-surface p-3.5 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Filter by Bali region
            </span>
            <p className="hidden sm:block text-xs text-ink-muted">
              All quotes sent directly on WhatsApp. Pay Wayan in cash or bank
              transfer.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter by Bali region"
            className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap gap-1.5 border-b border-border/70 pb-2.5"
          >
            {ZONE_OPTIONS.map((opt) => {
              const active = zone === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setZone(opt.value);
                    syncFilterUrl(opt.value, category);
                  }}
                  className={`relative min-h-[44px] shrink-0 rounded-md px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${active
                      ? "text-white font-semibold"
                      : "text-charcoal hover:bg-linen"
                    }`}
                >
                  {active ? (
                    <m.span
                      layoutId="zone-filter-tab"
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

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              <span className="text-xs font-semibold text-ink-muted mr-1">
                Category:
              </span>
              {CATEGORY_OPTIONS.map((opt) => {
                const active = category === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setCategory(opt.value);
                      syncFilterUrl(zone, opt.value);
                    }}
                    className={`relative min-h-[44px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${active
                        ? "text-white"
                        : "text-charcoal hover:bg-linen border border-border bg-ivory/60"
                      }`}
                  >
                    {active ? (
                      <m.span
                        layoutId="duration-filter-tab"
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
            <p className="text-xs font-medium text-ink-muted tabular-nums">
              Showing {filtered.length} of {tourPackages.length} tours
            </p>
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
                setZone("all");
                setCategory("all");
              }}
            >
              Show all tour packages
            </Button>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((tour, index) => {
              const expanded = expandedId === tour.slug;
              const isWide = leadIsWide && index === 0;

              return (
                <Card
                  key={tour.slug}
                  className={
                    isWide
                      ? "group md:col-span-2 grid overflow-hidden md:grid-cols-12"
                      : "group flex flex-col overflow-hidden"
                  }
                >
                  <button
                    type="button"
                    onClick={() => setDossierTour(tour)}
                    aria-label={`Open full details for ${tour.title}`}
                    className={
                      isWide
                        ? "relative aspect-[16/10] md:aspect-auto md:min-h-[360px] md:col-span-6 overflow-hidden bg-paper-deep text-left cursor-pointer"
                        : "relative aspect-[16/10] w-full overflow-hidden bg-paper-deep text-left cursor-pointer"
                    }
                  >
                    <Image
                      src={tour.images[0]}
                      alt={getDestinationAlt(tour.images[0], tour.title)}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </button>

                  <div
                    className={
                      isWide
                        ? "flex flex-1 flex-col justify-between p-5 sm:p-7 md:col-span-6 space-y-5"
                        : "flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-5"
                    }
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5 text-[11px] font-semibold uppercase tracking-[0.15em]">
                        <span className="text-forest">
                          {ZONE_LABELS[tour.region]} / {tour.durationLabel}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl font-semibold text-ink">
                        <button
                          type="button"
                          onClick={() => setDossierTour(tour)}
                          className="text-left hover:text-forest transition-colors cursor-pointer"
                        >
                          {tour.title}
                        </button>
                      </h2>

                      <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                        {tour.summary}
                      </p>

                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-2">
                          Route highlights
                        </h3>
                        <ul className="space-y-1.5">
                          {tour.stops.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-sm text-ink"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-segara"
                                aria-hidden="true"
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-border pt-3">
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() =>
                            setExpandedId(expanded ? null : tour.slug)
                          }
                          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-segara hover:text-segara-dark cursor-pointer min-h-[44px]"
                        >
                          <span>What is included &amp; excluded</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""
                              }`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {expanded ? (
                            <m.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: prefersReduced ? 0.1 : 0.24,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 grid gap-4 sm:grid-cols-2 rounded-lg border border-border/80 bg-paper p-3.5 text-xs sm:text-sm">
                                <div className="space-y-1.5">
                                  <p className="font-semibold text-forest">
                                    Included
                                  </p>
                                  <ul className="space-y-1 text-charcoal">
                                    {tour.included.map((item) => (
                                      <li
                                        key={item}
                                        className="flex items-start gap-1.5"
                                      >
                                        <Check
                                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest"
                                          aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="space-y-1.5">
                                  <p className="font-semibold text-terracotta">
                                    Excluded
                                  </p>
                                  <ul className="space-y-1 text-ink-muted">
                                    {tour.excluded.map((item) => (
                                      <li
                                        key={item}
                                        className="flex items-start gap-1.5"
                                      >
                                        <Minus
                                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta"
                                          aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </m.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                      <Button
                        variant="primary"
                        size="md"
                        className="flex-1"
                        onClick={() => setDossierTour(tour)}
                      >
                        View Route &amp; Photos
                      </Button>
                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => setSelectedTour(tour)}
                      >
                        Ask Wayan for a Quote
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <TourDossierDrawer
        tour={dossierTour}
        onClose={() => setDossierTour(null)}
        onOpenQuoteModal={(tour) => setSelectedTour(tour)}
      />

      <TourInquiryModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
      />
    </section>
  );
}
