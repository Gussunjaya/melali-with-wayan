export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type Region =
  | "ubud"
  | "highlands"
  | "east"
  | "north"
  | "west"
  | "south";

export type TourZone = Region;
export type RouteZone = Region;

export type TourCategory = "day-tour" | "sunrise-adventure";

export type DestinationKind =
  | "temple"
  | "nature"
  | "waterfall"
  | "beach"
  | "culture"
  | "adventure"
  | "food"
  | "viewpoint";

export type FaqCategory =
  | "Booking & Payment"
  | "Tours & Custom Trips"
  | "Airport Transfer & Car";

export type TripType = "single" | "multi";
export type DurationPreference = "half" | "full" | "flexible";
export type TransferDirection = "pickup" | "dropoff" | "point-to-point";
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
   * Active WhatsApp number in E.164 digits-only format with country code
   * (e.g. "6282138762791", no "+" or spaces).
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
  portrait?: ImageAsset;
  editorialScene: ImageAsset;
  story: string[];
  homeStory: string[];
  aboutStory: string[];
  directBenefits: {
    title: string;
    description: string;
  }[];
  vehicle: {
    model: string;
    photo: ImageAsset;
    gallery?: { label: string; image: ImageAsset }[];
    dayTourOptimalPax: number;
    dayTourMaxComfortPax: number;
    airportTransferOptimalPax: number;
    airportTransferMaxComfortLuggage: number;
    features: string[];
    summary: string;
  };
}

export interface TourScheduleItem {
  time: string;
  activity: string;
}

export interface TourVideoAsset {
  src: string;
  poster?: string;
  caption?: string;
}

export interface TourPackage {
  slug: string;
  title: string;
  category: TourCategory;
  region: Region;
  durationLabel: string;
  minPax?: number;
  serviceNote: string;
  summary: string;
  stops: string[];
  schedule?: TourScheduleItem[];
  options?: string[];
  included: string[];
  excluded: string[];
  bring?: string[];
  pickup: string[];
  images: string[];
  video?: TourVideoAsset;
  tags: string[];
  customDestinationIds: string[];
}

export interface CustomDestination {
  id: string;
  name: string;
  region: Region;
  kind: DestinationKind;
  hours: number;
  lat: number;
  lng: number;
  image: string;
  description: string;
  source: "catalog" | "added";
}

export interface Testimonial {
  id: string;
  guestName: string;
  country: string;
  tripType: string;
  quote: string;
}

export interface DirectExpectation {
  id: string;
  title: string;
  detail: string;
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
