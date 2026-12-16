import { describe, expect, it } from "vitest";
import { customDestinations } from "@/data/custom-destinations";
import { getTourBySlug, tourPackages } from "@/data/tour-packages";

describe("tour packages data integrity", () => {
  const validDestIds = new Set(customDestinations.map((d) => d.id));

  it("provides complete gallery, itinerary stops, notes, and valid destination mappings", () => {
    for (const pkg of tourPackages) {
      expect(pkg.regionLabel.trim().length).toBeGreaterThan(0);
      expect(pkg.overview.trim().length).toBeGreaterThan(20);
      expect(pkg.gallery.length).toBeGreaterThanOrEqual(2);
      expect(pkg.itineraryStops.length).toBeGreaterThanOrEqual(3);
      expect(pkg.practicalNotes.length).toBeGreaterThanOrEqual(2);
      expect(pkg.customDestinationIds.length).toBeGreaterThanOrEqual(1);

      for (const id of pkg.customDestinationIds) {
        expect(validDestIds.has(id)).toBe(true);
      }

      for (const item of [
        pkg.image,
        ...pkg.gallery,
        ...pkg.itineraryStops.map((s) => s.image),
      ]) {
        expect(item.src).not.toContain("wayan-placeholder");
        expect(item.src).not.toContain("nusa-dua-beach");
      }
    }
  });

  it("resolves every tour package by slug via getTourBySlug", () => {
    for (const pkg of tourPackages) {
      expect(getTourBySlug(pkg.slug)).toEqual(pkg);
    }
    expect(getTourBySlug("non-existent-slug")).toBeUndefined();
  });
});
