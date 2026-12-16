import type { Region } from "@/data/types";

export interface CustomDayGroup<T> {
  day: number;
  stops: T[];
}

export function reorderList<T>(
  items: readonly T[],
  fromIndex: number,
  toIndex: number
): T[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length
  ) {
    return [...items];
  }
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  if (moved !== undefined) {
    next.splice(toIndex, 0, moved);
  }
  return next;
}

export function normalizeDayAssignments(
  selectedIds: readonly string[],
  dayById: Readonly<Record<string, number>>,
  maxDays: number
): Record<string, number> {
  const safeMax = Math.max(1, maxDays);
  const next: Record<string, number> = {};
  for (const id of selectedIds) {
    const raw = dayById[id];
    const clamped =
      typeof raw === "number" && Number.isFinite(raw)
        ? Math.min(safeMax, Math.max(1, Math.trunc(raw)))
        : 1;
    next[id] = clamped;
  }
  return next;
}

export function groupStopsByDay<T extends { id: string }>(
  orderedStops: readonly T[],
  dayById: Readonly<Record<string, number>>,
  days: number
): CustomDayGroup<T>[] {
  const totalDays = Math.max(1, days);
  const buckets: CustomDayGroup<T>[] = Array.from(
    { length: totalDays },
    (_, i) => ({
      day: i + 1,
      stops: [],
    })
  );

  for (const stop of orderedStops) {
    const assigned = dayById[stop.id] ?? 1;
    const clamped = Math.min(totalDays, Math.max(1, assigned));
    buckets[clamped - 1].stops.push(stop);
  }

  return buckets;
}

export function autoGroupStopsByRegion<
  T extends { id: string; region: Region },
>(orderedStops: readonly T[], days: number): Record<string, number> {
  const totalDays = Math.max(1, days);
  const uniqueRegions: Region[] = [];
  for (const stop of orderedStops) {
    if (!uniqueRegions.includes(stop.region)) {
      uniqueRegions.push(stop.region);
    }
  }

  const regionToDay = new Map<Region, number>();
  uniqueRegions.forEach((region, idx) => {
    regionToDay.set(region, (idx % totalDays) + 1);
  });

  const assignments: Record<string, number> = {};
  for (const stop of orderedStops) {
    assignments[stop.id] = regionToDay.get(stop.region) ?? 1;
  }
  return assignments;
}
