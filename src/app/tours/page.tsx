import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { TourCatalog } from "@/components/sections/TourCatalog";
import { JsonLd } from "@/components/seo/JsonLd";
import { ViewContentTracker } from "@/components/tracking/ViewContentTracker";
import { tourPackages } from "@/data/tour-packages";
import { buildMetadata } from "@/lib/seo";
import { buildTouristTripSchema } from "@/lib/seo-schema";

export const metadata = buildMetadata({
  title: "Bali Private Tour Packages from Ubud | Melali With Wayan",
  description:
    "Browse private full-day and half-day Bali tours from Ubud across East Bali, Uluwatu, Bedugul, and Tanah Lot. Ask Wayan for a direct WhatsApp quote.",
  path: "/tours",
  image: "/images/destinations/tirta-empul.jpg",
});

export default function ToursPage() {
  return (
    <>
      <ViewContentTracker
        contentName="Bali Tour Packages"
        category="fixed_tour"
      />
      {tourPackages.map((pkg) => (
        <JsonLd key={pkg.id} data={buildTouristTripSchema(pkg)} />
      ))}
      <PageHero
        kicker="Private Bali Day Tours"
        title="Bali tour packages from Ubud"
        subtitle="Choose a regional route below and ask Wayan for a clear vehicle quote on WhatsApp. No hidden markups, flexible departure times, and zero rushed stops."
        metaItems={[
          "Private AC Suzuki APV",
          "Fuel & parking included",
          "Quote first on WhatsApp",
        ]}
        accentImage={{
          src: "/images/destinations/tirta-empul.webp",
          alt: "Holy spring stone pools at Tirta Empul in Ubud, Bali",
        }}
      />
      <TourCatalog />
      <CtaBand
        title="Want to combine stops from two different routes?"
        subtitle="Mix temples, rice terraces, waterfalls, and beaches into your own schedule with our Custom Tour Builder."
      />
    </>
  );
}
