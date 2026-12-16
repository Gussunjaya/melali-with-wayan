"use client";

import type { RouteZone } from "@/data/types";
import type { RouteLevel } from "@/lib/route-zones";

export interface BaliRegionMapProps {
  activeZones: readonly RouteZone[];
  zoneCounts?: Partial<Record<RouteZone, number>>;
  level: RouteLevel;
  onZoneSelect?: (zone: RouteZone) => void;
}

const REGION_PATHS: readonly {
  zone: RouteZone;
  shortLabel: string;
  path: string;
  labelX: number;
  labelY: number;
}[] = [
  {
    zone: "west",
    shortLabel: "West",
    path: "M24 94 L62 66 L124 72 L138 118 L112 146 L48 134 Z",
    labelX: 84,
    labelY: 108,
  },
  {
    zone: "north",
    shortLabel: "North",
    path: "M124 72 L182 40 L256 46 L246 92 L138 100 Z",
    labelX: 188,
    labelY: 72,
  },
  {
    zone: "highlands",
    shortLabel: "Highlands",
    path: "M212 44 L258 46 L264 94 L208 96 Z",
    labelX: 236,
    labelY: 70,
  },
  {
    zone: "ubud",
    shortLabel: "Ubud",
    path: "M138 100 L246 92 L252 138 L160 144 L138 118 Z",
    labelX: 194,
    labelY: 121,
  },
  {
    zone: "east",
    shortLabel: "East",
    path: "M256 46 L334 62 L374 96 L332 132 L252 138 L246 92 Z",
    labelX: 306,
    labelY: 96,
  },
  {
    zone: "south",
    shortLabel: "South",
    path: "M160 144 L232 142 L222 178 L184 190 L146 182 L152 160 Z",
    labelX: 188,
    labelY: 168,
  },
];

const ACTIVE_COLORS: Record<
  RouteLevel,
  { fill: string; stroke: string; button: string }
> = {
  empty: {
    fill: "#1E211E",
    stroke: "#1E211E",
    button: "bg-charcoal text-white border-charcoal",
  },
  "single-zone": {
    fill: "#1F4433",
    stroke: "#153024",
    button: "bg-forest text-white border-forest",
  },
  adjacent: {
    fill: "#5C6B46",
    stroke: "#465235",
    button: "bg-olive text-white border-olive",
  },
  spread: {
    fill: "#A45338",
    stroke: "#873F28",
    button: "bg-terracotta text-white border-terracotta",
  },
};

export function BaliRegionMap({
  activeZones,
  zoneCounts = {},
  level,
  onZoneSelect,
}: BaliRegionMapProps) {
  const palette = ACTIVE_COLORS[level];

  return (
    <div className="space-y-2.5" data-bali-region-map>
      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
        <span>Bali Route Regions</span>
        <span>Tap a region to jump to its stops</span>
      </div>

      <div className="overflow-hidden rounded-md border border-border/80 bg-ivory/90 px-2 py-2">
        <svg
          viewBox="0 20 398 186"
          role="img"
          aria-label="Schematic regional map of Bali showing West, North, Ubud Central, East, and South Uluwatu zones"
          className="h-36 sm:h-42 w-full"
        >
          {REGION_PATHS.map((region) => {
            const active = activeZones.includes(region.zone);
            const count = zoneCounts[region.zone] ?? 0;
            return (
              <g
                key={region.zone}
                role={onZoneSelect ? "button" : undefined}
                tabIndex={onZoneSelect ? 0 : undefined}
                aria-label={`${region.shortLabel} region (${count} selected)`}
                onClick={() => onZoneSelect?.(region.zone)}
                onKeyDown={(e) => {
                  if (onZoneSelect && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    onZoneSelect(region.zone);
                  }
                }}
                className={
                  onZoneSelect
                    ? "cursor-pointer transition-opacity hover:opacity-90 focus:outline-none"
                    : undefined
                }
              >
                <path
                  d={region.path}
                  fill={active ? palette.fill : "#EBE4D6"}
                  stroke={active ? palette.stroke : "#B8AE9D"}
                  strokeWidth={active ? 2 : 1.25}
                  strokeLinejoin="round"
                />
                <text
                  x={region.labelX}
                  y={region.labelY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={active ? "#FBF8F2" : "#3E433C"}
                  fontSize="12"
                  fontWeight={active ? "700" : "600"}
                >
                  {count > 0 ? `${region.shortLabel} (${count})` : region.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        className="grid grid-cols-3 sm:grid-cols-6 gap-1.5"
        role="group"
        aria-label="Jump to Bali route region"
      >
        {REGION_PATHS.map((region) => {
          const active = activeZones.includes(region.zone);
          const count = zoneCounts[region.zone] ?? 0;
          return (
            <button
              key={region.zone}
              type="button"
              onClick={() => onZoneSelect?.(region.zone)}
              aria-pressed={active}
              className={`min-h-[42px] rounded-sm border px-1.5 py-1 text-[11px] font-semibold tracking-wide transition-colors cursor-pointer tabular-nums ${
                active
                  ? palette.button
                  : "border-border bg-surface text-ink-muted hover:bg-linen hover:text-charcoal"
              }`}
            >
              {count > 0 ? `${region.shortLabel} (${count})` : region.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
