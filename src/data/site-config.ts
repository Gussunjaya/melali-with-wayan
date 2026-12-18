import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  brandName: "Melali With Wayan",
  tagline: "Explore Bali With Local",
  // Active WhatsApp number (E.164 digits only, starting with 62, no + or spaces)
  whatsappNumber: "6283142749328",
  baseLocation: "Ubud, Bali, Indonesia",
  operatingHours: "Daily, 06:00 to 22:00 WITA (Bali Time)",
  responsePromise:
    "Wayan replies personally between drives, usually within 15 to 45 minutes.",
  socials: {
    // Leave "" to hide any social/review link automatically; paste full https:// URL to display
    instagram: "",
    facebook: "",
    googleMaps: "",
    tripadvisor: "",
  },
};

export const AIRPORT_BALI_AREAS = [
  "Ubud",
  "Canggu",
  "Seminyak",
  "Legian",
  "Kuta",
  "Jimbaran",
  "Nusa Dua",
  "Uluwatu",
  "Sanur",
  "Sidemen",
  "Padangbai",
  "Candidasa",
  "Amed",
  "Bedugul",
  "Munduk",
  "Lovina",
  "Tejakula",
] as const;

export const AIRPORT_HARBOR_ISLANDS = [
  "Nusa Penida",
  "Nusa Lembongan",
  "Gili Islands",
] as const;

export const TRANSFER_POPULAR_PLACES = [
  "Sanur Fast Boat Harbor",
  "Padangbai Harbor",
  "Serangan Harbor",
  "Ngurah Rai Airport (DPS)",
  "Ubud Center (Hotel / Villa)",
  "Seminyak Beach Area",
  "Canggu / Berawa",
  "Uluwatu Cliff Area",
  "Jimbaran Bay Seafood / Resort",
  "Nusa Dua Resort Area",
] as const;
