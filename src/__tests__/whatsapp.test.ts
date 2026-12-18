import { describe, expect, it } from "vitest";
import { siteConfig } from "@/data/site-config";
import {
  buildAirportTransferMessage,
  buildCustomTourMessage,
  buildFixedTourMessage,
  buildGeneralContactMessage,
  buildTourDossierMessage,
  buildWhatsAppUrl,
  formatDisplayDate,
  sanitizeWhatsAppNumber,
} from "@/lib/whatsapp";

describe("whatsapp message builders", () => {
  it("formats YYYY-MM-DD cleanly without UTC day shifting", () => {
    expect(formatDisplayDate("2026-12-20")).toBe("Sun, 20 Dec 2026");
    expect(formatDisplayDate("2026-01-01")).toBe("Thu, 1 Jan 2026");
  });

  it("builds fixed tour message with guest name only and no contact info", () => {
    const msg = buildFixedTourMessage({
      guestName: "Sarah Miller",
      packageTitle: "Ubud Rice Terraces & Sacred Springs",
      date: "2026-12-20",
      pax: 2,
      pickupLocation: "Four Seasons Sayan, Ubud",
      notes: "",
    });
    expect(msg).toContain("Hi Wayan! 👋 My name is Sarah Miller.");
    expect(msg).toContain("Tour Package: Ubud Rice Terraces & Sacred Springs");
    expect(msg).toContain("Date: Sun, 20 Dec 2026");
    expect(msg).toContain("Guests: 2");
    expect(msg).toContain("Pickup: Four Seasons Sayan, Ubud");
    expect(msg).not.toContain("Notes:");
    expect(
      msg.endsWith(
        "Could you please let me know the availability and quote for this tour?"
      )
    ).toBe(true);
  });

  it("builds custom tour message for single-day and multi-day trips", () => {
    const single = buildCustomTourMessage({
      guestName: "Daniel",
      tripType: "single",
      days: 1,
      startDate: "2026-12-21",
      duration: "full",
      pax: 4,
      pickupLocation: "Seminyak",
      destinations: ["Tegallalang Rice Terrace", "Pura Tirta Empul (Holy Springs)"],
      notes: "Early start at 7:30 AM",
    });
    expect(single).toContain("Trip Length: 1 Day");
    expect(single).toContain("Duration: Full-Day ~10h");
    expect(single).toContain("• Tegallalang Rice Terrace");
    expect(single).toContain("Notes: Early start at 7:30 AM");
    expect(
      single.endsWith(
        "Could you please share your quote and route advice for this itinerary?"
      )
    ).toBe(true);

    const multi = buildCustomTourMessage({
      guestName: "Daniel",
      tripType: "multi",
      days: 3,
      startDate: "2026-12-21",
      duration: "flexible",
      pax: 2,
      pickupLocation: "Ubud",
      destinations: ["Pura Lempuyang (Gates of Heaven)"],
      notes: "",
    });
    expect(multi).toContain("Trip Length: 3 Consecutive Days");
    expect(multi).toContain("Duration: Flexible / Ask Wayan");
  });

  it("builds airport and point-to-point transfer messages cleanly", () => {
    const withFlight = buildAirportTransferMessage({
      guestName: "Anja",
      direction: "pickup",
      date: "2026-12-22",
      time: "14:30",
      flightNumber: "GA 404",
      hotelArea: "Ubud",
      pax: 3,
      luggage: 4,
      notes: "",
    });
    expect(withFlight).toContain(
      "Service: Airport Pickup (DPS -> Bali Location)"
    );
    expect(withFlight).toContain("Flight: GA 404");
    expect(withFlight).toContain("Drop-off Location: Ubud");
    expect(withFlight).toContain("Guests: 3");
    expect(withFlight).toContain("Luggage: 4");
    expect(
      withFlight.endsWith(
        "Could you please share your quote for this airport transfer?"
      )
    ).toBe(true);

    const withoutFlight = buildAirportTransferMessage({
      direction: "dropoff",
      date: "2026-12-25",
      time: "09:00",
      flightNumber: "",
      hotelArea: "Canggu",
      pax: 2,
      luggage: 2,
      notes: "",
    });
    expect(withoutFlight).toContain(
      "Service: Airport Drop-off (Bali Location -> DPS)"
    );
    expect(withoutFlight).toContain("Pickup Location: Canggu");
    expect(withoutFlight).not.toContain("Flight:");

    const pointToPoint = buildAirportTransferMessage({
      guestName: "Marco",
      direction: "point-to-point",
      date: "2026-12-26",
      time: "11:00",
      flightNumber: "GA 404",
      hotelArea: "Ubud Center",
      dropoffLocation: "Sanur Fast Boat Harbor",
      pax: 2,
      luggage: 3,
      notes: "",
    });
    expect(pointToPoint).toContain(
      "Service: Point-to-Point Transfer (Bali Location -> Location)"
    );
    expect(pointToPoint).toContain("Pickup From: Ubud Center");
    expect(pointToPoint).toContain("Drop-off To: Sanur Fast Boat Harbor");
    expect(pointToPoint).not.toContain("Flight:");
    expect(
      pointToPoint.endsWith(
        "Could you please share your quote for this private transfer?"
      )
    ).toBe(true);
  });

  it("builds general contact message cleanly", () => {
    const msg = buildGeneralContactMessage({
      guestName: "Claire",
      preferredDate: "2026-12-28",
      message: "Do you have child booster seats available?",
    });
    expect(msg).toContain("Hi Wayan! 👋 My name is Claire.");
    expect(msg).toContain("Preferred Date: Mon, 28 Dec 2026");
    expect(msg).toContain("Do you have child booster seats available?");
    expect(msg.endsWith("Thank you, I look forward to hearing from you!")).toBe(
      true
    );
  });

  it("sanitizes formatted WhatsApp numbers to E.164 digits and builds active wa.me URLs", () => {
    expect(siteConfig.whatsappNumber).toBe("6283142749328");
    expect(sanitizeWhatsAppNumber("+62 831-4274-9328")).toBe("6283142749328");
    expect(sanitizeWhatsAppNumber("  (62) 831 4274 9328 ")).toBe("6283142749328");
  });

  it("round-trips special characters, emoji, newlines, and active number across all 4 inquiry types", () => {
    const fixedMsg = buildFixedTourMessage({
      guestName: "Sarah & Tom",
      packageTitle: "Ubud Rice Terraces & Sacred Springs",
      date: "2026-12-20",
      pax: 2,
      pickupLocation: "Villa #2, Ubud",
    });
    const customSingleMsg = buildCustomTourMessage({
      guestName: "Daniel",
      tripType: "single",
      days: 1,
      startDate: "2026-12-21",
      duration: "full",
      pax: 3,
      pickupLocation: "Seminyak",
      destinations: ["Tegallalang Rice Terrace", "Pura Tirta Empul (Holy Springs)"],
    });
    const customMultiMsg = buildCustomTourMessage({
      guestName: "Daniel",
      tripType: "multi",
      days: 3,
      startDate: "2026-12-21",
      duration: "flexible",
      pax: 2,
      pickupLocation: "Ubud",
      destinations: ["Pura Lempuyang (Gates of Heaven)"],
    });
    const airportMsg = buildAirportTransferMessage({
      guestName: "Anja",
      direction: "pickup",
      date: "2026-12-22",
      time: "14:30",
      flightNumber: "GA 404",
      hotelArea: "Ubud",
      pax: 2,
      luggage: 2,
    });
    const contactMsg = buildGeneralContactMessage({
      guestName: "Claire",
      preferredDate: "2026-12-28",
      message: "Can we leave at 7:00 AM? Thanks!",
    });

    const dossierMsg = buildTourDossierMessage({
      packageTitle: "East Bali and Lempuyang Temple Tour",
      regionLabel: "East Bali & Karangasem",
      durationLabel: "Full day",
    });
    expect(dossierMsg).toContain(
      "I would like to ask Wayan for a quote on: East Bali and Lempuyang Temple Tour"
    );
    expect(dossierMsg).toContain("Region: East Bali & Karangasem");
    expect(dossierMsg).not.toMatch(/[\u2014\u2013]/);

    const multiGrouped = buildCustomTourMessage({
      guestName: "Daniel",
      tripType: "multi",
      days: 2,
      startDate: "2026-12-21",
      duration: "full",
      pax: 2,
      pickupLocation: "Ubud",
      destinations: ["Tegallalang Rice Terrace", "Pura Lempuyang (Gates of Heaven)"],
      dayGroups: [
        { day: 1, destinations: ["Tegallalang Rice Terrace"] },
        { day: 2, destinations: ["Pura Lempuyang (Gates of Heaven)"] },
      ],
      notes: "",
    });
    expect(multiGrouped).toContain("Itinerary Plan:");
    expect(multiGrouped).toContain("Day 1:\n• Tegallalang Rice Terrace");
    expect(multiGrouped).toContain("Day 2:\n• Pura Lempuyang (Gates of Heaven)");
    expect(multiGrouped).not.toMatch(/[\u2014\u2013]/);

    for (const rawMsg of [
      fixedMsg,
      dossierMsg,
      customSingleMsg,
      customMultiMsg,
      multiGrouped,
      airportMsg,
      contactMsg,
    ]) {
      const url = buildWhatsAppUrl(siteConfig.whatsappNumber, rawMsg);
      expect(url.startsWith("https://wa.me/6283142749328?text=")).toBe(true);
      const parsed = new URL(url);
      expect(parsed.searchParams.get("text")).toBe(rawMsg);
      expect(decodeURIComponent(url.split("?text=")[1])).toBe(rawMsg);
    }
  });
});
