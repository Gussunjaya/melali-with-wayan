import { describe, expect, it } from "vitest";
import {
  airportTransferSchema,
  contactDetailsSchema,
  customTourSchema,
  fixedTourSchema,
  generalContactSchema,
  getFieldErrors,
  isPastDate,
  sanitizeText,
} from "@/lib/validation";

describe("validation helpers", () => {
  it("sanitizes control characters and trims text", () => {
    const raw = "  Hello\u0000\u0007\n\n\n\nBali  ";
    expect(sanitizeText(raw, 50)).toBe("Hello\n\nBali");
    expect(sanitizeText("abcdef", 4)).toBe("abcd");
  });

  it("checks past dates against local calendar day", () => {
    const today = new Date(2026, 11, 14, 23, 0, 0); // Dec 14, 2026
    expect(isPastDate("2026-12-13", today)).toBe(true);
    expect(isPastDate("2026-12-14", today)).toBe(false);
    expect(isPastDate("2026-12-20", today)).toBe(false);
  });

  it("rejects past date and empty pickup on fixedTourSchema", () => {
    const result = fixedTourSchema.safeParse({
      packageId: "ubud-heart-heritage",
      packageTitle: "Ubud Rice Terraces & Sacred Springs",
      date: "2020-01-01",
      pax: 0,
      pickupLocation: " ",
      notes: "",
    });
    expect(result.success).toBe(false);
    const errors = getFieldErrors(result);
    expect(errors.date).toBe("Please choose today or a future date");
    expect(errors.pax).toBeDefined();
    expect(errors.pickupLocation).toBeDefined();
  });

  it("rejects custom tour with 0 destinations or multi-day with days < 2", () => {
    const result = customTourSchema.safeParse({
      tripType: "multi",
      days: 1,
      startDate: "2099-05-01",
      duration: "full",
      pax: 2,
      pickupLocation: "Ubud Center",
      destinations: [],
      notes: "",
    });
    expect(result.success).toBe(false);
    const errors = getFieldErrors(result);
    expect(errors.days).toBeDefined();
    expect(errors.destinations).toBeDefined();
  });

  it("validates airport transfer with optional flight number and point-to-point routes", () => {
    const ok = airportTransferSchema.safeParse({
      direction: "pickup",
      date: "2099-06-15",
      time: "14:30",
      flightNumber: "ga 404",
      hotelArea: "Alila Ubud",
      pax: 2,
      luggage: 2,
      notes: "",
    });
    expect(ok.success).toBe(true);
    if (ok.success) {
      expect(ok.data.flightNumber).toBe("GA 404");
    }

    const p2pOk = airportTransferSchema.safeParse({
      direction: "point-to-point",
      date: "2099-06-18",
      time: "10:00",
      hotelArea: "Ubud Villa",
      dropoffLocation: "Sanur Fast Boat Harbor",
      pax: 2,
      luggage: 2,
      notes: "",
    });
    expect(p2pOk.success).toBe(true);

    const p2pMissingDropoff = airportTransferSchema.safeParse({
      direction: "point-to-point",
      date: "2099-06-18",
      time: "10:00",
      hotelArea: "Ubud Villa",
      dropoffLocation: "",
      pax: 2,
      luggage: 2,
      notes: "",
    });
    expect(p2pMissingDropoff.success).toBe(false);
    expect(getFieldErrors(p2pMissingDropoff).dropoffLocation).toBeDefined();

    const p2pSamePlace = airportTransferSchema.safeParse({
      direction: "point-to-point",
      date: "2099-06-18",
      time: "10:00",
      hotelArea: "Ubud Villa",
      dropoffLocation: "Ubud Villa",
      pax: 2,
      luggage: 2,
      notes: "",
    });
    expect(p2pSamePlace.success).toBe(false);
    expect(getFieldErrors(p2pSamePlace).dropoffLocation).toContain(
      "different"
    );
  });

  it("enforces name + at least one of phone or email in contactDetailsSchema", () => {
    const nameOnly = contactDetailsSchema.safeParse({
      name: "Sarah",
      phone: "",
      email: "",
    });
    expect(nameOnly.success).toBe(false);
    expect(getFieldErrors(nameOnly).phone).toBe(
      "Please add your WhatsApp number or email"
    );

    expect(
      contactDetailsSchema.safeParse({
        name: "Sarah",
        phone: "",
        email: "sarah@example.com",
      }).success
    ).toBe(true);

    expect(
      contactDetailsSchema.safeParse({
        name: "Sarah",
        phone: "+61 412 345 678",
        email: "",
      }).success
    ).toBe(true);
  });

  it("validates generalContactSchema", () => {
    expect(
      generalContactSchema.safeParse({
        preferredDate: "",
        message: "Hi",
      }).success
    ).toBe(false);

    expect(
      generalContactSchema.safeParse({
        preferredDate: "2099-07-10",
        message: "We arrive in Ubud next Tuesday and need 2 day tours.",
      }).success
    ).toBe(true);
  });
});
