import { describe, expect, it } from "vitest";
import { analyzeRoute } from "@/lib/route-zones";

describe("Bali route zone analyzer", () => {
  it("handles empty selection", () => {
    const res = analyzeRoute([], { duration: "full", tripType: "single" });
    expect(res.level).toBe("empty");
    expect(res.zones).toEqual([]);
    expect(res.hasTooManyStops).toBe(false);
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
  });

  it("recognizes nearby region pairs and suggests Full-Day when Half-Day is picked", () => {
    const ubudEast = analyzeRoute(["ubud", "east"], {
      duration: "half",
      tripType: "single",
    });
    expect(ubudEast.level).toBe("adjacent");
    expect(ubudEast.title).toBe("Doable in one Full Day");
    expect(ubudEast.suggestFullDay).toBe(true);

    const westSouth = analyzeRoute(["west", "south"], {
      duration: "full",
      tripType: "single",
    });
    expect(westSouth.level).toBe("adjacent");
    expect(westSouth.suggestFullDay).toBe(false);
  });

  it("flags far-apart pairs and 3+ regions as spread", () => {
    const farPair = analyzeRoute(["east", "south"], {
      duration: "full",
      tripType: "single",
    });
    expect(farPair.level).toBe("spread");
    expect(farPair.title).toBe("Covers far-apart regions");

    const threeZones = analyzeRoute(["ubud", "east", "north"], {
      duration: "full",
      tripType: "multi",
    });
    expect(threeZones.level).toBe("spread");
    expect(threeZones.message).toContain("Group nearby areas");
  });

  it("warns without blocking when a single day has more than 5 stops", () => {
    const busyDay = analyzeRoute(["ubud", "ubud", "ubud", "ubud", "ubud", "ubud"], {
      duration: "full",
      tripType: "single",
      stopCount: 6,
    });
    expect(busyDay.hasTooManyStops).toBe(true);
    expect(busyDay.level).toBe("spread");
    expect(busyDay.title).toBe("More than 5 stops in one day");
  });
});
