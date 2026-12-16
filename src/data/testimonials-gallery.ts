import type { DirectExpectation, GalleryItem, Testimonial } from "./types";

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

export const galleryImages: GalleryItem[] = [
  {
    id: "gal-1",
    caption: "Multi-tiered Hindu shrines along Mount Agung's slopes",
    location: "Karangasem, East Bali",
    image: {
      src: "/images/gallery/guest-1.webp",
      alt: "Multi-tiered Hindu temple shrines at Besakih in Karangasem, East Bali",
      width: 1000,
      height: 666,
    },
  },
  {
    id: "gal-2",
    caption: "Balinese stone gateways and royal courtyards in Ubud",
    location: "Ubud, Central Bali",
    image: {
      src: "/images/gallery/guest-2.webp",
      alt: "Traditional carved gateway and pavilion at Ubud Palace, Bali",
      width: 1000,
      height: 668,
    },
  },
  {
    id: "gal-3",
    caption: "Traditional carved drummer sculpture along the Sanur coast",
    location: "Sanur, South Bali",
    image: {
      src: "/images/gallery/guest-3.webp",
      alt: "Traditional Balinese stone drummer statue near Sanur Beach, Bali",
      width: 1000,
      height: 668,
    },
  },
  {
    id: "gal-4",
    caption: "Royal 17th-century temple gardens and lotus moats",
    location: "Mengwi, West Bali",
    image: {
      src: "/images/gallery/guest-4.webp",
      alt: "Pura Taman Ayun temple garden and lotus moat in Mengwi, Bali",
      width: 1000,
      height: 662,
    },
  },
  {
    id: "gal-5",
    caption: "Misty caldera waters and lakeside shrine in the northern hills",
    location: "Bedugul, North Bali",
    image: {
      src: "/images/gallery/guest-5.webp",
      alt: "Mist drifting over Lake Tamblingan in northern Bali",
      width: 1000,
      height: 750,
    },
  },
  {
    id: "gal-6",
    caption: "Traditional Barong dance and Balinese cultural storytelling",
    location: "Gianyar, Central Bali",
    image: {
      src: "/images/gallery/guest-6.webp",
      alt: "Traditional Balinese Barong performance in Bali",
      width: 1000,
      height: 667,
    },
  },
];
