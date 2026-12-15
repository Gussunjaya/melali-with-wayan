"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "@/data/testimonials-gallery";

export function IslandShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeItem = galleryImages[activeIndex] ?? galleryImages[0];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      aria-label="Bali road highlights"
      className="border-t border-border bg-ink text-paper py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-kamboja" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/70">
                On the Road With Wayan
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Quiet mornings, highland air, and unhurried stops
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-[0.16em] text-paper/70 tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(galleryImages.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Bali scene"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-white/5 text-paper hover:bg-white/15 cursor-pointer transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Bali scene"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-white/5 text-paper hover:bg-white/15 cursor-pointer transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/15 bg-black/25">
          <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={activeItem.image.src}
                  alt={activeItem.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 1152px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(18,33,48,0.08) 0%, rgba(18,33,48,0.82) 100%)",
                  }}
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-kamboja">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeItem.location}</span>
                </p>
                <p className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {activeItem.caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="no-scrollbar flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory"
          role="tablist"
          aria-label="Select Bali scene"
        >
          {galleryImages.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className="group relative w-44 sm:w-48 shrink-0 snap-start text-left cursor-pointer focus-visible:outline-offset-2"
              >
                <div className="relative aspect-[3/2] overflow-hidden rounded-lg border border-white/15 bg-white/5">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="192px"
                    className={`object-cover transition-all duration-300 ${
                      isActive
                        ? "opacity-100 scale-[1.03]"
                        : "opacity-60 group-hover:opacity-90"
                    }`}
                  />
                  {isActive ? (
                    <motion.div
                      layoutId="showcase-active-frame"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg border-2 border-kamboja pointer-events-none"
                    />
                  ) : null}
                </div>
                <p
                  className={`mt-2 truncate text-xs font-medium transition-colors ${
                    isActive ? "text-white" : "text-paper/65 group-hover:text-paper"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")} / {item.location}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
