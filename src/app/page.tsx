import { CtaBand } from "@/components/sections/CtaBand";
import { FeaturedTours } from "@/components/sections/FeaturedTours";
import { FleetShowcase } from "@/components/sections/FleetShowcase";
import { Hero } from "@/components/sections/Hero";
import { IslandShowcase } from "@/components/sections/IslandShowcase";
import { QuickEntry } from "@/components/sections/QuickEntry";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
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
      <WayanIntro />
      <FeaturedTours />
      <QuickEntry />
      <IslandShowcase />
      <FleetShowcase />
      <TestimonialGrid limit={3} />
      <CtaBand />
    </>
  );
}
