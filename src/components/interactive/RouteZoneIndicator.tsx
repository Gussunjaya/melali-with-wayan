"use client";

import { Compass, Route, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ZONE_LABELS, type RouteAnalysis } from "@/lib/route-zones";

export interface RouteZoneIndicatorProps {
  analysis: RouteAnalysis;
  onSwitchToFullDay?: () => void;
}

const STYLE_BY_LEVEL = {
  empty: {
    box: "border-border bg-paper-deep/60 text-ink",
    iconWrap: "bg-paper text-ink-muted",
    Icon: Compass,
  },
  "single-zone": {
    box: "border-segara/35 bg-segara/8 text-ink",
    iconWrap: "bg-segara text-white",
    Icon: Route,
  },
  adjacent: {
    box: "border-kamboja/65 bg-[#FDF7E7] text-ink",
    iconWrap: "bg-[#B8861A] text-white",
    Icon: Compass,
  },
  spread: {
    box: "border-senja/40 bg-senja/8 text-ink",
    iconWrap: "bg-senja text-white",
    Icon: Sparkles,
  },
} as const;

export function RouteZoneIndicator({
  analysis,
  onSwitchToFullDay,
}: RouteZoneIndicatorProps) {
  const style = STYLE_BY_LEVEL[analysis.level];
  const Icon = style.Icon;

  return (
    <div
      className={`rounded-2xl border p-4 transition-colors ${style.box}`}
      aria-live="polite"
      data-route-level={analysis.level}
    >
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${style.iconWrap}`}
        >
          <Icon className="h-4 w-4" />
        </span>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-ink">{analysis.title}</p>
            {analysis.zones.length > 0 ? (
              <span className="text-xs font-medium text-ink-muted">
                ({analysis.zones.map((z) => ZONE_LABELS[z]).join(" + ")})
              </span>
            ) : null}
          </div>

          <p className="text-sm leading-relaxed text-ink-muted">
            {analysis.message}
          </p>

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
