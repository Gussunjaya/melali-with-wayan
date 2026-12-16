import { siteConfig } from "@/data/site-config";
import type { FaqItem, TourPackage } from "@/data/types";

const DEFAULT_SITE_URL = "https://melaliwithwayan.com";

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = envUrl && envUrl.length > 0 ? envUrl : DEFAULT_SITE_URL;
  return base.replace(/\/+$/, "");
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function buildLocalBusinessSchema(): Record<string, unknown> {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  const sameAs = Object.values(siteConfig.socials).filter(
    (v): v is string => typeof v === "string" && v.trim().length > 0
  );

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    name: siteConfig.brandName,
    description:
      "Personal Ubud-based private Bali driver and local tour guide service led by Wayan in a clean, air-conditioned Suzuki APV.",
    url: getSiteUrl(),
    telephone: `+${digits}`,
    image: absoluteUrl("/images/hero/ubud-terraces.jpg"),
    areaServed: "Bali",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ubud",
      addressRegion: "Bali",
      addressCountry: "ID",
    },
  };

  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

export function buildTouristTripSchema(pkg: TourPackage): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.summary,
    image: absoluteUrl(pkg.images[0] ?? "/images/hero/ubud-terraces.webp"),
    touristType: "International travelers visiting Bali",
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.brandName,
      areaServed: "Bali",
    },
    itinerary: pkg.stops.map((item) => ({
      "@type": "TouristAttraction",
      name: item,
    })),
  };
}

export function buildFaqSchema(items: FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
