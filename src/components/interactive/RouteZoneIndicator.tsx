"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { CalendarRange, Compass, Route, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { RouteZone } from "@/data/types";
import { ZONE_LABELS, type RouteAnalysis } from "@/lib/route-zones";
import { BaliRegionMap } from "./custom-tour/BaliRegionMap";

export interface RouteZoneIndicatorProps {
  analysis: RouteAnalysis;
  zoneCounts?: Partial<Record<RouteZone, number>>;
  totalRouteKm?: number;
  onZoneSelect?: (zone: RouteZone) => void;
  onSwitchToFullDay?: () => void;
  onAutoSplitMultiDay?: (recommendedDays: number) => void;
}

const STYLE_BY_LEVEL = {
  empty: {
    box: "border-border bg-linen/55 text-charcoal",
    iconWrap: "bg-ivory text-ink-muted border border-border",
    Icon: Compass,
  },
  "single-zone": {
    box: "border-forest/35 bg-forest/8 text-charcoal",
    iconWrap: "bg-forest text-white",
    Icon: Route,
  },
  adjacent: {
    box: "border-olive/50 bg-[#EFF2E8] text-charcoal",
    iconWrap: "bg-olive text-white",
    Icon: Compass,
  },
  spread: {
    box: "border-terracotta/45 bg-terracotta/8 text-charcoal",
    iconWrap: "bg-terracotta text-white",
    Icon: Sparkles,
  },
} as const;

export function RouteZoneIndicator({
  analysis,
  zoneCounts,
  totalRouteKm,
  onZoneSelect,
  onSwitchToFullDay,
  onAutoSplitMultiDay,
}: RouteZoneIndicatorProps) {
  const style = STYLE_BY_LEVEL[analysis.level];
  const Icon = style.Icon;
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`rounded-md border p-4 transition-colors duration-300 space-y-3.5 ${style.box}`}
      aria-live="polite"
      data-route-level={analysis.level}
    >
      <BaliRegionMap
        activeZones={analysis.zones}
        zoneCounts={zoneCounts}
        level={analysis.level}
        onZoneSelect={onZoneSelect}
      />

      <div className="flex items-start gap-3 border-t border-border/70 pt-3">
        <span
          className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm transition-colors ${style.iconWrap}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1 space-y-1.5">
          <AnimatePresence mode="wait">
            <m.div
              key={`${analysis.level}-${analysis.zones.join(",")}`}
              initial={{ opacity: 0, y: prefersReduced ? 0 : 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReduced ? 0 : -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-charcoal">
                  {analysis.title}
                </p>
                {analysis.zones.length > 0 ? (
                  <span className="text-xs font-medium text-ink-muted">
                    ({analysis.zones.map((z) => ZONE_LABELS[z]).join(" + ")})
                  </span>
                ) : null}
                {typeof totalRouteKm === "number" && totalRouteKm > 0 ? (
                  <span className="rounded-sm border border-border bg-surface px-2 py-0.5 text-[11px] font-semibold text-charcoal tabular-nums">
                    ~{totalRouteKm} km by road (approx.)
                  </span>
                ) : null}
              </div>

              <p className="text-sm leading-relaxed text-ink-muted">
                {analysis.message}
              </p>
            </m.div>
          </AnimatePresence>

          {analysis.isBlockedSingleDay && onAutoSplitMultiDay ? (
            <div className="pt-1">
              <Button
                variant="primary"
                size="sm"
                onClick={() => onAutoSplitMultiDay(analysis.recommendedDays)}
              >
                <CalendarRange className="h-4 w-4" aria-hidden="true" />
                <span>
                  Auto-Configure {analysis.recommendedDays}-Day Trip
                </span>
              </Button>
            </div>
          ) : analysis.suggestFullDay && onSwitchToFullDay ? (
            <div className="pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={onSwitchToFullDay}
              >
                Switch to Full-Day (~10h)
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
