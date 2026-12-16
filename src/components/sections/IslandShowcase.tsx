"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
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
      className="border-t border-border bg-charcoal text-ivory py-12 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-6 sm:space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl space-y-1.5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Quiet mornings, highland air, and unhurried stops
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-[0.16em] text-ivory/75 tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(galleryImages.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Bali scene"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/25 bg-white/5 text-ivory hover:bg-white/15 cursor-pointer transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Bali scene"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/25 bg-white/5 text-ivory hover:bg-white/15 cursor-pointer transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-0">
          <div className="overflow-hidden rounded-md border border-white/15 bg-black/25">
            <div className="relative aspect-[16/10] sm:aspect-[21/10] w-full">
              <AnimatePresence mode="wait">
                <m.div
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
                    className="hidden sm:block absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(30,33,30,0.06) 0%, rgba(30,33,30,0.82) 100%)",
                    }}
                  />
                </m.div>
              </AnimatePresence>

              <div className="hidden sm:flex absolute inset-x-0 bottom-0 p-7 items-end justify-between gap-2">
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C3D1A8]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeItem.location}</span>
                  </p>
                  <p className="font-display text-2xl font-semibold text-white">
                    {activeItem.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="sm:hidden space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C3D1A8]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeItem.location}</span>
            </p>
            <p className="font-display text-lg font-semibold text-white leading-snug">
              {activeItem.caption}
            </p>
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
                className="group relative w-40 sm:w-48 shrink-0 snap-start text-left cursor-pointer focus-visible:outline-offset-2"
              >
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm border border-white/15 bg-white/5">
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
                    <m.div
                      layoutId="showcase-active-frame"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-sm border-2 border-[#C3D1A8] pointer-events-none"
                    />
                  ) : null}
                </div>
                <p
                  className={`mt-2 truncate text-xs font-medium transition-colors ${
                    isActive ? "text-white" : "text-ivory/65 group-hover:text-ivory"
                  }`}
                >
                  {item.location}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
