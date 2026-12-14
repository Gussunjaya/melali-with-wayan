import { CtaBand } from "@/components/sections/CtaBand";
import { FeaturedTours } from "@/components/sections/FeaturedTours";
import { FleetShowcase } from "@/components/sections/FleetShowcase";
import { Hero } from "@/components/sections/Hero";
import { QuickEntry } from "@/components/sections/QuickEntry";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WayanIntro } from "@/components/sections/WayanIntro";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <WayanIntro />
      <FeaturedTours />
      <QuickEntry />
      <FleetShowcase />
      <TestimonialGrid
        limit={3}
        title="What guests enjoy about traveling with Wayan"
        subtitle="Sample guest reviews—replace with verified reviews from Wayan's travelers."
      />
      <CtaBand />
    </>
  );
}
