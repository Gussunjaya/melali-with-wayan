import type { DurationPreference, TransferDirection } from "@/data/types";

export const DURATION_LABELS: Record<DurationPreference, string> = {
  half: "Half-Day ~5h",
  full: "Full-Day ~10h",
  flexible: "Flexible / Ask Wayan",
};

export const DIRECTION_LABELS: Record<TransferDirection, string> = {
  pickup: "Airport Pickup (DPS -> Bali Location)",
  dropoff: "Airport Drop-off (Bali Location -> DPS)",
  "point-to-point": "Point-to-Point Transfer (Bali Location -> Location)",
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function formatDisplayDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return iso;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return iso;
  }
  const weekday = WEEKDAYS[dt.getUTCDay()];
  const monthLabel = MONTHS[month - 1];
  return `${weekday}, ${day} ${monthLabel} ${year}`;
}

function greetingLine(guestName?: string): string {
  const clean = guestName?.trim();
  return clean ? `Hi Wayan! 👋 My name is ${clean}.` : "Hi Wayan! 👋";
}

export interface FixedTourMessageInput {
  guestName?: string;
  packageTitle: string;
  date: string;
  pax: number;
  pickupLocation: string;
  notes?: string;
}

export function buildFixedTourMessage(input: FixedTourMessageInput): string {
  const lines = [
    greetingLine(input.guestName),
    "",
    `Tour Package: ${input.packageTitle}`,
    `Date: ${input.date ? formatDisplayDate(input.date) : "To be decided"}`,
    `Guests: ${input.pax}`,
    `Pickup: ${input.pickupLocation.trim() || "To be confirmed"}`,
  ];
  const cleanNotes = input.notes?.trim();
  if (cleanNotes) {
    lines.push(`Notes: ${cleanNotes}`);
  }
  lines.push(
    "",
    "Could you please let me know the availability and quote for this tour?"
  );
  return lines.join("\n");
}

export interface TourDossierMessageInput {
  packageTitle: string;
  regionLabel: string;
  durationLabel: string;
}

export function buildTourDossierMessage(
  input: TourDossierMessageInput
): string {
  return [
    greetingLine(),
    "",
    `I would like to ask Wayan for a quote on: ${input.packageTitle}`,
    `Region: ${input.regionLabel}`,
    `Duration: ${input.durationLabel}`,
    "",
    "Could you share availability and your private quote for this tour?",
  ].join("\n");
}

export interface CustomTourDayInput {
  day: number;
  destinations: string[];
  approxKm?: number;
}

export interface CustomTourMessageInput {
  guestName?: string;
  tripType: "single" | "multi";
  days: number;
  startDate: string;
  duration: DurationPreference;
  pax: number;
  pickupLocation: string;
  destinations: string[];
  dayGroups?: CustomTourDayInput[];
  approxRouteKm?: number;
  notes?: string;
}

export function buildCustomTourMessage(input: CustomTourMessageInput): string {
  const tripLength =
    input.tripType === "multi"
      ? `${Math.max(2, input.days)} Consecutive Days`
      : "1 Day";
  const lines = [
    greetingLine(input.guestName),
    "",
    "I would like to plan a Custom Bali Tour:",
    `Trip Length: ${tripLength}`,
    `Start Date: ${input.startDate ? formatDisplayDate(input.startDate) : "To be decided"}`,
    `Duration: ${DURATION_LABELS[input.duration]}`,
    `Guests: ${input.pax}`,
    `Pickup: ${input.pickupLocation.trim() || "To be confirmed"}`,
    "",
  ];

  const hasGroupedStops =
    input.tripType === "multi" &&
    Array.isArray(input.dayGroups) &&
    input.dayGroups.some((g) => g.destinations.length > 0);

  if (hasGroupedStops && input.dayGroups) {
    lines.push("Itinerary Plan:");
    for (const group of input.dayGroups) {
      const kmNote =
        typeof group.approxKm === "number" && group.approxKm > 0
          ? ` (~${group.approxKm} km approx.)`
          : "";
      lines.push(`Day ${group.day}${kmNote}:`);
      if (group.destinations.length > 0) {
        for (const dest of group.destinations) {
          lines.push(`• ${dest}`);
        }
      } else {
        lines.push("• Open to Wayan's route suggestions");
      }
    }
  } else {
    const totalNote =
      typeof input.approxRouteKm === "number" && input.approxRouteKm > 0
        ? ` (~${input.approxRouteKm} km approx.)`
        : "";
    lines.push(`Wishlist Destinations${totalNote}:`);
    if (input.destinations.length > 0) {
      for (const d of input.destinations) {
        lines.push(`• ${d}`);
      }
    } else {
      lines.push("• Open to Wayan's recommendations");
    }
  }

  const cleanNotes = input.notes?.trim();
  if (cleanNotes) {
    lines.push(`Notes: ${cleanNotes}`);
  }
  lines.push(
    "",
    "Could you please share your quote and route advice for this itinerary?"
  );
  return lines.join("\n");
}

export interface AirportTransferMessageInput {
  guestName?: string;
  direction: TransferDirection;
  date: string;
  time: string;
  flightNumber?: string;
  hotelArea: string;
  dropoffLocation?: string;
  pax: number;
  luggage: number;
  notes?: string;
}

export function buildAirportTransferMessage(
  input: AirportTransferMessageInput
): string {
  const lines = [
    greetingLine(input.guestName),
    "",
    `Service: ${DIRECTION_LABELS[input.direction]}`,
    `Date: ${input.date ? formatDisplayDate(input.date) : "To be decided"}`,
    `Time: ${input.time || "To be confirmed"}`,
  ];
  const cleanFlight =
    input.direction !== "point-to-point" ? input.flightNumber?.trim() : "";
  if (cleanFlight) {
    lines.push(`Flight: ${cleanFlight}`);
  }
  if (input.direction === "point-to-point") {
    lines.push(
      `Pickup From: ${input.hotelArea.trim() || "To be confirmed"}`,
      `Drop-off To: ${input.dropoffLocation?.trim() || "To be confirmed"}`
    );
  } else if (input.direction === "pickup") {
    lines.push(
      `Drop-off Location: ${input.hotelArea.trim() || "To be confirmed"}`
    );
  } else {
    lines.push(
      `Pickup Location: ${input.hotelArea.trim() || "To be confirmed"}`
    );
  }
  lines.push(`Guests: ${input.pax}`, `Luggage: ${input.luggage}`);
  const cleanNotes = input.notes?.trim();
  if (cleanNotes) {
    lines.push(`Notes: ${cleanNotes}`);
  }
  lines.push(
    "",
    input.direction === "point-to-point"
      ? "Could you please share your quote for this private transfer?"
      : "Could you please share your quote for this airport transfer?"
  );
  return lines.join("\n");
}

export interface GeneralContactMessageInput {
  guestName?: string;
  preferredDate?: string;
  message: string;
}

export function buildGeneralContactMessage(
  input: GeneralContactMessageInput
): string {
  const lines = [greetingLine(input.guestName), ""];
  const cleanDate = input.preferredDate?.trim();
  if (cleanDate) {
    lines.push(`Preferred Date: ${formatDisplayDate(cleanDate)}`);
  }
  lines.push(
    input.message.trim() || "I have a question about Bali private tours.",
    "",
    "Thank you, I look forward to hearing from you!"
  );
  return lines.join("\n");
}

export function sanitizeWhatsAppNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanNumber = sanitizeWhatsAppNumber(phone);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
