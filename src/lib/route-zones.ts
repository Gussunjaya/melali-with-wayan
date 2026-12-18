import type {
  DurationPreference,
  Region,
  TripType,
} from "@/data/types";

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
  if (nextRegions.length === 2) {
    const [a, b] = nextRegions;
    if (ZONE_ADJACENCY[a].includes(b)) {
      return { isFar: false, recommendedDays: 1, regions: nextRegions };
    }
  }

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
  }
): RouteAnalysis {
  const zones = Array.from(new Set(selectedRegions));
  const stopCount = opts.stopCount ?? selectedRegions.length;
  const hasTooManyStops = opts.tripType === "single" && stopCount > 5;

  if (zones.length === 0) {
    return {
      level: "empty",
      zones: [],
      title: "Select destinations below",
      message:
        "Tap any spots on your Bali wishlist to see how smoothly they fit together on the road.",
      suggestFullDay: false,
      hasTooManyStops: false,
      isFarApart: false,
      isBlockedSingleDay: false,
      recommendedDays: 1,
    };
  }

  if (zones.length === 1) {
    return {
      level: hasTooManyStops ? "spread" : "single-zone",
      zones,
      title: hasTooManyStops
        ? "More than 5 stops in one day"
        : "Great single-day flow",
      message: hasTooManyStops
        ? `You picked ${stopCount} stops in ${ZONE_LABELS[zones[0]]}. Most relaxed days fit up to 5 stops cleanly, or split into 2 days for a slower pace.`
        : `All selected spots are in ${ZONE_LABELS[zones[0]]}, keeping driving time short and relaxed.`,
      suggestFullDay: false,
      hasTooManyStops,
      isFarApart: false,
      isBlockedSingleDay: false,
      recommendedDays: 1,
    };
  }

  if (zones.length === 2) {
    const [a, b] = zones;
    const isAdjacent = ZONE_ADJACENCY[a].includes(b);
    if (isAdjacent) {
      const suggestFullDay =
        opts.tripType === "single" && opts.duration === "half";
      return {
        level: hasTooManyStops ? "spread" : "adjacent",
        zones,
        title: hasTooManyStops
          ? "More than 5 stops in one day"
          : "Doable in one Full Day",
        message: hasTooManyStops
          ? `${ZONE_LABELS[a]} and ${ZONE_LABELS[b]} sit next to each other, though ${stopCount} stops is a busy day. Wayan can help prioritize or split them.`
          : suggestFullDay
            ? `${ZONE_LABELS[a]} and ${ZONE_LABELS[b]} sit next to each other. Switching to Full-Day (~10h) gives you enough breathing room.`
            : `${ZONE_LABELS[a]} and ${ZONE_LABELS[b]} pair well on a Full-Day loop with Wayan.`,
        suggestFullDay,
        hasTooManyStops,
        isFarApart: false,
        isBlockedSingleDay: false,
        recommendedDays: 1,
      };
    }
  }

  const recommendedDays = Math.min(14, Math.max(2, zones.length));
  const isBlockedSingleDay = opts.tripType === "single";

  return {
    level: "spread",
    zones,
    title: isBlockedSingleDay
      ? "Too far apart for a 1-day tour"
      : "Multi-day route across Bali regions",
    message:
      opts.tripType === "multi"
        ? "These spots span distinct Bali regions. Group nearby areas into separate days so you spend less time in traffic."
        : "Combining far-apart Bali regions in one day (like Ubud with East or North Bali) means hours in heavy traffic, rushed stops, and a higher quote for distance and petrol. Switch to Multi-Day to continue.",
    suggestFullDay: false,
    hasTooManyStops,
    isFarApart: true,
    isBlockedSingleDay,
    recommendedDays,
  };
}
