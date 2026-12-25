import type { DirectExpectation, GalleryItem, Testimonial } from "./types";

export interface TripVideoClip {
  id: string;
  title: string;
  location: string;
  src: string;
  poster: string;
  caption: string;
}

// Verified guest reviews supplied by Wayan belong here. Keep empty until real reviews are provided.
export const testimonials: Testimonial[] = [];

// Factual service commitments shown on-site when verified guest reviews are not yet published.
export const directExpectations: DirectExpectation[] = [
  {
    id: "exp-direct-reply",
    title: "Replies straight from Wayan",
    detail:
      "Your WhatsApp message goes directly to Wayan in Ubud, never an agency desk or call center.",
  },
  {
    id: "exp-clear-quote",
    title: "Clear price on WhatsApp",
    detail:
      "You get a clear car-and-driver price including petrol and parking before you confirm your dates.",
  },
  {
    id: "exp-flexible-payment",
    title: "Pay in cash or bank transfer",
    detail:
      "No card or online checkout needed. Agree on your plan first and pay Wayan directly in cash or transfer.",
  },
  {
    id: "exp-clean-apv",
    title: "Private cool Suzuki APV",
    detail:
      "Ride comfortably with strong front and rear AC, cold bottled water, USB phone chargers, and only the stops you want.",
  },
];

// 6 real documentation photos featuring 6 completely different guest groups
export const galleryImages: GalleryItem[] = [
  {
    id: "gal-1",
    caption: "Coffee tasting pause in a shaded Ubud garden pavilion",
    location: "Ubud, Central Bali",
    image: {
      src: "/images/gallery/guest-1.webp",
      alt: "Wayan enjoying a Bali coffee and herbal tea tasting stop with guests in Ubud",
      width: 840,
      height: 525,
    },
  },
  {
    id: "gal-2",
    caption: "Exploring the royal koi ponds and gardens at Tirta Gangga",
    location: "Karangasem, East Bali",
    image: {
      src: "/images/gallery/guest-2.webp",
      alt: "Wayan smiling with a guest beside the spring pools at Tirta Gangga water palace",
      width: 840,
      height: 525,
    },
  },
  {
    id: "gal-3",
    caption: "Sunny day tour stop with happy travelers in Bali",
    location: "Bali Day Tour",
    image: {
      src: "/images/gallery/guest-3.webp",
      alt: "Wayan taking a selfie with a smiling couple during a private Bali tour",
      width: 960,
      height: 600,
    },
  },
  {
    id: "gal-4",
    caption: "Warm welcome pickup at Ngurah Rai Airport (DPS)",
    location: "Denpasar Airport (DPS)",
    image: {
      src: "/images/gallery/guest-4.webp",
      alt: "Wayan greeting a guest at Ngurah Rai International Airport arrivals in Bali",
      width: 840,
      height: 525,
    },
  },
  {
    id: "gal-5",
    caption: "Early morning 4WD sunrise jeep above Lake Batur",
    location: "Kintamani, Highlands",
    image: {
      src: "/images/gallery/guest-5.webp",
      alt: "Two guests sitting on a white 4WD sunrise jeep overlooking Mount Batur and Lake Batur",
      width: 960,
      height: 600,
    },
  },
  {
    id: "gal-6",
    caption: "Traditional outrigger boat ride over clear coastal water",
    location: "Bali Coast",
    image: {
      src: "/images/gallery/guest-6.webp",
      alt: "Guests riding a traditional Balinese outrigger boat across blue coastal water",
      width: 960,
      height: 600,
    },
  },
];

export const tripVideoClips: TripVideoClip[] = [
  {
    id: "vid-snorkeling",
    title: "Reef snorkeling stop",
    location: "Bali Coast",
    src: "/videos/bali-snorkeling.mp4",
    poster: "/images/videos/bali-snorkeling-poster.webp",
    caption: "Short clip of guests swimming above tropical fish and coral reef.",
  },
  {
    id: "vid-barong",
    title: "Barong dance stage",
    location: "Gianyar, Central Bali",
    src: "/videos/bali-barong-dance.mp4",
    poster: "/images/videos/bali-barong-dance-poster.webp",
    caption: "Traditional morning Barong performance during a cultural day tour.",
  },
  {
    id: "vid-atv",
    title: "Ubud ATV quad ride",
    location: "Ubud, Central Bali",
    src: "/videos/ubud-atv.mp4",
    poster: "/images/videos/ubud-atv-poster.webp",
    caption: "Guests heading out for a guided ATV quad bike trail ride.",
  },
];
