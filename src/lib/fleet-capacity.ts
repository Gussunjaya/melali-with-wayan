import { guideFleet } from "@/data/guide-fleet";

export interface CapacityAdvice {
  level: "info" | "caution";
  title: string;
  message: string;
}

export function evaluateAirportCapacity(
  pax: number,
  luggage: number
): CapacityAdvice | null {
  const { airportTransferOptimalPax } = guideFleet.vehicle;
  if (
    pax > airportTransferOptimalPax ||
    (pax >= airportTransferOptimalPax && luggage >= 4) ||
    luggage >= 6
  ) {
    return {
      level: "caution",
      title: "Suzuki APV luggage space check",
      message:
        "Our Suzuki APV fits up to 4 guests with standard suitcases most comfortably. With your passenger or bag count, please confirm your exact suitcase sizes with Wayan on WhatsApp.",
    };
  }
  return null;
}

export function evaluateDayTourCapacity(pax: number): CapacityAdvice | null {
  const { dayTourOptimalPax, dayTourMaxComfortPax } = guideFleet.vehicle;
  if (pax > dayTourOptimalPax) {
    return {
      level: "info",
      title: "Comfort note for larger groups",
      message: `The Suzuki APV rides most comfortably with up to ${dayTourOptimalPax}–${dayTourMaxComfortPax} guests on sightseeing tours (no luggage). Feel free to check seating details with Wayan on WhatsApp.`,
    };
  }
  return null;
}
