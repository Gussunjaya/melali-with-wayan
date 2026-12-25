import type { DirectExpectation, GalleryItem, Testimonial } from "./types";

export interface TripVideoClip {
  id: string;
  title: string;
  location: string;
  src: string;
  poster: string;
  caption: string;
}

export interface RotatingAlbumSlot {
  id: string;
  items: GalleryItem[];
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

// 6 primary documentation photos used on the Home slider (keeps initial / payload under 1.5 MB)
export const galleryImages: GalleryItem[] = [
  {
    id: "gal-1",
    caption: "Coffee tasting pause in a shaded Ubud garden pavilion",
    location: "Ubud, Central Bali",
    image: {
      src: "/images/dokumentasi/album/tamu-01-coffee-tasting.webp",
      alt: "Wayan enjoying a Bali coffee and herbal tea tasting stop with guests in Ubud",
      width: 720,
      height: 450,
    },
  },
  {
    id: "gal-2",
    caption: "Exploring the royal koi ponds and gardens at Tirta Gangga",
    location: "Karangasem, East Bali",
    image: {
      src: "/images/dokumentasi/album/tamu-02-tirta-gangga.webp",
      alt: "Wayan smiling with a guest beside the spring pools at Tirta Gangga water palace",
      width: 640,
      height: 480,
    },
  },
  {
    id: "gal-3",
    caption: "Sunny day tour stop with happy travelers in Bali",
    location: "Bali Day Tour",
    image: {
      src: "/images/dokumentasi/album/tamu-03-day-tour-couple.webp",
      alt: "Wayan taking a selfie with a smiling couple during a private Bali tour",
      width: 640,
      height: 480,
    },
  },
  {
    id: "gal-4",
    caption: "Warm welcome pickup at Ngurah Rai Airport (DPS)",
    location: "Denpasar Airport (DPS)",
    image: {
      src: "/images/dokumentasi/album/tamu-04-airport-pickup.webp",
      alt: "Wayan greeting a guest at Ngurah Rai International Airport arrivals in Bali",
      width: 640,
      height: 480,
    },
  },
  {
    id: "gal-5",
    caption: "Early morning 4WD sunrise jeep above Lake Batur",
    location: "Kintamani, Highlands",
    image: {
      src: "/images/dokumentasi/album/tamu-05-batur-sunrise-jeep.webp",
      alt: "Two guests sitting on a white 4WD sunrise jeep overlooking Mount Batur and Lake Batur",
      width: 640,
      height: 480,
    },
  },
  {
    id: "gal-6",
    caption: "Traditional outrigger boat ride over clear coastal water",
    location: "Bali Coast",
    image: {
      src: "/images/dokumentasi/album/tamu-06-coastal-boat.webp",
      alt: "Guests riding a traditional Balinese outrigger boat across blue coastal water",
      width: 720,
      height: 450,
    },
  },
];

// 14 distinct guest groups rotating across 6 album frames on /about/
export const rotatingAlbumSlots: RotatingAlbumSlot[] = [
  {
    id: "slot-1",
    items: [
      galleryImages[0],
      {
        id: "gal-7",
        caption: "Relaxed family coffee tasting break with Wayan",
        location: "Ubud, Central Bali",
        image: {
          src: "/images/dokumentasi/album/tamu-07-ubud-coffee-family.webp",
          alt: "Family seated with Wayan at a wooden table during a Bali coffee tasting stop in Ubud",
          width: 720,
          height: 450,
        },
      },
      {
        id: "gal-12",
        caption: "Smiling group stop overlooking green Bali rice terraces",
        location: "Ubud, Central Bali",
        image: {
          src: "/images/dokumentasi/album/tamu-12-rice-terrace-family.webp",
          alt: "Family group posing with Wayan beside green terraced hills in Bali",
          width: 720,
          height: 450,
        },
      },
    ],
  },
  {
    id: "slot-2",
    items: [
      galleryImages[1],
      {
        id: "gal-9",
        caption: "Sunny courtyard photo during a Central Bali temple visit",
        location: "Central Bali",
        image: {
          src: "/images/dokumentasi/album/tamu-09-bali-temple-courtyard.webp",
          alt: "Wayan and a smiling guest standing on a stone path inside a sunny Balinese temple courtyard",
          width: 640,
          height: 480,
        },
      },
    ],
  },
  {
    id: "slot-3",
    items: [
      galleryImages[2],
      {
        id: "gal-8",
        caption: "Three friends crossing a bamboo bridge in the Ubud jungle",
        location: "Ubud, Central Bali",
        image: {
          src: "/images/dokumentasi/album/tamu-08-bamboo-bridge-friends.webp",
          alt: "Three smiling friends raising their hands on a bamboo bridge surrounded by jungle in Ubud",
          width: 640,
          height: 480,
        },
      },
    ],
  },
  {
    id: "slot-4",
    items: [
      galleryImages[3],
      {
        id: "gal-13",
        caption: "Traditional holy spring water blessing at Tirta Empul",
        location: "Tampaksiring, Central Bali",
        image: {
          src: "/images/dokumentasi/album/tamu-13-tirta-empul-purification.webp",
          alt: "Guests wearing green sarongs during a holy spring water blessing at Tirta Empul Temple",
          width: 640,
          height: 480,
        },
      },
    ],
  },
  {
    id: "slot-5",
    items: [
      galleryImages[4],
      {
        id: "gal-11",
        caption: "Sunrise overlook above Lake Batur and Mount Batur",
        location: "Kintamani, Highlands",
        image: {
          src: "/images/dokumentasi/album/tamu-11-batur-lake-sunrise.webp",
          alt: "Couple celebrating on top of a sunrise jeep with Lake Batur in the background",
          width: 640,
          height: 480,
        },
      },
    ],
  },
  {
    id: "slot-6",
    items: [
      galleryImages[5],
      {
        id: "gal-10",
        caption: "Couple geared up before an Ubud river rafting trip",
        location: "Ubud, Central Bali",
        image: {
          src: "/images/dokumentasi/album/tamu-10-river-rafting-couple.webp",
          alt: "Smiling couple wearing helmets and life jackets holding paddles before river rafting in Bali",
          width: 720,
          height: 450,
        },
      },
      {
        id: "gal-14",
        caption: "High above the palm trees on an Ubud jungle swing",
        location: "Ubud, Central Bali",
        image: {
          src: "/images/dokumentasi/album/tamu-14-ubud-jungle-swing.webp",
          alt: "Guest in a flowing red dress riding a jungle swing overlooking green palm trees in Ubud",
          width: 720,
          height: 450,
        },
      },
    ],
  },
];

export const tripVideoClips: TripVideoClip[] = [
  {
    id: "vid-snorkeling",
    title: "Reef snorkeling stop",
    location: "Bali Coast",
    src: "/videos/bali-snorkeling.mp4",
    poster: "/images/dokumentasi/video-posters/bali-snorkeling-poster.webp",
    caption: "Short clip of guests swimming above tropical fish and coral reef.",
  },
  {
    id: "vid-barong",
    title: "Barong dance stage",
    location: "Gianyar, Central Bali",
    src: "/videos/bali-barong-dance.mp4",
    poster: "/images/dokumentasi/video-posters/bali-barong-dance-poster.webp",
    caption: "Traditional morning Barong performance during a cultural day tour.",
  },
  {
    id: "vid-atv",
    title: "Ubud ATV quad ride",
    location: "Ubud, Central Bali",
    src: "/videos/ubud-atv.mp4",
    poster: "/images/dokumentasi/video-posters/ubud-atv-poster.webp",
    caption: "Guests heading out for a guided ATV quad bike trail ride.",
  },
];
