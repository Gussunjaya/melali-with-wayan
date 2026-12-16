import { describe, expect, it } from "vitest";
import { customDestinations } from "@/data/custom-destinations";
import {
  getTourBySlug,
  OLD_TOUR_SLUG_REDIRECTS,
  tourPackages,
} from "@/data/tour-packages";

const REQUIRED_SLUGS = [
  "best-of-ubud-jungle-swing",
  "ubud-top-attractions",
  "ubud-barong-dance",
  "ubud-kintamani",
  "south-bali-tour",
  "east-bali-tour",
  "north-bali-tour",
  "sunset-tour",
  "sunrise-jeep-tour",
  "mount-batur-sunrise-trek",
  "mount-agung-sunrise-trek",
  "ubud-atv-rafting",
  "lovina-dolphin-sunrise",
] as const;

const PRICE_PATTERN =
  /(\bRp\.?\s*\d|\$\s*\d|\bUSD\s*\d|\bIDR\s*\d|\bfrom\s+Rp\b|\bper\s+(car|person|pax)\b)/i;

describe("tour packages data integrity", () => {
  const validDestIds = new Set(customDestinations.map((d) => d.id));

  it("includes all 13 expected tour slugs and preserves legacy slug redirects", () => {
    expect(tourPackages.length).toBe(13);
    const slugs = new Set(tourPackages.map((pkg) => pkg.slug));
    for (const slug of REQUIRED_SLUGS) {
      expect(slugs.has(slug)).toBe(true);
    }

    for (const [oldSlug, newSlug] of Object.entries(OLD_TOUR_SLUG_REDIRECTS)) {
      expect(getTourBySlug(oldSlug)?.slug).toBe(newSlug);
    }
    expect(getTourBySlug("non-existent-slug")).toBeUndefined();
  });

  it("provides valid stops, inclusions, exclusions, pickup options, images, and zero price strings", () => {
    for (const pkg of tourPackages) {
      expect("price" in pkg).toBe(false);
      expect(pkg.summary.trim().length).toBeGreaterThan(20);
      expect(pkg.stops.length).toBeGreaterThanOrEqual(3);
      expect(pkg.included.length).toBeGreaterThanOrEqual(3);
      expect(pkg.excluded.length).toBeGreaterThanOrEqual(1);
      expect(pkg.pickup.length).toBeGreaterThanOrEqual(1);
      expect(pkg.images.length).toBeGreaterThanOrEqual(3);
      expect(pkg.customDestinationIds.length).toBeGreaterThanOrEqual(1);

      for (const id of pkg.customDestinationIds) {
        expect(validDestIds.has(id)).toBe(true);
      }

      for (const imgPath of pkg.images) {
        expect(imgPath.startsWith("/images/destinations/")).toBe(true);
        expect(imgPath.endsWith(".webp")).toBe(true);
        expect(imgPath).not.toContain("wayan-placeholder");
        expect(imgPath).not.toContain("nusa-dua-beach");
      }

      const serialized = JSON.stringify(pkg);
      expect(serialized).not.toMatch(PRICE_PATTERN);
      expect(serialized).not.toMatch(/[\u2014\u2013]/);
    }
  });
});
