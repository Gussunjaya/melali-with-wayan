import { customDestinations } from "./custom-destinations";

export interface StopInfo {
  description: string;
  image?: string;
}

const CUSTOM_BY_ID = new Map(customDestinations.map((d) => [d.id, d]));

const STOP_MATCHERS: { test: RegExp; destId?: string; info?: StopInfo }[] = [
  { test: /tegallalang/i, destId: "dest-tegallalang" },
  { test: /jungle swing/i, destId: "dest-jungle-swing" },
  { test: /gunung kawi sebatu/i, destId: "dest-gunung-kawi-sebatu" },
  { test: /ulu petanu/i, destId: "dest-ulu-petanu" },
  { test: /tirta empul/i, destId: "dest-tirta-empul" },
  { test: /monkey forest/i, destId: "dest-monkey-forest" },
  { test: /tegenungan/i, destId: "dest-tegenungan" },
  { test: /kanto lampo/i, destId: "dest-kanto-lampo" },
  { test: /barong/i, destId: "dest-barong-dance" },
  { test: /celuk/i, destId: "dest-celuk-silver" },
  { test: /batik/i, destId: "dest-batik-workshop" },
  { test: /wood carving/i, destId: "dest-mas-woodcarving" },
  { test: /batuan/i, destId: "dest-batuan-temple" },
  { test: /kintamani/i, destId: "dest-kintamani" },
  { test: /penglipuran/i, destId: "dest-penglipuran" },
  { test: /tanjung benoa/i, destId: "dest-tanjung-benoa" },
  { test: /melasti beach/i, destId: "dest-melasti-beach" },
  { test: /garuda wisnu kencana|\bgwk\b/i, destId: "dest-gwk" },
  { test: /uluwatu temple/i, destId: "dest-uluwatu-temple" },
  { test: /kecak/i, destId: "dest-kecak-dance" },
  { test: /jimbaran/i, destId: "dest-jimbaran-bay" },
  { test: /lempuyang/i, destId: "dest-lempuyang" },
  { test: /tirta gangga/i, destId: "dest-tirta-gangga" },
  { test: /taman ujung/i, destId: "dest-taman-ujung" },
  { test: /virgin beach/i, destId: "dest-virgin-beach" },
  { test: /leke leke/i, destId: "dest-leke-leke" },
  { test: /ulun danu/i, destId: "dest-ulun-danu" },
  { test: /jatiluwih/i, destId: "dest-jatiluwih" },
  { test: /taman ayun/i, destId: "dest-taman-ayun" },
  { test: /yeh hoo/i, destId: "dest-yeh-hoo" },
  { test: /tanah lot/i, destId: "dest-tanah-lot" },
  { test: /coffee plantation/i, destId: "dest-coffee-plantation" },
  { test: /black sand and black lava/i, destId: "dest-batur-jeep" },
  { test: /batur summit/i, destId: "dest-batur-trek" },
  { test: /walk around the crater/i, destId: "dest-batur-trek" },
  { test: /1\.5-hour atv/i, destId: "dest-atv-ride" },
  { test: /river rafting/i, destId: "dest-ayung-rafting" },
  { test: /wild dolphins|snorkeling spot/i, destId: "dest-lovina" },
  {
    test: /lunch at a local restaurant/i,
    info: {
      description:
        "Sit down for Indonesian or Balinese dishes at a clean local cafe or warung with rice field or hill views along the route.",
    },
  },
  {
    test: /hotel pick-up|drop-off|drive to the starting|lovina beach/i,
    info: {
      description:
        "Direct door-to-door pickup or drop-off at your Bali hotel lobby in an air-conditioned vehicle.",
    },
  },
  {
    test: /jeep starting point/i,
    info: {
      description:
        "Transfer comfortably from Wayan's car into a 4WD sunrise jeep driven by a local Mount Batur jeep guide.",
    },
  },
  {
    test: /simple breakfast|breakfast box/i,
    info: {
      description:
        "Hot tea or coffee with a light volcanic sunrise breakfast box before heading down.",
    },
  },
  {
    test: /safety briefing/i,
    info: {
      description:
        "Meet your local mountain guide for headlamps, walking poles if needed, and a quick trail safety check.",
    },
  },
  {
    test: /summit/i,
    info: {
      description:
        "Reach the upper crater ridge in time for first morning light over eastern Bali and neighboring peaks.",
    },
  },
  {
    test: /welcome drink/i,
    info: {
      description:
        "Check in at the base camp for a cold welcome drink, helmet fitting, and short riding briefing before starting.",
    },
  },
  {
    test: /showers, changing room and lunch/i,
    info: {
      description:
        "Rinse off after muddy trails with fresh towels, hot showers, changing lockers, and an Indonesian buffet lunch.",
    },
  },
];

export function getStopInfo(stopLabel: string): StopInfo {
  for (const matcher of STOP_MATCHERS) {
    if (!matcher.test.test(stopLabel)) continue;
    if (matcher.destId) {
      const dest = CUSTOM_BY_ID.get(matcher.destId);
      if (dest) {
        return {
          description: dest.description,
          image: dest.image,
        };
      }
    }
    if (matcher.info) {
      return matcher.info;
    }
  }
  return {
    description:
      "Relaxed guided stop along your private Bali route with flexible time to explore or take photos.",
  };
}
