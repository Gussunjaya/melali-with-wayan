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
        <JsonLd key={pkg.slug} data={buildTouristTripSchema(pkg)} />
      ))}
      <PageHero
        kicker="Private Bali Tours"
        title="Bali tour packages from Ubud"
        subtitle="Pick a route below and ask Wayan for a clear car price on WhatsApp. Flexible start times, zero rushed stops, and no hidden fees."
        metaItems={[
          "Private AC Suzuki APV",
          "Petrol & parking included",
          "Price first on WhatsApp",
        ]}
        accentImage={{
          src: "/images/destinations/jatiluwih.webp",
          alt: "Wide green UNESCO rice terraces in Bali",
        }}
      />
      <TourCatalog />
      <CtaBand
        title="Want to mix places from two different tours?"
        subtitle="Pick your own temples, waterfalls, rice fields, and beaches in our Custom Tour Builder."
      />
    </>
  );
}
