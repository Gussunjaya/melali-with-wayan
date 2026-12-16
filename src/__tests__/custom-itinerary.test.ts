import { describe, expect, it } from "vitest";
import {
  autoGroupStopsByRegion,
  groupStopsByDay,
  normalizeDayAssignments,
  reorderList,
} from "@/lib/custom-itinerary";

describe("custom itinerary helpers", () => {
  it("reorders stops immutably and handles invalid indices safely", () => {
    const items = ["a", "b", "c"];
    expect(reorderList(items, 0, 2)).toEqual(["b", "c", "a"]);
    expect(reorderList(items, 2, 0)).toEqual(["c", "a", "b"]);
    expect(reorderList(items, -1, 1)).toEqual(["a", "b", "c"]);
    expect(items).toEqual(["a", "b", "c"]);
  });

  it("normalizes day assignments to selected IDs within 1..maxDays", () => {
    const res = normalizeDayAssignments(
      ["stop-1", "stop-2", "stop-3"],
      { "stop-1": 1, "stop-2": 5, "removed-stop": 2 },
      3
    );
    expect(res).toEqual({
      "stop-1": 1,
      "stop-2": 3,
      "stop-3": 1,
    });
  });

  it("groups ordered stops into Day 1..Day N preserving internal order", () => {
    const stops = [
      { id: "s1", name: "Tegallalang" },
      { id: "s2", name: "Lempuyang" },
      { id: "s3", name: "Tirta Empul" },
    ];
    const grouped = groupStopsByDay(
      stops,
      { s1: 1, s2: 2, s3: 1 },
      2
    );
    expect(grouped).toEqual([
      {
        day: 1,
        stops: [
          { id: "s1", name: "Tegallalang" },
          { id: "s3", name: "Tirta Empul" },
        ],
      },
      {
        day: 2,
        stops: [{ id: "s2", name: "Lempuyang" }],
      },
    ]);
  });

  it("auto-groups multi-region stops cleanly across available days", () => {
    const stops = [
      { id: "s1", zone: "ubud-central" as const },
      { id: "s2", zone: "ubud-central" as const },
      { id: "s3", zone: "east-karangasem" as const },
      { id: "s4", zone: "south-uluwatu" as const },
    ];
    const assignments = autoGroupStopsByRegion(stops, 3);
    expect(assignments).toEqual({
      s1: 1,
      s2: 1,
      s3: 2,
      s4: 3,
    });
  });
});
