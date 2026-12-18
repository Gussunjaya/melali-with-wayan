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
    });
    expect(res.level).toBe("single-zone");
    expect(res.zones).toEqual(["ubud"]);
    expect(res.title).toBe("Great single-day flow");
    expect(res.suggestFullDay).toBe(false);
    expect(res.isBlockedSingleDay).toBe(false);
  });

  it("recognizes nearby region pairs and suggests Full-Day when Half-Day is picked", () => {
    const ubudHighlands = analyzeRoute(["ubud", "highlands"], {
      duration: "half",
      tripType: "single",
    });
    expect(ubudHighlands.level).toBe("adjacent");
    expect(ubudHighlands.title).toBe("Doable in one Full Day");
    expect(ubudHighlands.suggestFullDay).toBe(true);
    expect(ubudHighlands.isBlockedSingleDay).toBe(false);

    const westSouth = analyzeRoute(["west", "south"], {
      duration: "full",
      tripType: "single",
    });
    expect(westSouth.level).toBe("adjacent");
    expect(westSouth.suggestFullDay).toBe(false);
  });

  it("blocks and flags far-apart 1-day combinations like Ubud + East Bali", () => {
    const ubudEast = analyzeRoute(["ubud", "east"], {
      duration: "full",
      tripType: "single",
    });
    expect(ubudEast.level).toBe("spread");
    expect(ubudEast.isFarApart).toBe(true);
    expect(ubudEast.isBlockedSingleDay).toBe(true);
    expect(ubudEast.recommendedDays).toBe(2);
    expect(ubudEast.title).toBe("Too far apart for a 1-day tour");

    const candidateFar = evaluateSingleDayCandidate(["ubud"], "east");
    expect(candidateFar.isFar).toBe(true);
    expect(candidateFar.recommendedDays).toBe(2);

    const candidateNearby = evaluateSingleDayCandidate(["ubud"], "highlands");
    expect(candidateNearby.isFar).toBe(false);
  });

  it("flags far-apart pairs and 3+ regions cleanly in multi-day mode", () => {
    const threeZones = analyzeRoute(["ubud", "east", "north"], {
      duration: "full",
      tripType: "multi",
    });
    expect(threeZones.level).toBe("spread");
    expect(threeZones.isBlockedSingleDay).toBe(false);
    expect(threeZones.recommendedDays).toBe(3);
    expect(threeZones.message).toContain("Group nearby areas");
  });

  it("warns without blocking when a single day in one zone has more than 5 stops", () => {
    const busyDay = analyzeRoute(
      ["ubud", "ubud", "ubud", "ubud", "ubud", "ubud"],
      {
        duration: "full",
        tripType: "single",
        stopCount: 6,
      }
    );
    expect(busyDay.hasTooManyStops).toBe(true);
    expect(busyDay.isBlockedSingleDay).toBe(false);
    expect(busyDay.level).toBe("spread");
    expect(busyDay.title).toBe("More than 5 stops in one day");
  });
});
