import type { GalleryItem, Testimonial } from "./types";

// PLACEHOLDER: Replace sample guest reviews below with verified real reviews from Wayan's guests.
export const testimonials: Testimonial[] = [
  {
    id: "rev-1",
    guestName: "Sarah & Tom M.",
    country: "Melbourne, Australia",
    tripType: "Full-Day Ubud & Tirta Empul",
    quote:
      "Wayan picked us up at 7:30 AM so we reached Tegallalang before the buses arrived. His Suzuki APV was spotless, cold water was ready, and he explained Balinese temple etiquette kindly without ever rushing us.",
  },
  {
    id: "rev-2",
    guestName: "Daniel K.",
    country: "London, UK",
    tripType: "Airport Pickup (DPS -> Ubud) + 2-Day Custom",
    quote:
      "Our flight into Denpasar was delayed by over an hour and Wayan was still smiling at Arrivals with a clear sign. We liked him so much we booked two custom days in East and North Bali right on WhatsApp.",
  },
  {
    id: "rev-3",
    guestName: "Anja & Lukas",
    country: "Munich, Germany",
    tripType: "East Bali Gates & Water Palaces",
    quote:
      "Zero pushy souvenir stops. Wayan gave honest advice on when to leave, took us to a great local warung for lunch, and drove calmly on narrow mountain roads. Booking directly with him felt completely personal.",
  },
  {
    id: "rev-4",
    guestName: "Claire R.",
    country: "San Diego, USA",
    tripType: "Uluwatu Sunset & Beaches",
    quote:
      "As a solo traveler, feeling safe matters most. Wayan waited right outside Uluwatu after the Kecak dance and checked in the next day to make sure I arrived at my Seminyak hotel fine.",
  },
  {
    id: "rev-5",
    guestName: "Wei Lin & Family",
    country: "Singapore",
    tripType: "Family Day Tour (5 Guests)",
    quote:
      "Five of us, including my parents, fit comfortably in the Suzuki APV with strong rear AC. Wayan adjusted our walking pace for my mum and knew the flattest entrances to Jatiluwih.",
  },
  {
    id: "rev-6",
    guestName: "Bram V.",
    country: "Utrecht, Netherlands",
    tripType: "Custom 3-Day North & West Bali",
    quote:
      "What you see on the website is exactly what you get: clear quote on WhatsApp beforehand, easy cash payment at the end, and a genuine local friend showing you his island.",
  },
];

// PLACEHOLDER: Replace gallery images below with real guest & tour photos from Wayan.
export const galleryImages: GalleryItem[] = [
  {
    id: "gal-1",
    caption: "Morning light over Bali's highland temple tiers",
    location: "Karangasem, East Bali",
    image: {
      src: "/images/gallery/guest-1.jpg",
      alt: "Balinese temple tiers in East Bali",
      width: 1000,
      height: 667,
    },
  },
  {
    id: "gal-2",
    caption: "Quiet morning walks through Ubud's hills and palaces",
    location: "Ubud, Central Bali",
    image: {
      src: "/images/gallery/guest-2.jpg",
      alt: "Morning views in Ubud, Bali",
      width: 1000,
      height: 667,
    },
  },
  {
    id: "gal-3",
    caption: "Golden hour along Bali's southern bays",
    location: "Jimbaran & Uluwatu",
    image: {
      src: "/images/gallery/guest-3.jpg",
      alt: "Warm sunset light on Bali's southern coast",
      width: 1000,
      height: 667,
    },
  },
  {
    id: "gal-4",
    caption: "Calm royal temple gardens and lotus moats",
    location: "Mengwi, West Bali",
    image: {
      src: "/images/gallery/guest-4.jpg",
      alt: "Traditional Balinese temple garden and moat",
      width: 1000,
      height: 667,
    },
  },
  {
    id: "gal-5",
    caption: "Misty mountain air around the Bedugul caldera lakes",
    location: "Bedugul, North Bali",
    image: {
      src: "/images/gallery/guest-5.jpg",
      alt: "Northern Bali mountain lake scenery",
      width: 1000,
      height: 667,
    },
  },
  {
    id: "gal-6",
    caption: "Traditional Balinese dance & cultural storytelling",
    location: "Ubud & Uluwatu",
    image: {
      src: "/images/gallery/guest-6.jpg",
      alt: "Balinese cultural performance",
      width: 1000,
      height: 667,
    },
  },
];
