import { CtaBand } from "@/components/sections/CtaBand";
import { FeaturedTours } from "@/components/sections/FeaturedTours";
import { FleetShowcase } from "@/components/sections/FleetShowcase";
import { Hero } from "@/components/sections/Hero";
import { IslandShowcase } from "@/components/sections/IslandShowcase";
import { QuickEntry } from "@/components/sections/QuickEntry";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WayanIntro } from "@/components/sections/WayanIntro";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Ubud Private Driver & Bali Tour Guide | Melali With Wayan",
  description:
    "Explore Bali directly with Wayan, an Ubud-based private driver and tour guide in a clean AC Suzuki APV. Request custom quotes and airport transfers on WhatsApp.",
  path: "/",
  image: "/images/hero/ubud-terraces.jpg",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <WayanIntro />
      <FeaturedTours />
      <IslandShowcase />
      <QuickEntry />
      <FleetShowcase />
      <TestimonialGrid
        limit={3}
        title="What guests enjoy about traveling with Wayan"
        subtitle="Notes from travelers who rode with Wayan across Bali."
      />
      <CtaBand />
    </>
  );
}
