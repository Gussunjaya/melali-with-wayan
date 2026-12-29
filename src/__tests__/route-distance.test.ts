import { describe, expect, it } from "vitest";
import { customDestinations } from "@/data/custom-destinations";
import {
  calculateRouteLegs,
  canJoinDay,
  estimateRoadKm,
  evaluateCandidateDistance,
  findDayForCandidate,
  MAX_SAME_DAY_LEG_KM,
  MAX_SAME_DAY_TOTAL_KM,
} from "@/lib/route-distance";

const byId = new Map(customDestinations.map((d) => [d.id, d]));

function getDest(id: string) {
  const d = byId.get(id);
  if (!d) throw new Error(`Missing destination ${id}`);
  return d;
}

describe("Bali route distance guards", () => {
  it("provides valid WGS84 Bali coordinates on all 59 destinations", () => {
    expect(customDestinations.length).toBe(59);
    for (const dest of customDestinations) {
      expect(dest.lat).toBeGreaterThanOrEqual(-8.9);
      expect(dest.lat).toBeLessThanOrEqual(-8.0);
      expect(dest.lng).toBeGreaterThanOrEqual(114.4);
      expect(dest.lng).toBeLessThanOrEqual(115.8);
    }
  });

  it("estimates realistic approximate road distances across Bali", () => {
    const tegallalang = getDest("dest-tegallalang");
    const tirtaEmpul = getDest("dest-tirta-empul");
    const monkeyForest = getDest("dest-monkey-forest");
    const canggu = getDest("dest-canggu-seminyak");
    const lempuyang = getDest("dest-lempuyang");
    const uluwatu = getDest("dest-uluwatu-temple");
    const lovina = getDest("dest-lovina");

    expect(estimateRoadKm(tegallalang, tirtaEmpul)).toBeLessThan(15);
    const ubudCanggu = estimateRoadKm(monkeyForest, canggu);
    expect(ubudCanggu).toBeGreaterThanOrEqual(20);
    expect(ubudCanggu).toBeLessThanOrEqual(38);
    expect(estimateRoadKm(tegallalang, lempuyang)).toBeGreaterThan(
      MAX_SAME_DAY_LEG_KM
    );
    expect(estimateRoadKm(tegallalang, uluwatu)).toBeGreaterThan(
      MAX_SAME_DAY_LEG_KM
    );
    expect(estimateRoadKm(tegallalang, lovina)).toBeGreaterThan(
      MAX_SAME_DAY_LEG_KM
    );
  });

  it("blocks far-apart candidates exceeding 45 km leg or 75 km total limits", () => {
    const tegallalang = getDest("dest-tegallalang");
    const lempuyang = getDest("dest-lempuyang");
    const kintamani = getDest("dest-kintamani");

    const farEval = evaluateCandidateDistance([tegallalang], lempuyang);
    expect(farEval.exceedsDistanceLimit).toBe(true);
    expect(farEval.isDifferentRegion).toBe(true);
    expect(farEval.blockReason).toContain(`${MAX_SAME_DAY_LEG_KM} km`);

    const nearbyDiffRegion = evaluateCandidateDistance([tegallalang], kintamani);
    expect(nearbyDiffRegion.exceedsDistanceLimit).toBe(false);
    expect(nearbyDiffRegion.isDifferentRegion).toBe(true);

    const lovina = getDest("dest-lovina");
    const uluwatu = getDest("dest-uluwatu-temple");
    const ubud = getDest("dest-ubud-palace");
    const totalCheck = calculateRouteLegs([lovina, ubud, uluwatu]);
    expect(totalCheck.totalKm).toBeGreaterThan(MAX_SAME_DAY_TOTAL_KM);

    const joinBad = canJoinDay([tegallalang], kintamani);
    expect(joinBad.ok).toBe(false);
    const joinGood = canJoinDay([tegallalang], getDest("dest-tirta-empul"));
    expect(joinGood.ok).toBe(true);
  });

  it("assigns different-region stops to separate days in multi-day trips", () => {
    const ubud = getDest("dest-tegallalang");
    const tirtaEmpul = getDest("dest-tirta-empul");
    const lempuyang = getDest("dest-lempuyang");
    const uluwatu = getDest("dest-uluwatu-temple");

    expect(findDayForCandidate([[ubud], []], tirtaEmpul)).toEqual({
      targetDay: 1,
      needsNewDay: false,
    });
    expect(findDayForCandidate([[ubud], []], lempuyang)).toEqual({
      targetDay: 2,
      needsNewDay: false,
    });
    expect(findDayForCandidate([[ubud], [lempuyang]], uluwatu)).toEqual({
      targetDay: 3,
      needsNewDay: true,
    });
  });
});
