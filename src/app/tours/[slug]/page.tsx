import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { TourDetailContent } from "@/components/sections/TourDetailContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { ViewContentTracker } from "@/components/tracking/ViewContentTracker";
import {
  OLD_TOUR_SLUG_REDIRECTS,
  tourPackages,
} from "@/data/tour-packages";
import { ZONE_LABELS } from "@/lib/route-zones";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, buildTouristTripSchema } from "@/lib/seo-schema";

export function generateStaticParams(): { slug: string }[] {
  const current = tourPackages.map((pkg) => ({ slug: pkg.slug }));
  const legacy = Object.keys(OLD_TOUR_SLUG_REDIRECTS).map((slug) => ({
    slug,
  }));
  return [...current, ...legacy];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const redirectTarget = OLD_TOUR_SLUG_REDIRECTS[slug];
  if (redirectTarget) {
    const targetTour = tourPackages.find((p) => p.slug === redirectTarget);
    return buildMetadata({
      title: targetTour
        ? `${targetTour.title} | Melali With Wayan`
        : "Bali Tour Package | Melali With Wayan",
      description:
        targetTour?.summary ??
        "Private Bali day tour and sunrise adventure from Ubud with Wayan.",
      path: `/tours/${redirectTarget}`,
      image: targetTour?.images[0] ?? "/images/destinations/tegallalang.webp",
    });
  }

  const tour = tourPackages.find((p) => p.slug === slug);
  if (!tour) {
    return buildMetadata({
      title: "Tour Not Found | Melali With Wayan",
      description: "Browse private Bali tour packages with Wayan in Ubud.",
      path: "/tours",
    });
  }

  return buildMetadata({
    title: `${tour.title} | Melali With Wayan`,
    description: `${tour.summary} (${ZONE_LABELS[tour.region]}, ${tour.durationLabel}).`,
    path: `/tours/${tour.slug}`,
    image: tour.images[0],
  });
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const redirectTarget = OLD_TOUR_SLUG_REDIRECTS[slug];

  if (redirectTarget) {
    const targetPath = `/tours/${redirectTarget}/`;
    const canonical = absoluteUrl(targetPath);
    return (
      <>
        <meta httpEquiv="refresh" content={`0;url=${targetPath}`} />
        <section className="bg-ivory py-16 sm:py-24">
          <div className="mx-auto max-w-2xl px-5 sm:px-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-forest">
              Updated Tour Link
            </p>
            <h1 className="font-display text-3xl font-semibold text-charcoal">
              This route has moved to a newer tour page
            </h1>
            <p className="text-sm sm:text-base text-ink-muted">
              You are being redirected to the updated tour itinerary and
              WhatsApp quote details.
            </p>
            <Link
              href={targetPath}
              prefetch={false}
              className="inline-flex min-h-[44px] items-center rounded-md bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-dark transition-colors"
            >
              Continue to updated tour
            </Link>
            <p className="text-xs text-ink-muted">Canonical URL: {canonical}</p>
          </div>
        </section>
      </>
    );
  }

  const tour = tourPackages.find((p) => p.slug === slug);
  if (!tour) {
    notFound();
  }

  return (
    <>
      <ViewContentTracker contentName={tour.title} category="fixed_tour" />
      <JsonLd data={buildTouristTripSchema(tour)} />

      <section className="bg-ivory py-8 sm:py-14">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-6">
          <div>
            <Link
              href="/tours"
              prefetch={false}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-forest hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All {tourPackages.length} Bali tours</span>
            </Link>
          </div>

          <TourDetailContent tour={tour} variant="page" />
        </div>
      </section>

      <CtaBand
        title="Want to adjust stops along this route?"
        subtitle="Open the Custom Tour Builder with these stops or message Wayan directly on WhatsApp for pickup advice."
      />
    </>
  );
}
