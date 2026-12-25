"use client";

import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface AutoSliderImage {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: "center" | "top";
}

export interface AutoSliderProps {
  images: readonly AutoSliderImage[];
  interval: number;
  transition: number;
  pauseOnHover?: boolean;
  paused?: boolean;
  showDots?: boolean;
  showProgress?: boolean;
  showArrows?: boolean;
  showCounter?: boolean;
  showPauseButton?: boolean;
  zoomActive?: boolean;
  aspect?: string;
  startDelay?: number;
  eagerFirst?: boolean;
  sizes?: string;
  ariaLabel: string;
  activeIndex?: number;
  onIndexChange?: (nextIndex: number) => void;
  onContainerClick?: () => void;
  className?: string;
  children?: ReactNode;
}

export function AutoSlider({
  images,
  interval,
  transition,
  pauseOnHover = true,
  paused = false,
  showDots = true,
  showProgress = false,
  showArrows = false,
  showCounter = false,
  showPauseButton = false,
  zoomActive = false,
  aspect = "aspect-[4/3]",
  startDelay = 0,
  eagerFirst = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  ariaLabel,
  activeIndex,
  onIndexChange,
  onContainerClick,
  className,
  children,
}: AutoSliderProps) {
  const count = images.length;
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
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
  const [userPaused, setUserPaused] = useState(false);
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
    Boolean(paused) ||
    count <= 1 ||
    !inView ||
    tabHidden ||
    userPaused ||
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

  const handleDotKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const targetIdx = (idx + 1) % count;
      setIndex(targetIdx);
      dotRefs.current[targetIdx]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const targetIdx = (idx - 1 + count) % count;
      setIndex(targetIdx);
      dotRefs.current[targetIdx]?.focus();
    }
  };

  if (count === 0) return null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      data-paused={isPaused ? "true" : "false"}
      onClick={() => onContainerClick?.()}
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
        onContainerClick ? "cursor-pointer" : undefined,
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
                      transitionDuration: active && !isPaused ? `${interval}ms` : "300ms",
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
                className={cn(
                  "object-cover",
                  item.objectPosition === "top" ? "object-top" : "object-center"
                )}
              />
            </div>
          </div>
        );
      })}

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
            className="absolute left-2.5 top-1/2 z-[4] -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/30 bg-charcoal/75 text-white hover:bg-charcoal cursor-pointer transition-colors"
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
            className="absolute right-2.5 top-1/2 z-[4] -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/30 bg-charcoal/75 text-white hover:bg-charcoal cursor-pointer transition-colors"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </>
      ) : null}

      {showPauseButton && count > 1 && !prefersReduced ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setUserPaused((prev) => !prev);
          }}
          aria-pressed={userPaused}
          aria-label={
            userPaused ? "Play photo slideshow" : "Pause photo slideshow"
          }
          className="absolute left-3 top-3 z-[4] inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-white/30 bg-charcoal/80 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-charcoal cursor-pointer transition-colors"
        >
          {userPaused ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{userPaused ? "Play" : "Pause"}</span>
        </button>
      ) : null}

      {showCounter && count > 1 ? (
        <div className="pointer-events-none absolute right-3 top-3 z-[4] rounded-sm bg-charcoal/75 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white tabular-nums">
          {currentIndex + 1} / {count}
        </div>
      ) : null}

      {showDots && count > 1 ? (
        <div
          className="absolute bottom-1.5 left-1/2 z-[4] flex -translate-x-1/2 items-center rounded-sm bg-charcoal/60 px-1"
          role="group"
          aria-label="Slide indicators"
        >
          {images.map((_, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={idx}
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                type="button"
                tabIndex={active ? 0 : -1}
                aria-label={`Go to photo ${idx + 1}`}
                aria-pressed={active}
                onKeyDown={(e) => handleDotKeyDown(e, idx)}
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(idx);
                }}
                className="inline-flex min-h-[36px] min-w-[30px] items-center justify-center px-1 py-2 cursor-pointer focus-visible:outline-offset-[-2px]"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-1.5 rounded-none transition-[width,background-color,opacity] duration-300",
                    active ? "w-5 bg-white" : "w-2.5 bg-white/55"
                  )}
                />
              </button>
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
