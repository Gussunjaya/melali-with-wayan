"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { AlertTriangle, CalendarRange, X } from "lucide-react";
import { useRef } from "react";
import { useDialogFocusTrap } from "@/components/interactive/tour-dossier/useDialogFocusTrap";
import type { CustomDestination, Region } from "@/data/types";
import { ZONE_LABELS } from "@/lib/route-zones";

export interface FarRouteAlertModalProps {
  destination: CustomDestination | null;
  currentRegions: Region[];
  recommendedDays: number;
  onAutoConfigureMultiDay: () => void;
  onCancel: () => void;
}

export function FarRouteAlertModal({
  destination,
  currentRegions,
  recommendedDays,
  onAutoConfigureMultiDay,
  onCancel,
}: FarRouteAlertModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const confirmBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useDialogFocusTrap(
    Boolean(destination),
    dialogRef,
    onCancel,
    confirmBtnRef
  );

  const uniqueCurrentLabels = Array.from(new Set(currentRegions))
    .map((r) => ZONE_LABELS[r])
    .join(" + ");

  return (
    <AnimatePresence>
      {destination ? (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          data-far-route-modal
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.18 }}
            aria-hidden="true"
            onClick={onCancel}
            className="fixed inset-0 bg-charcoal/70"
          />

          <m.div
            ref={dialogRef}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="far-route-title"
            aria-describedby="far-route-desc"
            tabIndex={-1}
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }
            }
            transition={{
              duration: prefersReduced ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-full max-w-md rounded-t-lg sm:rounded-lg border border-terracotta/50 bg-ivory p-5 sm:p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-terracotta text-white">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                    1-Day Route Check
                  </p>
                  <h2
                    id="far-route-title"
                    className="font-display text-xl font-semibold text-charcoal leading-snug"
                  >
                    Too far apart for a 1-day trip
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onCancel}
                aria-label="Close far route notice"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border bg-surface text-charcoal hover:bg-linen cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              id="far-route-desc"
              className="space-y-2.5 text-sm leading-relaxed text-ink-muted"
            >
              <p>
                <strong className="text-charcoal">{destination.name}</strong> is
                in{" "}
                <strong className="text-charcoal">
                  {ZONE_LABELS[destination.region]}
                </strong>
                , while your current 1-day plan starts in{" "}
                <strong className="text-charcoal">{uniqueCurrentLabels}</strong>
                .
              </p>
              <p className="rounded-md border border-terracotta/30 bg-terracotta/8 px-3.5 py-2.5 text-charcoal">
                Driving between far-apart regions in a single day means long
                hours in Bali traffic, rushed visits, and a higher car quote for
                extra distance and petrol.
              </p>
              <p>
                For relaxed pacing, split these stops into a{" "}
                <strong className="text-charcoal">
                  {recommendedDays}-day trip
                </strong>{" "}
                (each region on its own day).
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                ref={confirmBtnRef}
                type="button"
                onClick={onAutoConfigureMultiDay}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-forest px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-dark cursor-pointer transition-colors"
              >
                <CalendarRange className="h-4 w-4" aria-hidden="true" />
                <span>
                  Auto-Split into {recommendedDays} Days &amp; Add
                </span>
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-border bg-surface px-4 py-2 text-sm font-semibold text-charcoal hover:bg-linen cursor-pointer transition-colors"
              >
                Keep 1-Day Trip (Do Not Add)
              </button>
            </div>
          </m.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
