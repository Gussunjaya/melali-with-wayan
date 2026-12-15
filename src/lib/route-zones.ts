import type {
  DurationPreference,
  RouteZone,
  TripType,
} from "@/data/types";

export const ZONE_LABELS: Record<RouteZone, string> = {
  "ubud-central": "Ubud & Central Bali",
  "south-uluwatu": "South Bali & Uluwatu",
  "east-karangasem": "East Bali & Karangasem",
  "north-bedugul": "North Bali & Bedugul",
  "west-tanah-lot": "West Bali & Tanah Lot",
};

export const ZONE_ADJACENCY: Record<RouteZone, RouteZone[]> = {
  "ubud-central": [
    "south-uluwatu",
    "east-karangasem",
    "north-bedugul",
    "west-tanah-lot",
  ],
  "south-uluwatu": ["ubud-central", "west-tanah-lot"],
  "east-karangasem": ["ubud-central"],
  "north-bedugul": ["ubud-central", "west-tanah-lot"],
  "west-tanah-lot": ["ubud-central", "south-uluwatu", "north-bedugul"],
};

export type RouteLevel = "empty" | "single-zone" | "adjacent" | "spread";

export interface RouteAnalysis {
  level: RouteLevel;
  zones: RouteZone[];
  title: string;
  message: string;
  suggestFullDay: boolean;
}

export function analyzeRoute(
  selectedZones: RouteZone[],
  opts: { duration: DurationPreference; tripType: TripType }
): RouteAnalysis {
  const zones = Array.from(new Set(selectedZones));

  if (zones.length === 0) {
    return {
      level: "empty",
      zones: [],
      title: "Select destinations below",
      message:
        "Tap any spots on your Bali wishlist to see how smoothly they fit together on the road.",
      suggestFullDay: false,
    };
  }

  if (zones.length === 1) {
    return {
      level: "single-zone",
      zones,
      title: "Great single-day flow",
      message: `All selected spots are in ${ZONE_LABELS[zones[0]]}, keeping driving time short and relaxed.`,
      suggestFullDay: false,
    };
  }

  if (zones.length === 2) {
    const [a, b] = zones;
    const isAdjacent = ZONE_ADJACENCY[a].includes(b);
    if (isAdjacent) {
      const suggestFullDay =
        opts.tripType === "single" && opts.duration === "half";
      return {
        level: "adjacent",
        zones,
        title: "Doable in one Full Day",
        message: suggestFullDay
          ? `${ZONE_LABELS[a]} and ${ZONE_LABELS[b]} sit next to each other. Switching to Full-Day (~10h) gives you enough breathing room.`
          : `${ZONE_LABELS[a]} and ${ZONE_LABELS[b]} pair well on a Full-Day loop with Wayan.`,
        suggestFullDay,
      };
    }
  }

  return {
    level: "spread",
    zones,
    title: "Covers multiple regions",
    message:
      opts.tripType === "multi"
        ? "These spots span distinct Bali regions. Wayan will help split them neatly across your consecutive days."
        : "These spots are in distant regions. Consider a Full-Day or Multi-Day itinerary with Wayan so you spend less time in traffic.",
    suggestFullDay: opts.tripType === "single" && opts.duration === "half",
  };
}
