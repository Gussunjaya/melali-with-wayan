import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { TourCatalog } from "@/components/sections/TourCatalog";

export default function ToursPage() {
  return (
    <>
      <PageHero
        badge="Private Bali Day Tours"
        title="Bali tour packages from Ubud"
        subtitle="Choose a regional route below and ask Wayan for a tailored vehicle quote on WhatsApp—no hidden markups, flexible departure times, and zero rushed stops."
        trustChips={[
          "Private AC Suzuki APV",
          "Fuel & parking included",
          "Quote first on WhatsApp",
        ]}
      />
      <TourCatalog />
      <CtaBand
        title="Want to combine stops from two different routes?"
        subtitle="Mix temples, rice terraces, waterfalls, and beaches into your own schedule with our Custom Tour Builder."
      />
    </>
  );
}
