import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { customDestinations } from "@/data/custom-destinations";
import {
  getTourBySlug,
  OLD_TOUR_SLUG_REDIRECTS,
  tourPackages,
} from "@/data/tour-packages";
import type { Region } from "@/data/types";

const VALID_REGIONS = new Set<Region>([
  "ubud",
  "highlands",
  "east",
  "north",
  "west",
  "south",
]);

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

function walkFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (/\.(ts|tsx|css|md)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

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

  it("provides valid stops, inclusions, exclusions, pickup options, existing WebP images, and zero price strings", () => {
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
        const diskPath = path.join(
          process.cwd(),
          "public",
          imgPath.replace(/^\/+/, "")
        );
        expect(fs.existsSync(diskPath)).toBe(true);
      }

      const serialized = JSON.stringify(pkg);
      expect(serialized).not.toMatch(PRICE_PATTERN);
      expect(serialized).not.toMatch(/[\u2014\u2013]/);
    }
  });

  it("includes all 59 custom destinations with valid regions, existing WebP thumbnails, and zero price strings", () => {
    expect(customDestinations.length).toBe(59);
    const ids = new Set<string>();
    for (const dest of customDestinations) {
      expect("price" in dest).toBe(false);
      expect(ids.has(dest.id)).toBe(false);
      ids.add(dest.id);
      expect(VALID_REGIONS.has(dest.region)).toBe(true);
      expect(dest.hours).toBeGreaterThan(0);
      expect(dest.image.startsWith("/images/destinations/")).toBe(true);
      expect(dest.image.endsWith(".webp")).toBe(true);
      const diskPath = path.join(
        process.cwd(),
        "public",
        dest.image.replace(/^\/+/, "")
      );
      expect(fs.existsSync(diskPath), `Missing image ${dest.image}`).toBe(true);
      const serialized = JSON.stringify(dest);
      expect(serialized).not.toMatch(PRICE_PATTERN);
      expect(serialized).not.toMatch(/[\u2014\u2013]/);
    }
  });

  it("contains zero em-dashes or en-dashes across src/", () => {
    const files = walkFiles(path.join(process.cwd(), "src"));
    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      expect(content, `Unexpected dash in ${file}`).not.toMatch(
        /[\u2014\u2013]/
      );
    }
  });
});
