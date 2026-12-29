import type { CustomDestination, Region } from "@/data/types";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export const BALI_ROAD_FACTOR = 1.35;
export const MAX_SAME_DAY_LEG_KM = 45;
export const MAX_SAME_DAY_TOTAL_KM = 75;

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function haversineKm(a: GeoPoint, b: GeoPoint): number {
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);

  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng;
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(Math.max(0, 1 - h)));
  return EARTH_RADIUS_KM * c;
}

export function estimateRoadKm(a: GeoPoint, b: GeoPoint): number {
  const straight = haversineKm(a, b);
  if (straight < 0.05) return 0;
  return Math.max(1, Math.round(straight * BALI_ROAD_FACTOR));
}

export interface RouteLegSummary {
  legsKm: number[];
  totalKm: number;
  maxLegKm: number;
}

export function calculateRouteLegs(
  stops: readonly GeoPoint[]
): RouteLegSummary {
  if (stops.length < 2) {
    return { legsKm: [], totalKm: 0, maxLegKm: 0 };
  }

  const legsKm: number[] = [];
  let totalKm = 0;
  let maxLegKm = 0;

  for (let i = 1; i < stops.length; i += 1) {
    const km = estimateRoadKm(stops[i - 1], stops[i]);
    legsKm.push(km);
    totalKm += km;
    if (km > maxLegKm) maxLegKm = km;
  }

  return { legsKm, totalKm, maxLegKm };
}

export interface CandidateDistanceEvaluation {
  distanceFromLastKm: number;
  maxDistanceToAnyKm: number;
  projectedTotalKm: number;
  exceedsDistanceLimit: boolean;
  isDifferentRegion: boolean;
  blockReason: string | null;
}

export function evaluateCandidateDistance(
  currentStops: readonly CustomDestination[],
  candidate: CustomDestination
): CandidateDistanceEvaluation {
  if (currentStops.length === 0) {
    return {
      distanceFromLastKm: 0,
      maxDistanceToAnyKm: 0,
      projectedTotalKm: 0,
      exceedsDistanceLimit: false,
      isDifferentRegion: false,
      blockReason: null,
    };
  }

  const lastStop = currentStops[currentStops.length - 1];
  const distanceFromLastKm = estimateRoadKm(lastStop, candidate);
  let maxDistanceToAnyKm = 0;
  for (const stop of currentStops) {
    const d = estimateRoadKm(stop, candidate);
    if (d > maxDistanceToAnyKm) maxDistanceToAnyKm = d;
  }

  const projected = calculateRouteLegs([...currentStops, candidate]);
  const isDifferentRegion = !currentStops.some(
    (stop) => stop.region === candidate.region
  );

  const legExceeded =
    distanceFromLastKm > MAX_SAME_DAY_LEG_KM ||
    maxDistanceToAnyKm > MAX_SAME_DAY_LEG_KM;
  const totalExceeded = projected.totalKm > MAX_SAME_DAY_TOTAL_KM;
  const exceedsDistanceLimit = legExceeded || totalExceeded;

  let blockReason: string | null = null;
  if (legExceeded) {
    const worstKm = Math.max(distanceFromLastKm, maxDistanceToAnyKm);
    blockReason = `~${worstKm} km away (over ${MAX_SAME_DAY_LEG_KM} km same-day limit)`;
  } else if (totalExceeded) {
    blockReason = `Brings day route to ~${projected.totalKm} km (over ${MAX_SAME_DAY_TOTAL_KM} km same-day limit)`;
  }

  return {
    distanceFromLastKm,
    maxDistanceToAnyKm,
    projectedTotalKm: projected.totalKm,
    exceedsDistanceLimit,
    isDifferentRegion,
    blockReason,
  };
}

export function canJoinDay(
  dayStops: readonly CustomDestination[],
  candidate: CustomDestination
): { ok: boolean; reason: string | null } {
  if (dayStops.length === 0) return { ok: true, reason: null };
  const evalDist = evaluateCandidateDistance(dayStops, candidate);
  if (evalDist.isDifferentRegion) {
    return {
      ok: false,
      reason: `Different Bali region (${dayStops[0].region} vs ${candidate.region})`,
    };
  }
  if (evalDist.exceedsDistanceLimit) {
    return { ok: false, reason: evalDist.blockReason };
  }
  return { ok: true, reason: null };
}

export function findDayForCandidate(
  stopsByDay: readonly (readonly CustomDestination[])[],
  candidate: CustomDestination
): { targetDay: number; needsNewDay: boolean } {
  for (let i = 0; i < stopsByDay.length; i += 1) {
    const dayStops = stopsByDay[i];
    if (
      dayStops.length > 0 &&
      dayStops[0].region === candidate.region &&
      !evaluateCandidateDistance(dayStops, candidate).exceedsDistanceLimit
    ) {
      return { targetDay: i + 1, needsNewDay: false };
    }
  }
  const emptyIdx = stopsByDay.findIndex((dayStops) => dayStops.length === 0);
  if (emptyIdx !== -1) {
    return { targetDay: emptyIdx + 1, needsNewDay: false };
  }
  return { targetDay: stopsByDay.length + 1, needsNewDay: true };
}

export function getRegionSpan(stops: readonly { region: Region }[]): Region[] {
  return Array.from(new Set(stops.map((s) => s.region)));
}
