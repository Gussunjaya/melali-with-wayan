"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { captureUtm, trackPageView } from "@/lib/meta-pixel";

export function PixelRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const search = searchParams.toString();
    if (search) {
      captureUtm(`?${search}`);
    }
  }, [searchParams]);

  useEffect(() => {
    trackPageView();
  }, [pathname]);

  return null;
}
