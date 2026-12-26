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

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 overflow-hidden rounded-md border border-white/15 bg-black/25">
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
              aspect="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 660px"
              ariaLabel="On the road with Wayan photo slider"
              activeIndex={activeIndex}
              onIndexChange={setActiveIndex}
              className="bg-black/25"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="border-b border-white/15 pb-4 space-y-2 min-h-[5.5rem]">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C3D1A8]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeItem.location}</span>
              </p>
              <p className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                {activeItem.caption}
              </p>
            </div>

            <div
              className="grid grid-cols-3 lg:grid-cols-2 gap-2.5"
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
                    className="group relative text-left cursor-pointer focus-visible:outline-offset-2"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/15 bg-white/5">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(max-width: 1024px) 32vw, 220px"
                        className={`object-cover object-center transition-[opacity,transform] duration-300 ${
                          isActive
                            ? "opacity-100 scale-[1.03]"
                            : "opacity-65 group-hover:opacity-95"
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
                      className={`mt-1.5 truncate text-[11px] sm:text-xs font-medium transition-colors ${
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
        </div>
      </div>
    </section>
  );
}
