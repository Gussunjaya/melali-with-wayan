"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TourPackage } from "@/data/types";

export function useTourModalHistory() {
  const [activeTour, setActiveTour] = useState<TourPackage | null>(null);
  const pushedSlugRef = useRef<string | null>(null);
  const prevUrlRef = useRef<string>("/tours/");

  useEffect(() => {
    const onPopState = () => {
      if (pushedSlugRef.current) {
        pushedSlugRef.current = null;
        setActiveTour(null);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openTour = useCallback((tour: TourPackage) => {
    prevUrlRef.current =
      window.location.pathname + window.location.search + window.location.hash;
    const nextPath = `/tours/${tour.slug}/`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState(
        { tourModalSlug: tour.slug },
        "",
        nextPath
      );
      pushedSlugRef.current = tour.slug;
    }
    setActiveTour(tour);
  }, []);

  const closeTour = useCallback((options?: { skipHistory?: boolean }) => {
    const pushedSlug = pushedSlugRef.current;
    pushedSlugRef.current = null;
    setActiveTour(null);

    if (options?.skipHistory || !pushedSlug) return;
    if (window.location.pathname.includes(`/tours/${pushedSlug}`)) {
      window.history.replaceState(null, "", prevUrlRef.current);
    }
  }, []);

  return {
    activeTour,
    openTour,
    closeTour,
  };
}
