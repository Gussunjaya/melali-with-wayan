import type { TourPackage } from "./types";

export const tourPackages: TourPackage[] = [
  {
    id: "ubud-heart-heritage",
    slug: "ubud-heart-and-rice-terraces",
    title: "Ubud Rice Terraces & Sacred Springs",
    zone: "ubud",
    regionLabel: "Ubud & Central Bali",
    durationType: "full",
    durationLabel: "Full-Day (about 8 to 10 hours)",
    shortDescription:
      "Head out early in cool Ubud morning air before the tour buses arrive. Walk the Tegallalang rice paths, visit Tirta Empul holy springs, and stroll quiet jungle trails.",
    overview:
      "Designed for travelers who want Ubud's classic cultural stops without feeling rushed between buses. Starting early lets you walk the Tegallalang slopes in softer morning light before heading north to Tirta Empul and ending near central Ubud or a jungle waterfall.",
    highlights: [
      "Tegallalang Rice Terrace morning walk",
      "Pura Tirta Empul holy water temple",
      "Sacred Monkey Forest or Ubud Palace",
      "Local coffee tasting & quiet waterfall stop",
    ],
    included: [
      "Private air-conditioned Suzuki APV",
      "Wayan as English-speaking driver-guide",
      "Fuel & parking fees",
      "Bottled mineral water",
    ],
    excluded: [
      "Temple & terrace entrance tickets",
      "Lunch & personal drinks",
      "Optional Bali swing or activities",
      "Sarong rental where required (often included in ticket)",
    ],
    practicalNotes: [
      "Leaving around 7:30 AM to 8:00 AM gives the quietest morning light at Tegallalang.",
      "Bring swimwear and a spare towel if you choose to enter the Tirta Empul purification pools.",
      "Shoulders and knees must be covered inside active temple courtyards.",
      "Pay Wayan directly in cash (IDR or foreign currency) or bank transfer after chatting on WhatsApp.",
    ],
    image: {
      src: "/images/destinations/tirta-empul.webp",
      alt: "Holy spring stone pools and temple courtyard at Tirta Empul in Ubud, Bali",
      width: 960,
      height: 640,
    },
    gallery: [
      {
        src: "/images/destinations/tirta-empul.webp",
        alt: "Holy spring stone pools and temple courtyard at Tirta Empul in Ubud, Bali",
        caption: "Pura Tirta Empul sacred spring pools in Tampaksiring",
        width: 960,
        height: 640,
      },
      {
        src: "/images/hero/ubud-terraces.webp",
        alt: "Terraced green rice fields surrounded by palms in Ubud, Bali",
        caption: "Early morning shade along Tegallalang rice paths",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/tours/ubud-heart.webp",
        alt: "Long-tailed macaque resting on wooden railing at Sacred Monkey Forest in Ubud",
        caption: "Resident macaques under the Ubud Monkey Forest canopy",
        width: 960,
        height: 640,
      },
    ],
    itineraryStops: [
      {
        id: "ubud-stop-1",
        title: "Tegallalang Rice Terrace Morning Walk",
        description:
          "Stroll down the terraced valley trails while the air is cool and before midday heat sets in.",
        image: {
          src: "/images/hero/ubud-terraces.webp",
          alt: "Green terraced rice paddies in Ubud, Bali",
          width: 1200,
          height: 800,
        },
      },
      {
        id: "ubud-stop-2",
        title: "Pura Tirta Empul Holy Springs",
        description:
          "Explore the centuries-old water temple in Tampaksiring with guidance on local temple etiquette.",
        image: {
          src: "/images/destinations/tirta-empul.webp",
          alt: "Sacred stone spring pools at Pura Tirta Empul",
          width: 960,
          height: 640,
        },
      },
      {
        id: "ubud-stop-3",
        title: "Sacred Monkey Forest or Ubud Palace",
        description:
          "Walk shaded forest pathways or visit the carved royal courtyards in the heart of Ubud.",
        image: {
          src: "/images/tours/ubud-heart.webp",
          alt: "Monkey Forest sanctuary in Ubud, Bali",
          width: 960,
          height: 640,
        },
      },
      {
        id: "ubud-stop-4",
        title: "Jungle Waterfall & Coffee Break",
        description:
          "Cool down beside a shaded central Bali waterfall before a relaxed drive back to your hotel.",
        image: {
          src: "/images/tours/bali-waterfalls.webp",
          alt: "Lush tropical waterfall in central Bali",
          width: 960,
          height: 640,
        },
      },
    ],
    customDestinationIds: [
      "dest-tegallalang",
      "dest-tirta-empul",
      "dest-monkey-forest",
      "dest-tegenungan",
    ],
    featured: true,
  },
  {
    id: "east-bali-heaven-gates",
    slug: "east-bali-lempuyang-and-water-palaces",
    title: "East Bali Gates & Royal Water Palaces",
    zone: "east",
    regionLabel: "East Bali & Karangasem",
    durationType: "full",
    durationLabel: "Full-Day (about 10 to 11 hours)",
    shortDescription:
      "Head east toward Mount Agung for Bali's classic mountain gateway, koi-filled royal gardens at Tirta Gangga, and coastal quiet.",
    overview:
      "An unhurried full-day loop into Karangasem Regency under Mount Agung. Because Pura Lempuyang queue numbers move fastest early in the morning, Wayan recommends an early pickup before continuing to royal water gardens and East Bali countryside stops.",
    highlights: [
      "Pura Lempuyang Luhur mountain view (early departure advised)",
      "Tirta Gangga royal water garden",
      "Taman Ujung floating water palace",
      "Virgin Beach or Sidemen valley scenic drive",
    ],
    included: [
      "Private air-conditioned Suzuki APV",
      "Wayan as English-speaking driver-guide",
      "Fuel & parking fees",
      "Bottled mineral water",
    ],
    excluded: [
      "Temple shuttle & entrance tickets",
      "Lunch & personal expenses",
      "Local photography tips/donations",
    ],
    practicalNotes: [
      "Starting around 5:30 AM to 6:30 AM significantly reduces photo queue wait times at Lempuyang.",
      "Pura Lempuyang requires an official local shuttle bus up the final steep hill (ticket paid on site).",
      "Comfortable walking shoes help for terraced stone steps and palace bridges.",
    ],
    image: {
      src: "/images/gallery/guest-1.webp",
      alt: "Multi-tiered Hindu temple shrines in Karangasem, East Bali",
      width: 1000,
      height: 666,
    },
    gallery: [
      {
        src: "/images/gallery/guest-1.webp",
        alt: "Multi-tiered Hindu temple shrines in Karangasem, East Bali",
        caption: "Highland temple architecture in Karangasem Regency",
        width: 1000,
        height: 666,
      },
      {
        src: "/images/tours/east-lempuyang.webp",
        alt: "Green terraced hills framed by tropical foliage in East Bali",
        caption: "Quiet green countryside along the eastern valley roads",
        width: 960,
        height: 640,
      },
      {
        src: "/images/gallery/guest-4.webp",
        alt: "Balinese temple gardens surrounded by calm reflecting ponds",
        caption: "Traditional Balinese royal garden grounds and water pools",
        width: 1000,
        height: 662,
      },
    ],
    itineraryStops: [
      {
        id: "east-stop-1",
        title: "Pura Lempuyang Luhur Mountain View",
        description:
          "Arrive ahead of peak crowds for clear morning air overlooking Mount Agung's eastern ridges.",
        image: {
          src: "/images/gallery/guest-1.webp",
          alt: "Hindu shrines against eastern Bali mountain slopes",
          width: 1000,
          height: 666,
        },
      },
      {
        id: "east-stop-2",
        title: "Tirta Gangga Royal Water Garden",
        description:
          "Cross carved stepping stones surrounded by spring-fed pools, lotus blooms, and shaded pavilions.",
        image: {
          src: "/images/gallery/guest-4.webp",
          alt: "Stone shrines and calm water gardens in Bali",
          width: 1000,
          height: 662,
        },
      },
      {
        id: "east-stop-3",
        title: "East Valley Drive or Coastal Pause",
        description:
          "Follow peaceful Sidemen backroads or unwind at a quiet eastern beach cove before returning west.",
        image: {
          src: "/images/tours/east-lempuyang.webp",
          alt: "Lush terraced hillsides across East Bali",
          width: 960,
          height: 640,
        },
      },
    ],
    customDestinationIds: [
      "dest-lempuyang",
      "dest-tirta-gangga",
      "dest-virgin-beach",
    ],
    featured: true,
  },
  {
    id: "south-uluwatu-sunset",
    slug: "uluwatu-cliffs-beaches-and-kecak-sunset",
    title: "Uluwatu Cliffs, Limestone Coves & Sunset Kecak",
    zone: "south",
    regionLabel: "South Bali & Uluwatu",
    durationType: "full",
    durationLabel: "Full-Day (about 9 to 10 hours)",
    shortDescription:
      "Spend an easy coastal day on the Bukit Peninsula: swim at limestone beaches in the afternoon, watch the ocean from Uluwatu cliffs at sunset, and stop for Jimbaran seafood if you wish.",
    overview:
      "Built around a relaxed midday departure so you catch calm afternoon light along southern reef coves and arrive at Pura Luhur Uluwatu in time for sunset views over the Indian Ocean.",
    highlights: [
      "Melasti or Padang Padang limestone beach",
      "GWK Cultural Park or Uluwatu cliff walk",
      "Pura Luhur Uluwatu sunset ocean overlook",
      "Optional Kecak fire dance & Jimbaran Bay dinner drop-in",
    ],
    included: [
      "Private air-conditioned Suzuki APV",
      "Wayan as English-speaking driver-guide",
      "Fuel, toll road & parking fees",
      "Bottled mineral water",
    ],
    excluded: [
      "Beach, temple & Kecak dance tickets",
      "Meals & Jimbaran seafood dinner",
      "Personal expenses",
    ],
    practicalNotes: [
      "Hold sunglasses, hats, and phones securely along Uluwatu cliffside walkways around wild monkeys.",
      "Kecak fire dance seats often sell out before dusk; Wayan helps time arrival cleanly.",
      "Pack swimwear, reef-safe sunscreen, and a dry change of clothes for sunset.",
    ],
    image: {
      src: "/images/tours/south-uluwatu.webp",
      alt: "Dramatic ocean cliffs at Uluwatu Temple in South Bali",
      width: 960,
      height: 640,
    },
    gallery: [
      {
        src: "/images/tours/south-uluwatu.webp",
        alt: "Dramatic ocean cliffs at Uluwatu Temple in South Bali",
        caption: "Limestone sea cliffs overlooking the Indian Ocean at Uluwatu",
        width: 960,
        height: 640,
      },
      {
        src: "/images/tours/west-tanah-lot.webp",
        alt: "Warm golden hour sunset sky over Bali ocean rocks",
        caption: "Warm coastal sunset sky along Bali's southern and western shore",
        width: 960,
        height: 640,
      },
      {
        src: "/images/gallery/guest-6.webp",
        alt: "Traditional Balinese cultural performance",
        caption: "Traditional Balinese evening dance & performance atmosphere",
        width: 1000,
        height: 667,
      },
    ],
    itineraryStops: [
      {
        id: "south-stop-1",
        title: "Melasti or Padang Padang Cove",
        description:
          "Take time to swim or walk between tall southern limestone cliffs before the sunset rush.",
        image: {
          src: "/images/tours/south-uluwatu.webp",
          alt: "Coastal cliffs overlooking blue reef water in Uluwatu",
          width: 960,
          height: 640,
        },
      },
      {
        id: "south-stop-2",
        title: "Pura Luhur Uluwatu Clifftop",
        description:
          "Stroll the oceanfront temple promenade 70 meters above breaking waves in late-afternoon light.",
        image: {
          src: "/images/tours/west-tanah-lot.webp",
          alt: "Golden hour light over coastal sea rocks in Bali",
          width: 960,
          height: 640,
        },
      },
      {
        id: "south-stop-3",
        title: "Optional Kecak Dance & Jimbaran Dinner",
        description:
          "Watch the open-air sunset Kecak performance and stop along Jimbaran Bay on the drive back.",
        image: {
          src: "/images/gallery/guest-6.webp",
          alt: "Traditional Balinese performance attire",
          width: 1000,
          height: 667,
        },
      },
    ],
    customDestinationIds: [
      "dest-melasti-beach",
      "dest-padang-padang",
      "dest-uluwatu-temple",
      "dest-jimbaran-bay",
    ],
    featured: true,
  },
  {
    id: "north-highlands-lakes",
    slug: "bedugul-highlands-and-north-waterfalls",
    title: "Bedugul Highlands, Twin Lakes & Waterfalls",
    zone: "north",
    regionLabel: "North Bali & Bedugul",
    durationType: "full",
    durationLabel: "Full-Day (about 10 hours)",
    shortDescription:
      "Escape coastal heat into misty mountain air: visit Bali's lakeside temple, peer down at Twin Lakes, and hike to northern jungle cascades.",
    overview:
      "Climb from southern beaches or Ubud up into Bali's cool volcanic highlands around Lake Beratan, Buyan, and Tamblingan, pairing lakeside shrines with a forest canyon waterfall trail.",
    highlights: [
      "Pura Ulun Danu Beratan lakeside temple",
      "Wanagiri & Twin Lakes highland viewpoint",
      "Banyumala or Sekumpul waterfall trail",
      "Traditional Bedugul fruit & spice market",
    ],
    included: [
      "Private air-conditioned Suzuki APV",
      "Wayan as English-speaking driver-guide",
      "Fuel & parking fees",
      "Bottled mineral water",
    ],
    excluded: [
      "Temple & waterfall entrance tickets",
      "Local waterfall guide fee (if required at Sekumpul)",
      "Lunch & personal expenses",
    ],
    practicalNotes: [
      "Pack a light sweater or rain jacket: mountain elevation is noticeably cooler and misty.",
      "Grip-sole sandals or sneakers are recommended for steep waterfall steps.",
      "Sekumpul requires a licensed local village guide at the trailhead if you hike to the base.",
    ],
    image: {
      src: "/images/tours/north-bedugul.webp",
      alt: "Misty mountain lake and temple in Bedugul, North Bali",
      width: 960,
      height: 640,
    },
    gallery: [
      {
        src: "/images/tours/north-bedugul.webp",
        alt: "Misty mountain lake and temple in Bedugul, North Bali",
        caption: "Pura Ulun Danu Beratan reflected in Lake Beratan",
        width: 960,
        height: 640,
      },
      {
        src: "/images/gallery/guest-5.webp",
        alt: "Mist drifting over Lake Tamblingan in northern Bali",
        caption: "Cool caldera mist across Twin Lakes in Bedugul",
        width: 1000,
        height: 750,
      },
      {
        src: "/images/destinations/sekumpul.webp",
        alt: "Tall forest cascade waterfall in northern Bali",
        caption: "Highland jungle waterfall surrounded by northern forest",
        width: 1200,
        height: 800,
      },
    ],
    itineraryStops: [
      {
        id: "north-stop-1",
        title: "Pura Ulun Danu Beratan",
        description:
          "Walk manicured lakeside gardens around Bali's iconic water shrine set at volcanic elevation.",
        image: {
          src: "/images/tours/north-bedugul.webp",
          alt: "Pura Ulun Danu Beratan on Lake Beratan",
          width: 960,
          height: 640,
        },
      },
      {
        id: "north-stop-2",
        title: "Twin Lakes Highland Overlook",
        description:
          "Pause along the misty caldera ridge overlooking Lake Buyan and Lake Tamblingan.",
        image: {
          src: "/images/gallery/guest-5.webp",
          alt: "Calm mountain lake surrounded by mist in North Bali",
          width: 1000,
          height: 750,
        },
      },
      {
        id: "north-stop-3",
        title: "Banyumala or Sekumpul Waterfall",
        description:
          "Hike shaded green canyon trails for a refreshing stop beside clear mountain waterfalls.",
        image: {
          src: "/images/destinations/sekumpul.webp",
          alt: "Northern Bali canyon waterfall",
          width: 1200,
          height: 800,
        },
      },
    ],
    customDestinationIds: [
      "dest-ulun-danu",
      "dest-twin-lakes",
      "dest-sekumpul",
      "dest-gitgit",
    ],
    featured: false,
  },
  {
    id: "west-unesco-terraces",
    slug: "jatiluwih-unesco-terraces-and-tanah-lot",
    title: "Jatiluwih UNESCO Terraces & Tanah Lot Sunset",
    zone: "west",
    regionLabel: "West Bali & Tanah Lot",
    durationType: "full",
    durationLabel: "Full-Day (about 9 hours)",
    shortDescription:
      "See a quieter, greener side of Bali. Walk the wide UNESCO rice paddies at Jatiluwih before ending the afternoon at the sea temple of Tanah Lot.",
    overview:
      "Swap narrow crowded viewpoints for Mengwi's serene royal water temple and Jatiluwih's sprawling subak-irrigated amphitheater of green rice terraces before arriving at Tanah Lot as the sun dips.",
    highlights: [
      "Taman Ayun royal moated temple in Mengwi",
      "Jatiluwih UNESCO World Heritage rice terraces",
      "Quiet countryside village lunch overlooking paddies",
      "Tanah Lot sea temple golden-hour walk",
    ],
    included: [
      "Private air-conditioned Suzuki APV",
      "Wayan as English-speaking driver-guide",
      "Fuel & parking fees",
      "Bottled mineral water",
    ],
    excluded: [
      "Temple & UNESCO terrace entrance tickets",
      "Lunch & refreshments",
      "Personal expenses",
    ],
    practicalNotes: [
      "Flat paved subak paths at Jatiluwih make it one of Bali's easiest rice walks for all ages.",
      "Tides control whether you can walk across the reef to the base of Tanah Lot temple.",
      "Afternoon breezes along Tanah Lot's sea cliffs feel wonderful after lunch in the hills.",
    ],
    image: {
      src: "/images/tours/west-tanah-lot.webp",
      alt: "Pura Tanah Lot sea temple bathed in warm sunset light in West Bali",
      width: 960,
      height: 640,
    },
    gallery: [
      {
        src: "/images/tours/west-tanah-lot.webp",
        alt: "Pura Tanah Lot sea temple bathed in warm sunset light in West Bali",
        caption: "Tanah Lot sea shrine at low tide and golden sunset hour",
        width: 960,
        height: 640,
      },
      {
        src: "/images/destinations/jatiluwih.webp",
        alt: "Expansive UNESCO rice terraces in Jatiluwih, Tabanan, Bali",
        caption: "Subak-irrigated green rice paddies at Jatiluwih UNESCO site",
        width: 1200,
        height: 504,
      },
      {
        src: "/images/gallery/guest-4.webp",
        alt: "Pura Taman Ayun royal temple garden and lotus moat in Mengwi",
        caption: "Pura Taman Ayun royal temple towers ringed by lotus moats",
        width: 1000,
        height: 662,
      },
    ],
    itineraryStops: [
      {
        id: "west-stop-1",
        title: "Pura Taman Ayun (Mengwi)",
        description:
          "Begin with a calm walk beside broad lotus moats surrounding Mengwi's historic royal temple.",
        image: {
          src: "/images/gallery/guest-4.webp",
          alt: "Pura Taman Ayun temple and reflecting moat",
          width: 1000,
          height: 662,
        },
      },
      {
        id: "west-stop-2",
        title: "Jatiluwih UNESCO Rice Terraces",
        description:
          "Choose a gentle 20-minute or 45-minute loop along flat irrigation trails below Mount Batukaru.",
        image: {
          src: "/images/destinations/jatiluwih.webp",
          alt: "Broad terraced paddies at Jatiluwih",
          width: 1200,
          height: 504,
        },
      },
      {
        id: "west-stop-3",
        title: "Pura Tanah Lot Golden-Hour Coast",
        description:
          "Arrive ahead of sunset for clifftop ocean views and sea temple photography.",
        image: {
          src: "/images/tours/west-tanah-lot.webp",
          alt: "Tanah Lot sea temple at sunset",
          width: 960,
          height: 640,
        },
      },
    ],
    customDestinationIds: [
      "dest-taman-ayun",
      "dest-jatiluwih",
      "dest-tanah-lot",
    ],
    featured: false,
  },
  {
    id: "ubud-waterfall-half-day",
    slug: "ubud-waterfalls-and-craft-villages-half-day",
    title: "Ubud Waterfalls & Craft Villages (Half-Day)",
    zone: "ubud",
    regionLabel: "Ubud & Central Bali",
    durationType: "half",
    durationLabel: "Half-Day (about 5 hours)",
    shortDescription:
      "Short on time or staying in Ubud? Pair two refreshing jungle waterfalls with an artisan village or rice terrace coffee break.",
    overview:
      "An easy morning or afternoon loop for arrival days, villa-switch days, or travelers staying around Ubud who want shaded cascades and authentic craft workshops without committing to a 10-hour drive.",
    highlights: [
      "Tegenungan or Kanto Lampo jungle waterfall",
      "Tibumana forest cascade",
      "Mas woodcarving or Celuk silver craft village",
      "Flexible morning or afternoon departure",
    ],
    included: [
      "Private air-conditioned Suzuki APV",
      "Wayan as English-speaking driver-guide",
      "Fuel & parking fees",
      "Bottled mineral water",
    ],
    excluded: [
      "Waterfall entrance fees",
      "Meals & optional coffee tasting",
      "Personal shopping",
    ],
    practicalNotes: [
      "Available as a calm 8:30 AM morning run or relaxed 1:30 PM afternoon escape.",
      "Zero pressure to buy anything at craft workshops; visit only the artisans you care to see.",
      "Helpful waterproof sandals and swimwear if you want to wade under waterfall mist.",
    ],
    image: {
      src: "/images/tours/bali-waterfalls.webp",
      alt: "Tropical jungle waterfall cascading into a clear Bali pool",
      width: 960,
      height: 640,
    },
    gallery: [
      {
        src: "/images/tours/bali-waterfalls.webp",
        alt: "Tropical jungle waterfall cascading into a clear Bali pool",
        caption: "Shaded central Bali waterfall surrounded by palms",
        width: 960,
        height: 640,
      },
      {
        src: "/images/gallery/guest-2.webp",
        alt: "Carved sandstone gates and courtyards in Ubud, Bali",
        caption: "Traditional sandstone carving & Ubud architectural craft",
        width: 1000,
        height: 668,
      },
      {
        src: "/images/hero/ubud-terraces.webp",
        alt: "Green terraced rice paddies in Ubud countryside",
        caption: "Scenic countryside lanes around Ubud and Gianyar",
        width: 1200,
        height: 800,
      },
    ],
    itineraryStops: [
      {
        id: "half-stop-1",
        title: "Tegenungan or Kanto Lampo Waterfall",
        description:
          "Begin at an accessible Gianyar waterfall tucked inside a lush tropical ravine.",
        image: {
          src: "/images/tours/bali-waterfalls.webp",
          alt: "Forest waterfall in central Bali",
          width: 960,
          height: 640,
        },
      },
      {
        id: "half-stop-2",
        title: "Ubud Artisan Courtyard or Palace",
        description:
          "Drop into genuine woodcarving workshops or central Ubud's carved heritage courtyards.",
        image: {
          src: "/images/gallery/guest-2.webp",
          alt: "Traditional carved Ubud gate",
          width: 1000,
          height: 668,
        },
      },
      {
        id: "half-stop-3",
        title: "Quiet Valley Terrace Break",
        description:
          "Wrap up with an unhurried valley overlook or coffee stop before returning to your stay.",
        image: {
          src: "/images/hero/ubud-terraces.webp",
          alt: "Quiet terraced hillsides in Ubud",
          width: 1200,
          height: 800,
        },
      },
    ],
    customDestinationIds: ["dest-tegenungan", "dest-campuhan"],
    featured: false,
  },
  {
    id: "kintamani-volcano-springs",
    slug: "kintamani-volcano-views-and-besakih-mother-temple",
    title: "Kintamani Volcano Caldera & Besakih Temple",
    zone: "east",
    regionLabel: "Highlands & East Bali",
    durationType: "full",
    durationLabel: "Full-Day (about 9 to 10 hours)",
    shortDescription:
      "Breathe crisp highland air overlooking Mount Batur's black lava valley, then visit Bali's grand Mother Temple on the slopes of Mount Agung.",
    overview:
      "A cool highland journey combining Mount Batur crater panoramas at Kintamani with the sweeping stone stairways and shrines of Pura Besakih on Mount Agung's slopes.",
    highlights: [
      "Kintamani Mount Batur caldera viewpoint",
      "Penglipuran traditional bamboo-lined village",
      "Pura Besakih (Bali's Mother Temple)",
      "Tukad Cepung canyon waterfall option",
    ],
    included: [
      "Private air-conditioned Suzuki APV",
      "Wayan as English-speaking driver-guide",
      "Fuel & parking fees",
      "Bottled mineral water",
    ],
    excluded: [
      "Entrance tickets & Besakih temple shuttle",
      "Lunch overlooking Mount Batur",
      "Personal expenses",
    ],
    practicalNotes: [
      "Morning clouds gather around volcanic summits later in the day, making early departures clearer.",
      "Ceremony days at Pura Besakih are bustling and colorful; Wayan keeps your pickup smooth.",
      "All-in Besakih visitor tickets include official temple transport and licensed temple access.",
    ],
    image: {
      src: "/images/tours/ubud-sunrise.webp",
      alt: "Volcanic mountain peaks and misty valley in Kintamani, Bali",
      width: 960,
      height: 640,
    },
    gallery: [
      {
        src: "/images/tours/ubud-sunrise.webp",
        alt: "Volcanic mountain peaks and misty valley in Kintamani, Bali",
        caption: "Crater rim panorama across Lake Batur in Kintamani",
        width: 960,
        height: 640,
      },
      {
        src: "/images/gallery/guest-1.webp",
        alt: "Multi-tiered Hindu shrines at Pura Besakih on Mount Agung slopes",
        caption: "Pura Besakih stone courtyards beneath Mount Agung",
        width: 1000,
        height: 666,
      },
      {
        src: "/images/tours/bali-waterfalls.webp",
        alt: "Jungle canyon waterfall along central and east Bali return routes",
        caption: "Optional forest waterfall stop on the return drive",
        width: 960,
        height: 640,
      },
    ],
    itineraryStops: [
      {
        id: "kintamani-stop-1",
        title: "Kintamani Caldera & Mount Batur",
        description:
          "Take in cool crater air and sweeping views of Mount Batur and Lake Batur over morning coffee.",
        image: {
          src: "/images/tours/ubud-sunrise.webp",
          alt: "Lake Batur caldera view in Kintamani",
          width: 960,
          height: 640,
        },
      },
      {
        id: "kintamani-stop-2",
        title: "Pura Besakih (Mother Temple)",
        description:
          "Walk up the grand stepped terraces of Bali's largest temple complex along Mount Agung.",
        image: {
          src: "/images/gallery/guest-1.webp",
          alt: "Pura Besakih multi-tiered shrines in Bali",
          width: 1000,
          height: 666,
        },
      },
      {
        id: "kintamani-stop-3",
        title: "Optional Canyon Waterfall Stop",
        description:
          "Break up the return drive with a refreshing walk beside shaded jungle falls.",
        image: {
          src: "/images/tours/bali-waterfalls.webp",
          alt: "Jungle waterfall along the return drive",
          width: 960,
          height: 640,
        },
      },
    ],
    customDestinationIds: ["dest-kintamani", "dest-besakih"],
    featured: false,
  },
];

export function getTourBySlug(slug: string): TourPackage | undefined {
  return tourPackages.find((pkg) => pkg.slug === slug);
}
