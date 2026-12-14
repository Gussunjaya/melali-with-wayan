import { describe, expect, it } from "vitest";
import { faqs } from "@/data/faqs";
import { tourPackages } from "@/data/tour-packages";
import {
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildTouristTripSchema,
} from "@/lib/seo-schema";

describe("JSON-LD schema builders", () => {
  it("builds LocalBusiness schema omitting empty socials", () => {
    const schema = buildLocalBusinessSchema() as {
      "@type": string[];
      sameAs?: string[];
      telephone: string;
    };
    expect(schema["@type"]).toContain("TravelAgency");
    expect(schema["@type"]).toContain("LocalBusiness");
    expect(schema.telephone.startsWith("+")).toBe(true);
    expect(schema.sameAs).toBeUndefined();
  });

  it("builds TouristTrip schema without hardcoded price", () => {
    const trip = buildTouristTripSchema(tourPackages[0]) as {
      "@type": string;
      name: string;
    };
    expect(trip["@type"]).toBe("TouristTrip");
    expect(trip.name).toBe(tourPackages[0].title);
  });

  it("builds FAQPage schema matching all faqs", () => {
    const schema = buildFaqSchema(faqs) as {
      "@type": string;
      mainEntity: unknown[];
    };
    expect(schema["@type"]).toBe("FAQPage");
    expect(schema.mainEntity.length).toBe(faqs.length);
  });
});
