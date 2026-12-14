import type { GuideAndFleetProfile } from "./types";

export const guideFleet: GuideAndFleetProfile = {
  guideName: "Wayan",
  roleTitle: "Local Ubud Private Driver & Tour Guide",
  baseVillage: "Ubud, Gianyar, Bali",
  yearsExperience: 10,
  languages: ["English (Fluent)", "Indonesian", "Balinese"],
  // PLACEHOLDER: Replace with a real smiling portrait of Wayan
  portrait: {
    src: "/images/about/wayan-placeholder.jpg",
    alt: "Wayan, your local private driver and tour guide in Ubud, Bali",
    width: 960,
    height: 638,
  },
  story: [
    "Born and raised near Ubud, I started driving visitors around Bali so travelers could see our island calmly, safely, and at their own pace—without feeling rushed through souvenir stops.",
    "When you message Melali With Wayan, you talk directly to me. I help shape your route around real Bali traffic, temple ceremony times, and the quiet back-roads only locals use.",
    "Every trip runs in my personal Suzuki APV—always clean, cool, and ready with cold water, phone chargers, and room to stretch out between stops.",
  ],
  directBenefits: [
    {
      title: "Zero Agency Middlemen",
      description:
        "You message and confirm directly with Wayan—the same person who picks you up at your lobby or airport gate.",
    },
    {
      title: "Real Ubud Route Sense",
      description:
        "Leave early for sunrise spots, avoid midday bottlenecks, and stop for local coffee or warung lunch whenever you like.",
    },
    {
      title: "Clear Quote & Flexible Payment",
      description:
        "Receive a transparent all-in vehicle quote on WhatsApp before confirming. Pay Wayan directly in cash (IDR or foreign currency) or bank transfer as agreed in chat.",
    },
    {
      title: "Unrushed Private Pace",
      description:
        "Stay longer at a waterfall or skip a crowded viewpoint. It is your private car for the day.",
    },
  ],
  vehicle: {
    model: "Suzuki APV",
    // PLACEHOLDER: Replace with a real photo of Wayan's Suzuki APV
    photo: {
      src: "/images/about/apv-placeholder.jpg",
      alt: "Clean, air-conditioned Suzuki APV private tour car in Bali",
      width: 1280,
      height: 794,
    },
    dayTourOptimalPax: 5,
    dayTourMaxComfortPax: 6,
    airportTransferOptimalPax: 4,
    airportTransferMaxComfortLuggage: 5,
    features: [
      "Dual-zone cold air conditioning (front & rear cabin)",
      "Comfortable seating for up to 5–6 guests on day tours",
      "Roomy rear boot for up to 4 guests + suitcases on airport runs",
      "Complimentary bottled mineral water & tissues",
      "USB phone charging cables on board",
      "Sanitized daily & strictly non-smoking interior",
    ],
    summary:
      "A tall-roof, reliable Suzuki APV ideal for couples, families, and small groups of up to 5–6 guests on Bali day tours (or up to 4 guests with luggage for airport transfers).",
  },
};
