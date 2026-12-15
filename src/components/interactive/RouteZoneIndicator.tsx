"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Compass, Route, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { RouteZone } from "@/data/types";
import { ZONE_LABELS, type RouteAnalysis } from "@/lib/route-zones";

export interface RouteZoneIndicatorProps {
  analysis: RouteAnalysis;
  onSwitchToFullDay?: () => void;
}

const REGION_STRIP: readonly { zone: RouteZone; short: string }[] = [
  { zone: "ubud-central", short: "Ubud" },
  { zone: "south-uluwatu", short: "South" },
  { zone: "east-karangasem", short: "East" },
  { zone: "north-bedugul", short: "North" },
  { zone: "west-tanah-lot", short: "West" },
];

const STYLE_BY_LEVEL = {
  empty: {
    box: "border-border bg-paper-deep/60 text-ink",
    iconWrap: "bg-paper text-ink-muted",
    activeChip: "bg-ink text-white",
    Icon: Compass,
  },
  "single-zone": {
    box: "border-segara/35 bg-segara/8 text-ink",
    iconWrap: "bg-segara text-white",
    activeChip: "bg-segara text-white",
    Icon: Route,
  },
  adjacent: {
    box: "border-kamboja/65 bg-[#FDF7E7] text-ink",
    iconWrap: "bg-[#A87815] text-white",
    activeChip: "bg-[#A87815] text-white",
    Icon: Compass,
  },
  spread: {
    box: "border-senja/45 bg-senja/8 text-ink",
    iconWrap: "bg-senja text-white",
    activeChip: "bg-senja text-white",
    Icon: Sparkles,
  },
} as const;

export function RouteZoneIndicator({
  analysis,
  onSwitchToFullDay,
}: RouteZoneIndicatorProps) {
  const style = STYLE_BY_LEVEL[analysis.level];
  const Icon = style.Icon;
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`rounded-xl border p-4 transition-colors duration-300 space-y-3 ${style.box}`}
      aria-live="polite"
      data-route-level={analysis.level}
    >
      <div className="grid grid-cols-5 gap-1.5" aria-label="Active Bali route regions">
        {REGION_STRIP.map((region) => {
          const isActive = analysis.zones.includes(region.zone);
          return (
            <motion.span
              key={region.zone}
              animate={{ scale: isActive && !prefersReduced ? 1.02 : 1 }}
              transition={{ type: "spring", stiffness: 450, damping: 30 }}
              className={`flex items-center justify-center rounded-md py-1.5 text-[11px] font-semibold tracking-wide transition-colors ${
                isActive
                  ? style.activeChip
                  : "bg-surface/80 text-ink-muted border border-border/70"
              }`}
            >
              {region.short}
            </motion.span>
          );
        })}
      </div>

      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors ${style.iconWrap}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1 space-y-1.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${analysis.level}-${analysis.zones.join(",")}`}
              initial={{ opacity: 0, y: prefersReduced ? 0 : 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReduced ? 0 : -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-ink">
                  {analysis.title}
                </p>
                {analysis.zones.length > 0 ? (
                  <span className="text-xs font-medium text-ink-muted">
                    ({analysis.zones.map((z) => ZONE_LABELS[z]).join(" + ")})
                  </span>
                ) : null}
              </div>

              <p className="text-sm leading-relaxed text-ink-muted">
                {analysis.message}
              </p>
            </motion.div>
          </AnimatePresence>

          {analysis.suggestFullDay && onSwitchToFullDay ? (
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
