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
  ubud: ["highlands", "east", "west"],
  highlands: ["ubud", "east", "north"],
  east: ["ubud", "highlands"],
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
        ? `You picked ${stopCount} stops in ${ZONE_LABELS[zones[0]]}. Most relaxed days fit up to 5 stops cleanly, or Wayan can advise what timing works.`
        : `All selected spots are in ${ZONE_LABELS[zones[0]]}, keeping driving time short and relaxed.`,
      suggestFullDay: false,
      hasTooManyStops,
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
      };
    }
  }

  return {
    level: "spread",
    zones,
    title: "Covers far-apart regions",
    message:
      opts.tripType === "multi"
        ? "These spots span distinct Bali regions. Group nearby areas into separate days so you spend less time in traffic."
        : hasTooManyStops
          ? `This day mixes distant regions with ${stopCount} stops. Consider splitting into a Multi-Day plan or trimmed single-day route with Wayan.`
          : "These spots mix distant Bali regions. Wayan can advise on real driving time or help split them across a Multi-Day itinerary.",
    suggestFullDay: opts.tripType === "single" && opts.duration === "half",
    hasTooManyStops,
  };
}
