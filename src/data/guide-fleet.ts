import type { GuideAndFleetProfile } from "./types";

export const guideFleet: GuideAndFleetProfile = {
  guideName: "Wayan",
  roleTitle: "Local Ubud Private Driver & Tour Guide",
  baseVillage: "Ubud, Gianyar, Bali",
  yearsExperience: 10,
  languages: ["English (Fluent)", "Indonesian", "Balinese"],
  portrait: {
    src: "/images/dokumentasi/wayan/wayan-portrait.webp",
    alt: "Wayan smiling with thumbs up on stepping stones at Tirta Gangga water garden in Bali",
    width: 640,
    height: 800,
  },
  editorialScene: {
    src: "/images/destinations/jatiluwih.webp",
    alt: "Sunlit green terraced rice paddies in Bali with a local farmer walking along the path",
    width: 1200,
    height: 504,
  },
  homeStory: [
    "I grew up near Ubud and have driven visitors around Bali for over ten years. My trips stay calm and safe, with zero pushy or surprise shopping stops.",
    "You travel in my own Suzuki APV with cold air conditioning, free bottled water, phone chargers, and room to stretch between sights.",
  ],
  aboutStory: [
    "Welcome to Bali. I am Wayan, born and raised in a quiet village outside Ubud. Growing up on these roads taught me when temple gates get crowded, where local warungs cook fresh lunches, and which back roads avoid heavy traffic.",
    "When you message Melali With Wayan, no call center or middleman answers. You chat straight with me on WhatsApp, agree on a clear car quote, and see me waiting at your hotel lobby or the airport gate with a smile.",
    "Want to spend extra time at a waterfall, stop for fresh coconut by the rice fields, or skip a spot when you feel tired? It is your private day, so we go at the pace you choose.",
  ],
  story: [
    "I grew up near Ubud and have driven visitors around Bali for over ten years. My trips stay calm and safe, with zero pushy or surprise shopping stops.",
    "When you message Melali With Wayan, you chat straight with me on WhatsApp and ride in my own Suzuki APV with cold AC, free water, and phone chargers.",
  ],
  directBenefits: [
    {
      title: "Talk straight to your driver",
      description:
        "You message and book straight with Wayan, the same local driver who picks you up at your hotel or airport.",
    },
    {
      title: "Smart local timing",
      description:
        "Start early for quiet rice fields, avoid busy traffic jams, and stop for local coffee or lunch whenever you feel hungry.",
    },
    {
      title: "Clear quote and easy payment",
      description:
        "Get a clear car-and-driver price on WhatsApp before you say yes. No card needed online. Pay cash or bank transfer directly as agreed.",
    },
    {
      title: "Go at your own pace",
      description:
        "Stay longer at places you enjoy or skip spots you do not want to see. The car and day are yours.",
    },
  ],
  vehicle: {
    model: "Suzuki APV",
    // PLACEHOLDER: Replace vehicle.photo with a standalone daytime exterior photo of Wayan's Suzuki APV when ready
    photo: {
      src: "/images/about/apv-placeholder.webp",
      alt: "Clean, air-conditioned Suzuki APV private tour car in Bali",
      width: 960,
      height: 596,
    },
    gallery: [
      {
        label: "With guests beside the car",
        image: {
          src: "/images/dokumentasi/mobil/apv-with-guests.webp",
          alt: "Wayan smiling with guests beside his silver Suzuki APV after a day tour in Bali",
          width: 800,
          height: 600,
        },
      },
      {
        label: "Inside the AC cabin",
        image: {
          src: "/images/dokumentasi/mobil/apv-cabin-ride.webp",
          alt: "Wayan driving happy guests inside the air-conditioned cabin during a Bali trip",
          width: 800,
          height: 500,
        },
      },
    ],
    dayTourOptimalPax: 5,
    dayTourMaxComfortPax: 6,
    airportTransferOptimalPax: 4,
    airportTransferMaxComfortLuggage: 5,
    features: [
      "Cold front and rear cabin air conditioning",
      "Comfortable seats for up to 5 or 6 guests on day tours",
      "Roomy back trunk for up to 4 guests with suitcases on airport runs",
      "Free cold bottled water and tissues in the car",
      "USB phone charging cables ready on board",
      "Cleaned every day and strictly non-smoking",
    ],
    summary:
      "A tall-roof Suzuki APV with plenty of legroom for couples, families, and small groups of up to 5 or 6 guests on day tours, or up to 4 guests with bags for airport rides.",
  },
};
