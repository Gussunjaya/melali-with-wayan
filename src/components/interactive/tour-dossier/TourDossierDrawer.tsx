"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Compass,
  MessageCircle,
  Minus,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { getDestinationAlt } from "@/data/destination-media";
import { siteConfig } from "@/data/site-config";
import type { TourPackage } from "@/data/types";
import { trackConversion } from "@/lib/meta-pixel";
import { ZONE_LABELS } from "@/lib/route-zones";
import { buildTourDossierMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { TourDossierGallery } from "./TourDossierGallery";
import { TourItineraryTimeline } from "./TourItineraryTimeline";
import { useDialogFocusTrap } from "./useDialogFocusTrap";

export interface TourDossierDrawerProps {
  tour: TourPackage | null;
  onClose: () => void;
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

  useDialogFocusTrap(Boolean(tour), panelRef, onClose, closeBtnRef);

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

  const galleryItems = tour
    ? tour.images.map((src, idx) => ({
        src,
        alt: getDestinationAlt(src, `${tour.title} photo ${idx + 1}`),
        caption: tour.stops[idx] ?? tour.title,
        width: 800,
        height: 600,
      }))
    : [];

  return (
    <AnimatePresence>
      {tour ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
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
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-charcoal/60 backdrop-blur-xs"
          />

          <m.div
            ref={panelRef}
            tabIndex={-1}
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0.9, x: 36 }
            }
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 28 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[100dvh] w-full md:max-w-2xl flex-col bg-ivory text-charcoal md:border-l border-border focus:outline-none"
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
                onClick={onClose}
                aria-label="Close tour dossier"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-charcoal hover:bg-linen cursor-pointer transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7 py-6 space-y-8">
              <TourDossierGallery
                key={tour.slug}
                items={galleryItems}
                tourTitle={tour.title}
              />

              <section className="space-y-2.5 border-b border-border pb-6">
                <h3 className="font-display text-xl font-semibold text-charcoal">
                  About this route
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                  {tour.summary}
                </p>
              </section>

              <TourItineraryTimeline
                stops={tour.stops}
                schedule={tour.schedule}
              />

              <section className="grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                    Included
                  </h3>
                  <ul className="space-y-2 text-sm text-charcoal">
                    {tour.included.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
                    Excluded
                  </h3>
                  <ul className="space-y-2 text-sm text-ink-muted">
                    {tour.excluded.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Minus
                          className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {tour.bring?.length ? (
                <section className="rounded-md border border-border bg-linen/55 p-4 sm:p-5 space-y-2.5">
                  <h3 className="font-display text-lg font-semibold text-charcoal">
                    What to bring
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-ink-muted">
                    {tour.bring.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-olive"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>

            <footer className="border-t border-border bg-ivory px-5 sm:px-7 py-3.5 pb-[calc(0.9rem+env(safe-area-inset-bottom))] space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversion({
                      contentName: `${tour.title} (Dossier Direct WA)`,
                      category: "fixed_tour",
                      method: "whatsapp",
                    })
                  }
                  className="group inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-whatsapp-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ask Wayan on WhatsApp</span>
                  <ArrowUpRight
                    className="h-4 w-4 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <Link
                  href={`/custom-tour/?fromTour=${tour.slug}`}
                  prefetch={false}
                  onClick={onClose}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-forest bg-surface px-4 py-2.5 text-sm font-semibold text-forest hover:bg-forest hover:text-white transition-colors"
                >
                  <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Customize This Route</span>
                </Link>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                <span>Need to send your travel date &amp; hotel name first?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuoteModal(tour);
                  }}
                  className="inline-flex min-h-[44px] items-center font-semibold text-forest hover:underline underline-offset-4 cursor-pointer shrink-0"
                >
                  Add date &amp; pickup details
                </button>
              </div>
            </footer>
          </m.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
