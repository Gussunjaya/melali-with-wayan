import { describe, expect, it } from "vitest";
import { analyzeRoute } from "@/lib/route-zones";

describe("Bali route zone analyzer", () => {
  it("handles empty selection", () => {
    const res = analyzeRoute([], { duration: "full", tripType: "single" });
    expect(res.level).toBe("empty");
    expect(res.zones).toEqual([]);
  });

  it("treats duplicate picks in the same zone as single-zone", () => {
    const res = analyzeRoute(["ubud-central", "ubud-central"], {
      duration: "full",
      tripType: "single",
    });
    expect(res.level).toBe("single-zone");
    expect(res.zones).toEqual(["ubud-central"]);
    expect(res.title).toBe("Great single-day flow");
    expect(res.suggestFullDay).toBe(false);
  });

  it("recognizes adjacent zones and suggests Full-Day when Half-Day is picked", () => {
    const ubudEast = analyzeRoute(["ubud-central", "east-karangasem"], {
      duration: "half",
      tripType: "single",
    });
    expect(ubudEast.level).toBe("adjacent");
    expect(ubudEast.title).toBe("Doable in one Full Day");
    expect(ubudEast.suggestFullDay).toBe(true);

    const westSouth = analyzeRoute(["west-tanah-lot", "south-uluwatu"], {
      duration: "full",
      tripType: "single",
    });
    expect(westSouth.level).toBe("adjacent");
    expect(westSouth.suggestFullDay).toBe(false);
  });

  it("flags distant pairs and 3+ zones as spread across regions", () => {
    const farPair = analyzeRoute(["east-karangasem", "south-uluwatu"], {
      duration: "full",
      tripType: "single",
    });
    expect(farPair.level).toBe("spread");
    expect(farPair.title).toBe("Covers multiple regions");
    expect(farPair.message).toContain(
      "Consider a Full-Day or Multi-Day itinerary with Wayan"
    );

    const threeZones = analyzeRoute(
      ["ubud-central", "east-karangasem", "north-bedugul"],
      { duration: "full", tripType: "multi" }
    );
    expect(threeZones.level).toBe("spread");
    expect(threeZones.message).toContain("split");
  });
});
