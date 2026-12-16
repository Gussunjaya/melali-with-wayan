import type { MetadataRoute } from "next";
import { tourPackages } from "@/data/tour-packages";
import { absoluteUrl } from "@/lib/seo-schema";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/tours/", priority: 0.9 },
  { path: "/custom-tour/", priority: 0.9 },
  { path: "/airport-transfer/", priority: 0.9 },
  { path: "/about/", priority: 0.7 },
  { path: "/contact/", priority: 0.8 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-16T00:00:00Z");
  const tourRoutes = tourPackages.map((pkg) => ({
    url: absoluteUrl(`/tours/${pkg.slug}/`),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...STATIC_ROUTES.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route.priority,
    })),
    ...tourRoutes,
  ];
}
