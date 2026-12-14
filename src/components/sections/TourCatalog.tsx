"use client";

import { Check, ChevronDown, Clock, Minus } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { TourInquiryModal } from "@/components/interactive/TourInquiryModal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge, Chip } from "@/components/ui/Chip";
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

  const filtered = useMemo(
    () =>
      tourPackages.filter(
        (tour) =>
          (zone === "all" || tour.zone === zone) &&
          (duration === "all" || tour.durationType === duration)
      ),
    [zone, duration]
  );

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-5">
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-ink-muted">
              Filter by Bali region
            </span>
            <div className="flex flex-wrap gap-2">
              {ZONE_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={zone === opt.value}
                  onClick={() => setZone(opt.value)}
                >
                  {opt.label}
                </Chip>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-ink-muted mr-1">
                Duration:
              </span>
              {DURATION_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={duration === opt.value}
                  onClick={() => setDuration(opt.value)}
                  className="min-h-[36px] px-3 py-1 text-xs"
                >
                  {opt.label}
                </Chip>
              ))}
            </div>
            <p className="text-xs font-medium text-ink-muted">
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
            {filtered.map((tour) => {
              const expanded = expandedId === tour.id;
              return (
                <Card
                  key={tour.id}
                  className="flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full bg-paper-deep">
                    <Image
                      src={tour.image.src}
                      alt={tour.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-5">
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge tone="segara">
                          <Clock className="h-3.5 w-3.5" />
                          {tour.durationLabel}
                        </Badge>
                        {tour.featured ? (
                          <Badge tone="senja">Most Requested</Badge>
                        ) : null}
                      </div>

                      <h2 className="font-display text-2xl font-semibold text-ink">
                        {tour.title}
                      </h2>

                      <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                        {tour.shortDescription}
                      </p>

                      <div>
                        <h3 className="text-xs font-semibold text-ink mb-2">
                          Route highlights
                        </h3>
                        <ul className="space-y-1.5">
                          {tour.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-sm text-ink"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-segara" />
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
                            className={`h-4 w-4 transition-transform ${
                              expanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {expanded ? (
                          <div className="mt-3 grid gap-4 sm:grid-cols-2 rounded-xl bg-paper p-3.5 text-xs sm:text-sm">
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
                                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-segara" />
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
                                    <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-senja" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ) : null}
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
                        Quote sent directly via WhatsApp · Pay Wayan in cash or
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
