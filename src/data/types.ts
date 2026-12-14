export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type TourZone = "ubud" | "south" | "east" | "north" | "west";

export type RouteZone =
  | "ubud-central"
  | "south-uluwatu"
  | "east-karangasem"
  | "north-bedugul"
  | "west-tanah-lot";

export type DestinationCategory =
  | "Culture"
  | "Waterfall"
  | "Beach"
  | "Rice Terrace"
  | "Viewpoint";

export type FaqCategory =
  | "Booking & Payment"
  | "Tours & Custom Trips"
  | "Airport Transfer & Car";

export type TripType = "single" | "multi";
export type DurationPreference = "half" | "full" | "flexible";
export type TransferDirection = "pickup" | "dropoff";
export type ConversionCategory =
  | "fixed_tour"
  | "custom_tour"
  | "airport_transfer"
  | "general_contact";

export type UtmKey =
  | "utm_source"
  | "utm_medium"
  | "utm_campaign"
  | "utm_content";

export interface SiteConfig {
  brandName: string;
  tagline: string;
  /**
   * PLACEHOLDER: Replace with Wayan's real active WhatsApp number before launch.
   * Digits only with country code (e.g. "6281234567890", no "+" or spaces).
   */
  whatsappNumber: string;
  baseLocation: string;
  operatingHours: string;
  responsePromise: string;
  socials: {
    /** Leave empty ("") to hide automatically from UI & schema. */
    instagram?: string;
    facebook?: string;
    googleMaps?: string;
    tripadvisor?: string;
  };
}

export interface GuideAndFleetProfile {
  guideName: string;
  roleTitle: string;
  baseVillage: string;
  yearsExperience: number;
  languages: string[];
  portrait: ImageAsset;
  story: string[];
  directBenefits: {
    title: string;
    description: string;
  }[];
  vehicle: {
    model: string;
    photo: ImageAsset;
    dayTourOptimalPax: number;
    dayTourMaxComfortPax: number;
    airportTransferOptimalPax: number;
    airportTransferMaxComfortLuggage: number;
    features: string[];
    summary: string;
  };
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  zone: TourZone;
  durationType: "half" | "full";
  durationLabel: string;
  shortDescription: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  image: ImageAsset;
  featured: boolean;
}

export interface CustomDestination {
  id: string;
  name: string;
  zone: RouteZone;
  category: DestinationCategory;
  shortNote: string;
  image: ImageAsset;
}

export interface Testimonial {
  id: string;
  guestName: string;
  country: string;
  tripType: string;
  quote: string;
}

export interface GalleryItem {
  id: string;
  caption: string;
  location: string;
  image: ImageAsset;
}

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}
