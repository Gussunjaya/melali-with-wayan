"use client";

import { ArrowDown, ArrowUp, GripVertical, Route, Sparkles, X } from "lucide-react";
import { Fragment, useState } from "react";
import type {
  CustomDestination,
  DurationPreference,
  TripType,
} from "@/data/types";
import { groupStopsByDay } from "@/lib/custom-itinerary";
import { calculateRouteLegs, canJoinDay } from "@/lib/route-distance";
import { analyzeRoute, ZONE_LABELS } from "@/lib/route-zones";

export interface SelectedStopsPanelProps {
  stops: CustomDestination[];
  tripType: TripType;
  days: number;
  duration: DurationPreference;
  dayById: Readonly<Record<string, number>>;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onRemove: (id: string) => void;
  onAssignDay: (id: string, day: number) => void;
  onAutoGroupByRegion: () => void;
}

const FLOW_TEXT_CLASS = {
  empty: "text-ink-muted",
  "single-zone": "text-forest",
  adjacent: "text-olive",
  spread: "text-terracotta",
} as const;

export function SelectedStopsPanel({
  stops,
  tripType,
  days,
  duration,
  dayById,
  onReorder,
  onRemove,
  onAssignDay,
  onAutoGroupByRegion,
}: SelectedStopsPanelProps) {
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  if (stops.length === 0) {
    return (
      <div
        data-selected-stops-panel
        className="rounded-md border border-border bg-surface p-4 space-y-1.5"
      >
        <h2 className="font-display text-lg font-semibold text-charcoal">
          Your selected itinerary
        </h2>
        <p className="text-xs leading-relaxed text-ink-muted">
          Pick destinations on the left (or tap a Quick Starter) to see road
          distances, organize stop order, and preview your WhatsApp plan.
        </p>
      </div>
    );
  }

  const indexMap = new Map<string, number>();
  stops.forEach((s, idx) => indexMap.set(s.id, idx));

  const grouped =
    tripType === "multi"
      ? groupStopsByDay(stops, dayById, Math.max(2, days))
      : [{ day: 1, stops }];

  const totalHoursAll = stops.reduce((sum, s) => sum + s.hours, 0);
  const totalKmAll = grouped.reduce(
    (sum, group) => sum + calculateRouteLegs(group.stops).totalKm,
    0
  );

  return (
    <div
      data-selected-stops-panel
      className="rounded-md border border-border bg-surface p-4 space-y-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
        <div>
          <h2 className="font-display text-lg font-semibold text-charcoal">
            {tripType === "multi"
              ? "Day-by-day route order"
              : "Your stop order"}
          </h2>
          <p className="text-xs text-ink-muted tabular-nums">
            {stops.length} {stops.length === 1 ? "stop" : "stops"} selected /
            ~{Number(totalHoursAll.toFixed(1))} hrs at stops
            {totalKmAll > 0 ? ` / ~${totalKmAll} km by road (approx.)` : ""}
            {tripType === "single" ? " · drag or use arrows to reorder" : ""}
          </p>
        </div>

        {tripType === "multi" && stops.length >= 2 ? (
          <button
            type="button"
            onClick={onAutoGroupByRegion}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-border bg-ivory px-3 py-1.5 text-xs font-semibold text-forest hover:bg-linen cursor-pointer transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Auto-group by region</span>
          </button>
        ) : null}
      </div>

      <div className="space-y-4">
        {grouped.map((group) => {
          const dayLegs = calculateRouteLegs(group.stops);
          const dayFlow =
            tripType === "multi" && group.stops.length > 0
              ? analyzeRoute(
                  group.stops.map((s) => s.region),
                  {
                    duration,
                    tripType: "single",
                    stopCount: group.stops.length,
                    routeTotalKm: dayLegs.totalKm,
                    maxLegKm: dayLegs.maxLegKm,
                  }
                )
              : null;

          const dayHours = group.stops.reduce((sum, s) => sum + s.hours, 0);

          return (
            <div key={group.day} className="space-y-2">
              {tripType === "multi" ? (
                <div className="space-y-1 border-b border-border/70 pb-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal tabular-nums">
                      Day {group.day}{" "}
                      {group.stops.length > 0
                        ? `(~${Number(dayHours.toFixed(1))} hrs${dayLegs.totalKm > 0 ? ` / ~${dayLegs.totalKm} km approx.` : ""})`
                        : ""}
                    </h3>
                    {dayFlow ? (
                      <span
                        className={`text-[11px] font-semibold ${FLOW_TEXT_CLASS[dayFlow.level]}`}
                      >
                        {dayFlow.title}
                      </span>
                    ) : (
                      <span className="text-[11px] text-ink-muted">
                        Open day
                      </span>
                    )}
                  </div>
                  {dayFlow && dayFlow.level === "spread" ? (
                    <p className="text-[11px] leading-snug text-terracotta">
                      {dayFlow.message}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {group.stops.length === 0 ? (
                <p className="rounded-sm border border-dashed border-border bg-ivory/60 px-3 py-2 text-xs text-ink-muted">
                  No stops assigned yet. Assign a stop below or leave flexible
                  for Wayan.
                </p>
              ) : (
                <ol className="space-y-1">
                  {group.stops.map((stop, stopIdx) => {
                    const globalIdx = indexMap.get(stop.id) ?? 0;
                    const isDragging = draggingIdx === globalIdx;
                    const isOver =
                      dragOverIdx === globalIdx && draggingIdx !== globalIdx;
                    const legAfterKm =
                      stopIdx < dayLegs.legsKm.length
                        ? dayLegs.legsKm[stopIdx]
                        : null;

                    return (
                      <Fragment key={stop.id}>
                        <li
                          draggable={tripType === "single"}
                          onDragStart={(e) => {
                            setDraggingIdx(globalIdx);
                            e.dataTransfer.effectAllowed = "move";
                            e.dataTransfer.setData(
                              "text/plain",
                              String(globalIdx)
                            );
                          }}
                          onDragOver={(e) => {
                            if (tripType !== "single") return;
                            e.preventDefault();
                            e.dataTransfer.dropEffect = "move";
                            if (dragOverIdx !== globalIdx) {
                              setDragOverIdx(globalIdx);
                            }
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            if (
                              draggingIdx !== null &&
                              draggingIdx !== globalIdx
                            ) {
                              onReorder(draggingIdx, globalIdx);
                            }
                            setDraggingIdx(null);
                            setDragOverIdx(null);
                          }}
                          onDragEnd={() => {
                            setDraggingIdx(null);
                            setDragOverIdx(null);
                          }}
                          className={`flex items-center justify-between gap-2 rounded-sm border px-2.5 py-2 transition-colors ${
                            isOver
                              ? "border-forest bg-forest/8"
                              : "border-border bg-ivory/80"
                          } ${isDragging ? "opacity-55" : ""}`}
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-2">
                            {tripType === "single" ? (
                              <GripVertical
                                className="h-4 w-4 shrink-0 text-ink-muted cursor-grab"
                                aria-hidden="true"
                              />
                            ) : null}
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 bg-forest"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-xs sm:text-sm font-semibold text-charcoal">
                                {stop.name}
                              </p>
                              <p className="truncate text-[11px] text-ink-muted">
                                {ZONE_LABELS[stop.region]}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            {tripType === "multi" ? (
                              <select
                                aria-label={`Day for ${stop.name}`}
                                value={dayById[stop.id] ?? 1}
                                onChange={(e) =>
                                  onAssignDay(stop.id, Number(e.target.value))
                                }
                                className="min-h-[40px] rounded-sm border border-border bg-surface px-2 text-xs font-semibold text-charcoal cursor-pointer"
                              >
                                {Array.from(
                                  { length: Math.max(2, days) },
                                  (_, d) => d + 1
                                ).map((d) => {
                                  const otherStops = grouped[d - 1]?.stops.filter(
                                    (item) => item.id !== stop.id
                                  ) ?? [];
                                  const check = canJoinDay(otherStops, stop);
                                  const isCurrent = (dayById[stop.id] ?? 1) === d;
                                  return (
                                    <option
                                      key={d}
                                      value={d}
                                      disabled={!isCurrent && !check.ok}
                                    >
                                      Day {d}
                                      {!isCurrent && !check.ok
                                        ? " (far/diff region)"
                                        : ""}
                                    </option>
                                  );
                                })}
                              </select>
                            ) : null}

                            <button
                              type="button"
                              aria-label={`Move ${stop.name} up`}
                              disabled={globalIdx === 0}
                              onClick={() => onReorder(globalIdx, globalIdx - 1)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface text-charcoal hover:bg-linen disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Move ${stop.name} down`}
                              disabled={globalIdx === stops.length - 1}
                              onClick={() => onReorder(globalIdx, globalIdx + 1)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface text-charcoal hover:bg-linen disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${stop.name}`}
                              onClick={() => onRemove(stop.id)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface text-ink-muted hover:text-danger hover:bg-linen cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </li>

                        {legAfterKm !== null ? (
                          <li
                            aria-label={`Estimated road distance to next stop: approximately ${legAfterKm} km`}
                            className="flex items-center gap-1.5 pl-6 py-0.5 text-[11px] font-medium text-ink-muted tabular-nums"
                          >
                            <Route
                              className="h-3 w-3 shrink-0 text-forest/70"
                              aria-hidden="true"
                            />
                            <span>
                              ~{legAfterKm} km by road (approx.)
                            </span>
                          </li>
                        ) : null}
                      </Fragment>
                    );
                  })}
                </ol>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
