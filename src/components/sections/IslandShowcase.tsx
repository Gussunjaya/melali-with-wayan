"use client";

import { m } from "framer-motion";
import { MapPin } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AutoSlider } from "@/components/ui/AutoSlider";
import { HOME_SLIDER } from "@/config/sliders";
import { galleryImages } from "@/data/testimonials-gallery";

export function IslandShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = galleryImages[activeIndex] ?? galleryImages[0];

  const sliderImages = useMemo(
    () =>
      galleryImages.map((item) => ({
        src: item.image.src,
        alt: item.image.alt,
        caption: item.caption,
        objectPosition: "center" as const,
      })),
    []
  );

  return (
    <section
      aria-label="On the road with Wayan"
      className="border-t border-border bg-charcoal text-ivory py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-6 sm:space-y-8">
        <div className="max-w-xl space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C3D1A8]">
            Real moments with guests across Bali
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            On the road with Wayan
          </h2>
        </div>

        <div className="overflow-hidden rounded-md border border-white/15 bg-black/25">
          <AutoSlider
            images={sliderImages}
            interval={HOME_SLIDER.interval}
            transition={HOME_SLIDER.transition}
            pauseOnHover
            showDots
            showProgress
            showArrows
            showCounter
            showPauseButton
            zoomActive
            aspect="aspect-[16/10] sm:aspect-[16/9]"
            sizes="(max-width: 768px) 100vw, 1152px"
            ariaLabel="On the road with Wayan photo slider"
            activeIndex={activeIndex}
            onIndexChange={setActiveIndex}
            className="bg-black/25"
          />

          <div className="flex flex-col gap-1 border-t border-white/12 bg-charcoal/95 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="font-display text-base sm:text-xl font-semibold text-white leading-snug">
              {activeItem.caption}
            </p>
            <p className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C3D1A8]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeItem.location}</span>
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
                    className={`object-cover object-center transition-[opacity,transform] duration-300 ${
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
                    isActive
                      ? "text-white"
                      : "text-ivory/65 group-hover:text-ivory"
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
