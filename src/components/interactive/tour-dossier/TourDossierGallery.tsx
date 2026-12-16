"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ImageAsset } from "@/data/types";

export interface TourVideoAsset {
  src: string;
  poster?: string;
  caption?: string;
}

export interface TourGalleryItem extends ImageAsset {
  caption?: string;
}

export interface TourDossierGalleryProps {
  items: TourGalleryItem[];
  video?: TourVideoAsset;
  tourTitle: string;
}

type MediaSlide =
  | { kind: "image"; item: TourGalleryItem }
  | { kind: "video"; video: TourVideoAsset };

export function TourDossierGallery({
  items,
  video,
  tourTitle,
}: TourDossierGalleryProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const slides: MediaSlide[] = [
    ...items.map((item) => ({ kind: "image" as const, item })),
    ...(video?.src ? [{ kind: "video" as const, video }] : []),
  ];

  const safeIndex = Math.min(activeIndex, Math.max(0, slides.length - 1));
  const current = slides[safeIndex];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev >= slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goPrev, goNext]);

  if (!current) return null;

  return (
    <div className="space-y-3" data-dossier-gallery>
      <div
        className="relative overflow-hidden rounded-md border border-border bg-linen select-none"
        onTouchStart={(e) => {
          const touch = e.changedTouches[0];
          if (touch) {
            touchStartRef.current = { x: touch.clientX, y: touch.clientY };
          }
        }}
        onTouchEnd={(e) => {
          const start = touchStartRef.current;
          const end = e.changedTouches[0];
          touchStartRef.current = null;
          if (!start || !end) return;
          const dx = end.clientX - start.x;
          const dy = end.clientY - start.y;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) goNext();
            else goPrev();
          }
        }}
      >
        <div className="relative aspect-[16/10] w-full">
          <AnimatePresence mode="wait">
            {current.kind === "image" ? (
              <m.div
                key={`img-${current.item.src}-${safeIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReduced ? 0.08 : 0.24 }}
                className="absolute inset-0"
              >
                <Image
                  src={current.item.src}
                  alt={current.item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </m.div>
            ) : (
              <m.div
                key={`vid-${current.video.src}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReduced ? 0.08 : 0.24 }}
                className="absolute inset-0 bg-charcoal"
              >
                <video
                  src={current.video.src}
                  poster={current.video.poster}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={current.video.caption ?? `${tourTitle} route video`}
                  className="h-full w-full object-cover"
                />
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {slides.length > 1 ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous tour photo"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/30 bg-charcoal/75 text-white hover:bg-charcoal cursor-pointer transition-colors"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next tour photo"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/30 bg-charcoal/75 text-white hover:bg-charcoal cursor-pointer transition-colors"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-4 text-xs text-ink-muted">
        <p className="min-w-0 truncate">
          {current.kind === "image"
            ? (current.item.caption ?? current.item.alt)
            : (current.video.caption ?? `${tourTitle} clip`)}
        </p>
        <span
          data-gallery-counter
          className="shrink-0 font-semibold text-charcoal tabular-nums"
        >
          {String(safeIndex + 1).padStart(2, "0")} /{" "}
          {String(slides.length).padStart(2, "0")}
        </span>
      </div>

      {slides.length > 1 ? (
        <div
          role="tablist"
          aria-label={`${tourTitle} gallery thumbnails`}
          className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
        >
          {slides.map((slide, idx) => {
            const active = idx === safeIndex;
            const thumbLabel =
              slide.kind === "image"
                ? `View photo ${idx + 1}: ${slide.item.caption ?? slide.item.alt}`
                : `Play short video clip ${idx + 1}`;
            return (
              <button
                key={
                  slide.kind === "image"
                    ? `${slide.item.src}-${idx}`
                    : `vid-${slide.video.src}`
                }
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={thumbLabel}
                onClick={() => setActiveIndex(idx)}
                className={`relative h-14 w-22 shrink-0 overflow-hidden rounded-sm border-2 transition-all cursor-pointer ${
                  active
                    ? "border-forest opacity-100"
                    : "border-border opacity-70 hover:opacity-100"
                }`}
              >
                {slide.kind === "image" ? (
                  <Image
                    src={slide.item.src}
                    alt=""
                    fill
                    sizes="88px"
                    className="object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center bg-charcoal text-white">
                    <Play className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
