"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { TourDetailContent } from "@/components/sections/TourDetailContent";
import { siteConfig } from "@/data/site-config";
import type { TourPackage } from "@/data/types";
import { trackConversion } from "@/lib/meta-pixel";
import { ZONE_LABELS } from "@/lib/route-zones";
import { buildTourDossierMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useDialogFocusTrap } from "./useDialogFocusTrap";

export interface TourDossierDrawerProps {
  tour: TourPackage | null;
  onClose: (options?: { skipHistory?: boolean }) => void;
  onOpenQuoteModal: (tour: TourPackage) => void;
}

export function TourDossierDrawer({
  tour,
  onClose,
  onOpenQuoteModal,
}: TourDossierDrawerProps) {
  const prefersReduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useDialogFocusTrap(
    Boolean(tour),
    panelRef,
    () => onClose(),
    closeBtnRef
  );

  const waUrl = tour
    ? buildWhatsAppUrl(
        siteConfig.whatsappNumber,
        buildTourDossierMessage({
          packageTitle: tour.title,
          regionLabel: ZONE_LABELS[tour.region],
          durationLabel: tour.durationLabel,
        })
      )
    : "";

  return (
    <AnimatePresence>
      {tour ? (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          data-tour-dossier
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.08 : 0.22 }}
            onClick={() => onClose()}
            aria-hidden="true"
            className="fixed inset-0 bg-charcoal/65"
          />

          <m.div
            ref={panelRef}
            tabIndex={-1}
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.985 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.99 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[100dvh] md:h-auto md:max-h-[90vh] w-full md:max-w-3xl flex-col bg-ivory text-charcoal md:rounded-md md:border border-border shadow-xl focus:outline-none overflow-hidden"
          >
            <header className="flex items-start justify-between gap-4 border-b border-border bg-ivory px-5 sm:px-7 py-4">
              <div className="min-w-0 space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-forest">
                  {ZONE_LABELS[tour.region]} / {tour.durationLabel}
                </p>
                <h2
                  id="dossier-title"
                  className="font-display text-xl sm:text-2xl font-semibold leading-tight text-charcoal"
                >
                  {tour.title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => onClose()}
                aria-label="Close tour details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-charcoal hover:bg-linen cursor-pointer transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7 py-6">
              <TourDetailContent key={tour.slug} tour={tour} variant="modal" />
            </div>

            <footer className="border-t border-border bg-ivory px-5 sm:px-7 py-3.5 pb-[calc(0.9rem+env(safe-area-inset-bottom))] space-y-2">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversion({
                      contentName: `${tour.title} (Modal Quote WA)`,
                      category: "fixed_tour",
                      method: "whatsapp",
                    })
                  }
                  className="group inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-whatsapp-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ask Wayan for a quote</span>
                  <ArrowUpRight
                    className="h-4 w-4 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <Link
                  href={`/custom-tour/?fromTour=${tour.slug}`}
                  prefetch={false}
                  onClick={() => onClose({ skipHistory: true })}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-forest bg-surface px-4 py-2.5 text-sm font-semibold text-forest hover:bg-forest hover:text-white transition-colors"
                >
                  <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Customize this route</span>
                </Link>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                <span>Want to fill your date and hotel name first?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuoteModal(tour);
                  }}
                  className="inline-flex min-h-[40px] items-center font-semibold text-forest hover:underline underline-offset-4 cursor-pointer shrink-0"
                >
                  Open quick inquiry form
                </button>
              </div>
            </footer>
          </m.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
