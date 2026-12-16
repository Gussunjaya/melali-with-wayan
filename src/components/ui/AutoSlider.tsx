"use client";

import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface AutoSliderImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface AutoSliderProps {
  images: readonly AutoSliderImage[];
  interval: number;
  transition: number;
  pauseOnHover?: boolean;
  showDots?: boolean;
  showProgress?: boolean;
  showArrows?: boolean;
  showCounter?: boolean;
  zoomActive?: boolean;
  aspect?: string;
  startDelay?: number;
  eagerFirst?: boolean;
  sizes?: string;
  ariaLabel: string;
  activeIndex?: number;
  onIndexChange?: (nextIndex: number) => void;
  onSlideClick?: (index: number) => void;
  slideClickLabel?: string;
  className?: string;
  children?: ReactNode;
}

export function AutoSlider({
  images,
  interval,
  transition,
  pauseOnHover = true,
  showDots = true,
  showProgress = false,
  showArrows = false,
  showCounter = false,
  zoomActive = false,
  aspect = "aspect-[4/3]",
  startDelay = 0,
  eagerFirst = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  ariaLabel,
  activeIndex,
  onIndexChange,
  onSlideClick,
  slideClickLabel,
  className,
  children,
}: AutoSliderProps) {
  const count = images.length;
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [internalIndex, setInternalIndex] = useState(0);
  const currentIndex =
    typeof activeIndex === "number"
      ? ((activeIndex % Math.max(1, count)) + Math.max(1, count)) %
        Math.max(1, count)
      : internalIndex % Math.max(1, count);

  const [inView, setInView] = useState(eagerFirst);
  const [tabHidden, setTabHidden] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
  const [delayReady, setDelayReady] = useState(startDelay <= 0);
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);

  const markVisited = useCallback((idx: number) => {
    setVisitedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  }, []);

  const setIndex = useCallback(
    (updater: number | ((prev: number) => number)) => {
      if (count <= 0) return;
      const computeNext = (prev: number) => {
        const raw = typeof updater === "function" ? updater(prev) : updater;
        return ((raw % count) + count) % count;
      };
      if (typeof activeIndex === "number") {
        const next = computeNext(currentIndex);
        markVisited(next);
        onIndexChange?.(next);
      } else {
        setInternalIndex((prev) => {
          const next = computeNext(prev);
          markVisited(next);
          onIndexChange?.(next);
          return next;
        });
      }
    },
    [count, activeIndex, currentIndex, markVisited, onIndexChange]
  );

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || !rootRef.current) {
      return;
    }
    const node = rootRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "160px 0px", threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncVisibility = () => {
      setTabHidden(document.visibilityState === "hidden");
    };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (startDelay <= 0 || delayReady || !inView || prefersReduced) return;
    const timer = window.setTimeout(() => setDelayReady(true), startDelay);
    return () => window.clearTimeout(timer);
  }, [startDelay, delayReady, inView, prefersReduced]);

  const isPaused =
    Boolean(prefersReduced) ||
    count <= 1 ||
    !inView ||
    tabHidden ||
    (pauseOnHover && hovered) ||
    focused ||
    touchPaused;

  useEffect(() => {
    if (isPaused || !delayReady) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, interval);
    return () => window.clearInterval(timer);
  }, [isPaused, delayReady, interval, count, setIndex]);

  const nextIndex = count > 1 ? (currentIndex + 1) % count : 0;

  const mountedIndices = useMemo(() => {
    const set = new Set<number>([0, currentIndex, ...visitedIndices]);
    if ((inView || visitedIndices.length > 1) && count > 1) {
      set.add(nextIndex);
    }
    return set;
  }, [currentIndex, visitedIndices, inView, nextIndex, count]);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count, setIndex]);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % count);
  }, [count, setIndex]);

  if (count === 0) return null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => {
        if (pauseOnHover) setHovered(true);
      }}
      onMouseLeave={() => {
        if (pauseOnHover) setHovered(false);
      }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      onTouchStart={(e) => {
        setTouchPaused(true);
        const touch = e.changedTouches[0];
        if (touch) {
          touchStartRef.current = { x: touch.clientX, y: touch.clientY };
        }
      }}
      onTouchEnd={(e) => {
        const start = touchStartRef.current;
        const end = e.changedTouches[0];
        touchStartRef.current = null;
        if (start && end && count > 1) {
          const dx = end.clientX - start.x;
          const dy = end.clientY - start.y;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) goNext();
            else goPrev();
          }
        }
        window.setTimeout(() => setTouchPaused(false), 1800);
      }}
      className={cn(
        "relative w-full overflow-hidden bg-linen select-none",
        aspect,
        className
      )}
    >
      {images.map((item, idx) => {
        if (!mountedIndices.has(idx)) return null;
        const active = prefersReduced ? idx === 0 : idx === currentIndex;
        const isFirst = idx === 0;

        return (
          <div
            key={`${item.src}-${idx}`}
            aria-hidden={!active}
            style={{
              transitionProperty: "opacity",
              transitionDuration: prefersReduced ? "0ms" : `${transition}ms`,
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className={cn(
              "absolute inset-0",
              active ? "z-[1] opacity-100" : "z-0 opacity-0 pointer-events-none"
            )}
          >
            <div
              style={
                zoomActive && !prefersReduced
                  ? {
                      transitionProperty: "transform",
                      transitionDuration: active ? `${interval}ms` : "300ms",
                      transitionTimingFunction: "linear",
                    }
                  : undefined
              }
              className={cn(
                "relative h-full w-full",
                zoomActive && !prefersReduced && active
                  ? "scale-[1.06]"
                  : "scale-100"
              )}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                priority={isFirst && eagerFirst}
                loading={isFirst && eagerFirst ? "eager" : "lazy"}
                sizes={sizes}
                className="object-cover"
              />
            </div>
          </div>
        );
      })}

      {onSlideClick ? (
        <button
          type="button"
          onClick={() => onSlideClick(currentIndex)}
          aria-label={slideClickLabel ?? ariaLabel}
          className="absolute inset-0 z-[2] cursor-pointer bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ivory"
        />
      ) : null}

      {children}

      {showArrows && count > 1 ? (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-2.5 top-1/2 z-[4] -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/30 bg-charcoal/70 text-white hover:bg-charcoal cursor-pointer transition-colors"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next photo"
            className="absolute right-2.5 top-1/2 z-[4] -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/30 bg-charcoal/70 text-white hover:bg-charcoal cursor-pointer transition-colors"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </>
      ) : null}

      {showCounter && count > 1 ? (
        <div className="pointer-events-none absolute right-3 top-3 z-[4] rounded-sm bg-charcoal/75 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white tabular-nums">
          {currentIndex + 1} / {count}
        </div>
      ) : null}

      {showDots && count > 1 ? (
        <div
          className="absolute bottom-2.5 left-1/2 z-[4] flex -translate-x-1/2 items-center gap-1.5 rounded-sm bg-charcoal/55 px-2 py-1"
          role="group"
          aria-label="Slide indicators"
        >
          {images.map((_, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Go to photo ${idx + 1}`}
                aria-pressed={active}
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(idx);
                }}
                className={cn(
                  "h-1.5 cursor-pointer rounded-none transition-all duration-300",
                  active
                    ? "w-5 bg-white"
                    : "w-2.5 bg-white/50 hover:bg-white/80"
                )}
              />
            );
          })}
        </div>
      ) : null}

      {showProgress && count > 1 && !prefersReduced ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-0.5 bg-white/20"
        >
          <div
            key={`${currentIndex}-${interval}`}
            style={{
              transformOrigin: "left center",
              animationName: "autosliderProgress",
              animationDuration: `${interval}ms`,
              animationTimingFunction: "linear",
              animationFillMode: "forwards",
              animationPlayState: isPaused || !delayReady ? "paused" : "running",
            }}
            className="h-full w-full bg-white"
          />
        </div>
      ) : null}
    </div>
  );
}
