import { describe, expect, it } from "vitest";
import { analyzeRoute, evaluateSingleDayCandidate } from "@/lib/route-zones";

describe("Bali route zone analyzer", () => {
  it("handles empty selection", () => {
    const res = analyzeRoute([], { duration: "full", tripType: "single" });
    expect(res.level).toBe("empty");
    expect(res.zones).toEqual([]);
    expect(res.hasTooManyStops).toBe(false);
    expect(res.isBlockedSingleDay).toBe(false);
  });

  it("treats duplicate picks in the same region as single-zone", () => {
    const res = analyzeRoute(["ubud", "ubud"], {
      duration: "full",
      tripType: "single",
      routeTotalKm: 18,
      maxLegKm: 10,
    });
    expect(res.level).toBe("single-zone");
    expect(res.zones).toEqual(["ubud"]);
    expect(res.title).toBe("Great single-day flow");
    expect(res.suggestFullDay).toBe(false);
    expect(res.isBlockedSingleDay).toBe(false);
  });

  it("blocks any 2 different regions on a 1-day tour even when Full-Day is selected", () => {
    const ubudHighlands = analyzeRoute(["ubud", "highlands"], {
      duration: "full",
      tripType: "single",
    });
    expect(ubudHighlands.level).toBe("spread");
    expect(ubudHighlands.isBlockedSingleDay).toBe(true);
    expect(ubudHighlands.recommendedDays).toBe(2);

    const westSouth = analyzeRoute(["west", "south"], {
      duration: "full",
      tripType: "single",
    });
    expect(westSouth.level).toBe("spread");
    expect(westSouth.isBlockedSingleDay).toBe(true);
    expect(westSouth.recommendedDays).toBe(2);

    expect(evaluateSingleDayCandidate(["ubud"], "highlands").isFar).toBe(true);
    expect(evaluateSingleDayCandidate(["ubud"], "ubud").isFar).toBe(false);
  });

  it("blocks single-day trips when leg or total road distance exceeds limits", () => {
    const legBlocked = analyzeRoute(["north", "north"], {
      duration: "full",
      tripType: "single",
      maxLegKm: 52,
      routeTotalKm: 52,
    });
    expect(legBlocked.isBlockedSingleDay).toBe(true);
    expect(legBlocked.title).toBe("Too far for a 1-day tour");
    expect(legBlocked.message).toContain("45 km");

    const totalBlocked = analyzeRoute(["east", "east", "east"], {
      duration: "full",
      tripType: "single",
      maxLegKm: 32,
      routeTotalKm: 82,
    });
    expect(totalBlocked.isBlockedSingleDay).toBe(true);
    expect(totalBlocked.message).toContain("75 km");
  });

  it("flags far-apart pairs and 3+ regions cleanly in multi-day mode", () => {
    const threeZones = analyzeRoute(["ubud", "east", "north"], {
      duration: "full",
      tripType: "multi",
    });
    expect(threeZones.level).toBe("spread");
    expect(threeZones.isBlockedSingleDay).toBe(false);
    expect(threeZones.recommendedDays).toBe(3);
    expect(threeZones.message).toContain("grouped onto its own day");
  });

  it("warns without blocking when a single day in one zone has more than 5 stops", () => {
    const busyDay = analyzeRoute(
      ["ubud", "ubud", "ubud", "ubud", "ubud", "ubud"],
      {
        duration: "full",
        tripType: "single",
        stopCount: 6,
        maxLegKm: 12,
        routeTotalKm: 34,
      }
    );
    expect(busyDay.hasTooManyStops).toBe(true);
    expect(busyDay.isBlockedSingleDay).toBe(false);
    expect(busyDay.level).toBe("spread");
    expect(busyDay.title).toBe("More than 5 stops in one day");
  });
});
