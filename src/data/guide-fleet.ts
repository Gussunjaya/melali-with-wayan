import type { GuideAndFleetProfile } from "./types";

export const guideFleet: GuideAndFleetProfile = {
  guideName: "Wayan",
  roleTitle: "Local Ubud Private Driver & Tour Guide",
  baseVillage: "Ubud, Gianyar, Bali",
  yearsExperience: 10,
  languages: ["English (Fluent)", "Indonesian", "Balinese"],
  // Optional portrait: add Wayan's verified photo when supplied; omit until available.
  editorialScene: {
    src: "/images/destinations/jatiluwih.webp",
    alt: "Sunlit green terraced rice paddies in Bali with a local farmer walking along the path",
    width: 1200,
    height: 504,
  },
  story: [
    "I grew up just outside Ubud, and I started driving visitors around Bali so they could see the island calmly and safely, without getting pulled into rushed souvenir shops.",
    "When you message Melali With Wayan, you talk directly with me. I help plan your timing around real Bali traffic, temple ceremony days, and the quiet village roads I drive every week.",
    "Every trip runs in my own Suzuki APV. It stays clean, cool with strong AC, and stocked with cold water, phone chargers, and room to stretch out between stops.",
  ],
  directBenefits: [
    {
      title: "Zero Agency Middlemen",
      description:
        "You message and confirm directly with Wayan, the same person who meets you at your hotel lobby or airport gate.",
    },
    {
      title: "Real Ubud Route Sense",
      description:
        "Leave early for sunrise spots, skip midday bottlenecks, and pull over for local coffee or a warung lunch whenever you feel hungry.",
    },
    {
      title: "Clear Quote & Flexible Payment",
      description:
        "Get a clear all-in car quote on WhatsApp before you say yes. Pay Wayan directly in cash (IDR or foreign currency) or by bank transfer as agreed in chat.",
    },
    {
      title: "Unrushed Private Pace",
      description:
        "Stay longer at a waterfall or skip a busy viewpoint. It is your private car for the day.",
    },
  ],
  vehicle: {
    model: "Suzuki APV",
    // PLACEHOLDER: Replace with a real photo of Wayan's Suzuki APV
    photo: {
      src: "/images/about/apv-placeholder.webp",
      alt: "Clean, air-conditioned Suzuki APV private tour car in Bali",
      width: 960,
      height: 596,
    },
    dayTourOptimalPax: 5,
    dayTourMaxComfortPax: 6,
    airportTransferOptimalPax: 4,
    airportTransferMaxComfortLuggage: 5,
    features: [
      "Dual-zone cold air conditioning (front & rear cabin)",
      "Comfortable seating for 5 to 6 guests on day tours",
      "Roomy rear boot for up to 4 guests + suitcases on airport runs",
      "Complimentary bottled mineral water & tissues",
      "USB phone charging cables on board",
      "Sanitized daily & strictly non-smoking interior",
    ],
    summary:
      "A tall-roof, reliable Suzuki APV built for couples, families, and small groups of 5 to 6 guests on Bali day tours, or up to 4 guests with suitcases for airport transfers.",
  },
};
