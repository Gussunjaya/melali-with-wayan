"use client";

import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useMemo, useState } from "react";
import { AutoSlider } from "@/components/ui/AutoSlider";
import { ClipReveal } from "@/components/ui/Reveal";
import {
  rotatingAlbumSlots,
  tripVideoClips,
  type RotatingAlbumSlot,
} from "@/data/testimonials-gallery";

function RotatingAlbumCard({
  slot,
  index,
  isWide,
  albumPaused,
}: {
  slot: RotatingAlbumSlot;
  index: number;
  isWide: boolean;
  albumPaused: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentItem = slot.items[activeIdx] ?? slot.items[0];

  const sliderImages = useMemo(
    () =>
      slot.items.map((item) => ({
        src: item.image.src,
        alt: item.image.alt,
        caption: item.caption,
        objectPosition: "center" as const,
      })),
    [slot.items]
  );

  return (
    <ClipReveal
      delay={index * 0.04}
      className={isWide ? "lg:col-span-6" : "lg:col-span-3"}
    >
      <figure className="group space-y-2.5">
        <div className="overflow-hidden rounded-md border border-border bg-surface">
          <AutoSlider
            images={sliderImages}
            interval={4800}
            transition={800}
            startDelay={index * 700}
            pauseOnHover
            paused={albumPaused}
            showDots={slot.items.length > 1}
            aspect={isWide ? "aspect-[16/10]" : "aspect-[4/3]"}
            sizes={
              isWide
                ? "(max-width: 1024px) 100vw, 50vw"
                : "(max-width: 640px) 100vw, 25vw"
            }
            ariaLabel={`Guest photo album frame ${index + 1}: ${currentItem.location}`}
            onIndexChange={setActiveIdx}
          />
        </div>
        <figcaption className="min-h-[3.25rem] space-y-0.5">
          <p className="text-sm font-semibold text-charcoal leading-snug">
            {currentItem.caption}
          </p>
          <p className="text-xs text-ink-muted">
            {currentItem.location}
            {slot.items.length > 1
              ? ` / ${activeIdx + 1} of ${slot.items.length}`
              : ""}
          </p>
        </figcaption>
      </figure>
    </ClipReveal>
  );
}

export function Gallery() {
  const prefersReduced = useReducedMotion();
  const [albumPaused, setAlbumPaused] = useState(false);

  return (
    <section className="border-t border-border bg-linen/45 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal">
              Real moments with Wayan&apos;s guests
            </h2>
            <p className="text-base text-ink-muted">
              Fourteen real photos with different guest groups from private day
              tours, airport pickups, sunrise jeeps, river rafting, and coastal
              trips. Each frame switches smoothly to show more moments.
            </p>
          </div>

          {!prefersReduced ? (
            <button
              type="button"
              onClick={() => setAlbumPaused((prev) => !prev)}
              aria-pressed={albumPaused}
              aria-label={albumPaused ? "Play photo album" : "Pause photo album"}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-sm border border-border bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal hover:border-forest hover:text-forest cursor-pointer transition-colors sm:self-auto"
            >
              {albumPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{albumPaused ? "Play album" : "Pause album"}</span>
            </button>
          ) : null}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {rotatingAlbumSlots.map((slot, idx) => (
            <RotatingAlbumCard
              key={slot.id}
              slot={slot}
              index={idx}
              isWide={idx === 0 || idx === 5}
              albumPaused={albumPaused}
            />
          ))}
        </div>

        {tripVideoClips.length > 0 ? (
          <div className="border-t border-border pt-10 space-y-5">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal">
                Short clips from Bali trips
              </h3>
              <p className="text-sm text-ink-muted">
                Tap play to watch quick real moments captured on the road with
                guests.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {tripVideoClips.map((clip) => (
                <figure key={clip.id} className="space-y-2">
                  <div className="overflow-hidden rounded-md border border-border bg-charcoal">
                    <video
                      src={clip.src}
                      poster={clip.poster}
                      controls
                      playsInline
                      preload="none"
                      aria-label={clip.caption}
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                  <figcaption className="space-y-0.5">
                    <p className="text-sm font-semibold text-charcoal">
                      {clip.title}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {clip.location} / {clip.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
