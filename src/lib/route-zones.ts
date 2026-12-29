import type {
  DurationPreference,
  Region,
  TripType,
} from "@/data/types";
import {
  MAX_SAME_DAY_LEG_KM,
  MAX_SAME_DAY_TOTAL_KM,
} from "./route-distance";

export const ZONE_LABELS: Record<Region, string> = {
  ubud: "Ubud & Central Bali",
  highlands: "Kintamani & Highlands",
  east: "East Bali & Karangasem",
  north: "North Bali & Bedugul",
  west: "West Bali & Tanah Lot",
  south: "South Bali & Uluwatu",
};

export const REGION_SHORT_LABELS: Record<Region, string> = {
  ubud: "Ubud",
  highlands: "Highlands",
  east: "East",
  north: "North",
  west: "West",
  south: "South",
};

export const ZONE_ADJACENCY: Record<Region, Region[]> = {
  ubud: ["highlands", "west"],
  highlands: ["ubud", "east", "north"],
  east: ["highlands"],
  north: ["highlands", "west"],
  west: ["ubud", "north", "south"],
  south: ["west"],
};

export type RouteLevel = "empty" | "single-zone" | "adjacent" | "spread";

export interface RouteAnalysis {
  level: RouteLevel;
  zones: Region[];
  title: string;
  message: string;
  suggestFullDay: boolean;
  hasTooManyStops: boolean;
  isFarApart: boolean;
  isBlockedSingleDay: boolean;
  recommendedDays: number;
}

export function evaluateSingleDayCandidate(
  currentRegions: Region[],
  candidateRegion: Region
): { isFar: boolean; recommendedDays: number; regions: Region[] } {
  const uniqueCurrent = Array.from(new Set(currentRegions));
  if (uniqueCurrent.length === 0 || uniqueCurrent.includes(candidateRegion)) {
    const regions =
      uniqueCurrent.length === 0 ? [candidateRegion] : uniqueCurrent;
    return { isFar: false, recommendedDays: 1, regions };
  }

  const nextRegions = Array.from(new Set([...uniqueCurrent, candidateRegion]));
  return {
    isFar: true,
    recommendedDays: Math.min(14, Math.max(2, nextRegions.length)),
    regions: nextRegions,
  };
}

export function analyzeRoute(
  selectedRegions: Region[],
  opts: {
    duration: DurationPreference;
    tripType: TripType;
    stopCount?: number;
    routeTotalKm?: number;
    maxLegKm?: number;
  }
): RouteAnalysis {
  const zones = Array.from(new Set(selectedRegions));
  const stopCount = opts.stopCount ?? selectedRegions.length;
  const hasTooManyStops = opts.tripType === "single" && stopCount > 5;
  const exceedsLegLimit =
    opts.tripType === "single" &&
    typeof opts.maxLegKm === "number" &&
    opts.maxLegKm > MAX_SAME_DAY_LEG_KM;
  const exceedsTotalLimit =
    opts.tripType === "single" &&
    typeof opts.routeTotalKm === "number" &&
    opts.routeTotalKm > MAX_SAME_DAY_TOTAL_KM;
  const exceedsDistanceLimit = exceedsLegLimit || exceedsTotalLimit;

  if (zones.length === 0) {
    return {
      level: "empty",
      zones: [],
      title: "Select destinations below",
      message:
        "Tap any spots on your Bali wishlist to check road distance and keep each day inside one comfortable Bali region.",
      suggestFullDay: false,
      hasTooManyStops: false,
      isFarApart: false,
      isBlockedSingleDay: false,
      recommendedDays: 1,
    };
  }

  if (zones.length === 1) {
    if (exceedsDistanceLimit) {
      const distanceNote = exceedsLegLimit
        ? `A leg in this day is ~${opts.maxLegKm} km by road (over the ${MAX_SAME_DAY_LEG_KM} km same-day limit).`
        : `This day adds up to ~${opts.routeTotalKm} km by road (over the ${MAX_SAME_DAY_TOTAL_KM} km same-day limit).`;
      return {
        level: "spread",
        zones,
        title: "Too far for a 1-day tour",
        message: `${distanceNote} Split these stops into 2 days so driving stays relaxed.`,
        suggestFullDay: false,
        hasTooManyStops,
        isFarApart: true,
        isBlockedSingleDay: true,
        recommendedDays: 2,
      };
    }

    return {
      level: hasTooManyStops ? "spread" : "single-zone",
      zones,
      title: hasTooManyStops
        ? "More than 5 stops in one day"
        : "Great single-day flow",
      message: hasTooManyStops
        ? `You picked ${stopCount} stops in ${ZONE_LABELS[zones[0]]}. Most relaxed days fit up to 5 stops cleanly, or split into 2 days for a slower pace.`
        : `All selected spots stay in ${ZONE_LABELS[zones[0]]}, keeping driving short and relaxed.`,
      suggestFullDay: false,
      hasTooManyStops,
      isFarApart: false,
      isBlockedSingleDay: false,
      recommendedDays: 1,
    };
  }

  const recommendedDays = Math.min(14, Math.max(2, zones.length));
  const isBlockedSingleDay = opts.tripType === "single";

  return {
    level: "spread",
    zones,
    title: isBlockedSingleDay
      ? "Separate days required for different regions"
      : "Multi-day route across Bali regions",
    message:
      opts.tripType === "multi"
        ? "Each Bali region is grouped onto its own day to avoid long cross-island drives and keep every stop relaxed."
        : "Each Bali region needs its own day even on a Full-Day tour (max 45 km between stops, max 75 km total per day). Switch to Multi-Day to keep both regions.",
    suggestFullDay: false,
    hasTooManyStops,
    isFarApart: true,
    isBlockedSingleDay,
    recommendedDays,
  };
}
