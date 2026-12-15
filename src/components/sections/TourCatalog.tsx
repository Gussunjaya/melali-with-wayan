"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Minus } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { TourInquiryModal } from "@/components/interactive/TourInquiryModal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { tourPackages } from "@/data/tour-packages";
import type { TourPackage, TourZone } from "@/data/types";

const ZONE_OPTIONS: readonly { value: "all" | TourZone; label: string }[] = [
  { value: "all", label: "All Regions" },
  { value: "ubud", label: "Ubud & Central" },
  { value: "east", label: "East Bali" },
  { value: "south", label: "South & Uluwatu" },
  { value: "north", label: "North Highlands" },
  { value: "west", label: "West & Tanah Lot" },
];

const DURATION_OPTIONS: readonly {
  value: "all" | "full" | "half";
  label: string;
}[] = [
  { value: "all", label: "Any Duration" },
  { value: "full", label: "Full-Day" },
  { value: "half", label: "Half-Day" },
];

export function TourCatalog() {
  const [zone, setZone] = useState<"all" | TourZone>("all");
  const [duration, setDuration] = useState<"all" | "full" | "half">("all");
  const [expandedId, setExpandedId] = useState<string | null>(
    tourPackages[0]?.id ?? null
  );
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const prefersReduced = useReducedMotion();

  const filtered = useMemo(
    () =>
      tourPackages.filter(
        (tour) =>
          (zone === "all" || tour.zone === zone) &&
          (duration === "all" || tour.durationType === duration)
      ),
    [zone, duration]
  );

  const leadIsWide = filtered.length > 1 && filtered.length % 2 === 1;

  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
        <div className="rounded-xl border border-border bg-surface p-4 sm:p-5 space-y-4">
          <div className="space-y-2">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Filter by Bali region
            </span>
            <div
              role="group"
              aria-label="Filter by Bali region"
              className="flex flex-wrap gap-1.5 border-b border-border/70 pb-3"
            >
              {ZONE_OPTIONS.map((opt) => {
                const active = zone === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setZone(opt.value)}
                    className={`relative min-h-[40px] rounded-md px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "text-white font-semibold"
                        : "text-ink hover:bg-paper-deep"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="zone-filter-tab"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-segara"
                      />
                    ) : null}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filter by duration"
              className="flex flex-wrap items-center gap-1.5"
            >
              <span className="text-xs font-semibold text-ink-muted mr-1">
                Duration:
              </span>
              {DURATION_OPTIONS.map((opt) => {
                const active = duration === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDuration(opt.value)}
                    className={`relative min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "text-ink hover:bg-paper-deep border border-border bg-paper/60"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="duration-filter-tab"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-ink"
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
                setDuration("all");
              }}
            >
              Show all tour packages
            </Button>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((tour, index) => {
              const expanded = expandedId === tour.id;
              const isWide = leadIsWide && index === 0;

              return (
                <Card
                  key={tour.id}
                  className={
                    isWide
                      ? "group md:col-span-2 grid overflow-hidden md:grid-cols-12"
                      : "group flex flex-col overflow-hidden"
                  }
                >
                  <div
                    className={
                      isWide
                        ? "relative aspect-[16/10] md:aspect-auto md:min-h-[360px] md:col-span-6 overflow-hidden bg-paper-deep"
                        : "relative aspect-[16/10] w-full overflow-hidden bg-paper-deep"
                    }
                  >
                    <Image
                      src={tour.image.src}
                      alt={tour.image.alt}
                      fill
                      sizes={
                        isWide
                          ? "(max-width: 768px) 100vw, 50vw"
                          : "(max-width: 768px) 100vw, 50vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div
                    className={
                      isWide
                        ? "flex flex-1 flex-col justify-between p-6 sm:p-7 md:col-span-6 space-y-5"
                        : "flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-5"
                    }
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5 text-[11px] font-semibold uppercase tracking-[0.15em]">
                        <span className="text-segara">
                          {String(index + 1).padStart(2, "0")} /{" "}
                          {tour.durationLabel}
                        </span>
                        {tour.featured ? (
                          <span className="text-senja">Popular route</span>
                        ) : null}
                      </div>

                      <h2 className="font-display text-2xl font-semibold text-ink">
                        {tour.title}
                      </h2>

                      <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                        {tour.shortDescription}
                      </p>

                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-2">
                          Route highlights
                        </h3>
                        <ul className="space-y-1.5">
                          {tour.highlights.map((h) => (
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
                            setExpandedId(expanded ? null : tour.id)
                          }
                          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-segara hover:text-segara-dark cursor-pointer min-h-[40px]"
                        >
                          <span>What is included &amp; excluded</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              expanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {expanded ? (
                            <motion.div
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
                                  <p className="font-semibold text-segara">
                                    Included
                                  </p>
                                  <ul className="space-y-1 text-ink">
                                    {tour.included.map((item) => (
                                      <li
                                        key={item}
                                        className="flex items-start gap-1.5"
                                      >
                                        <Check
                                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-segara"
                                          aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="space-y-1.5">
                                  <p className="font-semibold text-senja">
                                    Excluded
                                  </p>
                                  <ul className="space-y-1 text-ink-muted">
                                    {tour.excluded.map((item) => (
                                      <li
                                        key={item}
                                        className="flex items-start gap-1.5"
                                      >
                                        <Minus
                                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-senja"
                                          aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="pt-1 space-y-2">
                      <Button
                        variant="primary"
                        size="lg"
                        fullWidth
                        onClick={() => setSelectedTour(tour)}
                      >
                        Ask Wayan for a Quote
                      </Button>
                      <p className="text-center text-xs text-ink-muted">
                        Quote sent directly via WhatsApp / Pay Wayan in cash or
                        transfer
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <TourInquiryModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
      />
    </section>
  );
}
