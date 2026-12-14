import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { absoluteUrl } from "./seo-schema";

export interface RouteMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  image = "/images/hero/ubud-terraces.jpg",
}: RouteMetadataInput): Metadata {
  const canonicalPath = path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.brandName,
      title,
      description,
      url: absoluteUrl(canonicalPath),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 800,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
