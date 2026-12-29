"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { AlertTriangle, CalendarRange, Check, Clock, Plus, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useDialogFocusTrap } from "@/components/interactive/tour-dossier/useDialogFocusTrap";
import { getDestinationAlt } from "@/data/destination-media";
import type { CustomDestination } from "@/data/types";
import { ZONE_LABELS } from "@/lib/route-zones";

export interface DestinationDetailModalProps {
  destination: CustomDestination | null;
  selected: boolean;
  distanceKm?: number | null;
  distanceBlockReason?: string | null;
  farDaysRecommended?: number | null;
  onAutoSplitAndAdd?: (recommendedDays: number, destId: string) => void;
  onToggle: (id: string) => void;
  onClose: () => void;
}

export function DestinationDetailModal({
  destination,
  selected,
  distanceKm,
  distanceBlockReason,
  farDaysRecommended,
  onAutoSplitAndAdd,
  onToggle,
  onClose,
}: DestinationDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useDialogFocusTrap(Boolean(destination), dialogRef, onClose, closeBtnRef);

  const isFarSingleDay =
    Boolean(destination) &&
    !selected &&
    typeof farDaysRecommended === "number" &&
    farDaysRecommended >= 2;

  return (
    <AnimatePresence>
      {destination ? (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          data-destination-modal
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/70"
          />

          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dest-detail-title"
            tabIndex={-1}
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{
              duration: prefersReduced ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-t-lg sm:rounded-lg border border-border bg-ivory shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-linen">
              <Image
                src={destination.image}
                alt={getDestinationAlt(destination.image, destination.name)}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
              />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={`Close ${destination.name} details`}
                className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/30 bg-charcoal/80 text-white hover:bg-charcoal cursor-pointer transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-forest">
                  {ZONE_LABELS[destination.region]} / {destination.kind}
                </p>
                <h2
                  id="dest-detail-title"
                  className="font-display text-2xl font-semibold text-charcoal leading-tight"
                >
                  {destination.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 text-xs text-ink-muted border-y border-border/70 py-2.5">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-forest"
                  aria-hidden="true"
                />
                <span>
                  Typical visit: ~{destination.hours} hrs at stop
                  {typeof distanceKm === "number" && distanceKm > 0 && !selected
                    ? ` / Approx. ~${distanceKm} km by road from your current route`
                    : ""}
                  . Driving time depends on Bali traffic.
                </span>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-charcoal">
                {destination.description}
              </p>

              {isFarSingleDay ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-md border border-terracotta/40 bg-terracotta/10 p-3 text-xs leading-relaxed text-charcoal"
                >
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <span>
                    {distanceBlockReason
                      ? `${distanceBlockReason}. `
                      : "This stop is in a different Bali region from your current 1-day stops. "}
                    Adding it will switch your plan to{" "}
                    <strong>{farDaysRecommended} days</strong> and place it on a
                    separate day to keep driving comfortable.
                  </span>
                </div>
              ) : null}

              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border bg-surface px-4 py-2 text-sm font-semibold text-charcoal hover:bg-linen cursor-pointer transition-colors"
                >
                  Close
                </button>

                {isFarSingleDay && onAutoSplitAndAdd && farDaysRecommended ? (
                  <button
                    type="button"
                    onClick={() =>
                      onAutoSplitAndAdd(farDaysRecommended, destination.id)
                    }
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-forest px-5 py-2 text-sm font-semibold text-white hover:bg-forest-dark cursor-pointer transition-colors"
                  >
                    <CalendarRange className="h-4 w-4" aria-hidden="true" />
                    <span>
                      Auto-Split into {farDaysRecommended} Days &amp; Add
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onToggle(destination.id)}
                    aria-pressed={selected}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-5 py-2 text-sm font-semibold cursor-pointer transition-colors ${
                      selected
                        ? "border border-segara bg-segara/12 text-segara hover:bg-segara/20"
                        : "bg-forest text-white hover:bg-forest-dark"
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Selected (Remove from Route)</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add to My Route</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </m.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
