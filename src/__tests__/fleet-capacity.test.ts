import { describe, expect, it } from "vitest";
import {
  evaluateAirportCapacity,
  evaluateDayTourCapacity,
} from "@/lib/fleet-capacity";

describe("Suzuki APV capacity evaluator", () => {
  it("evaluates airport transfer pax and luggage limits", () => {
    expect(evaluateAirportCapacity(2, 2)).toBeNull();
    expect(evaluateAirportCapacity(4, 3)).toBeNull();
    expect(evaluateAirportCapacity(4, 4)).not.toBeNull();
    expect(evaluateAirportCapacity(5, 0)).not.toBeNull();
    expect(evaluateAirportCapacity(3, 8)).not.toBeNull();
  });

  it("evaluates day tour comfort threshold", () => {
    expect(evaluateDayTourCapacity(5)).toBeNull();
    expect(evaluateDayTourCapacity(6)).not.toBeNull();
  });
});
