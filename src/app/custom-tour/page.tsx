import { CustomTourBuilder } from "@/components/interactive/CustomTourBuilder";
import { PageHero } from "@/components/sections/PageHero";

export default function CustomTourPage() {
  return (
    <>
      <PageHero
        badge="Single-Day & Multi-Day"
        title="Custom Bali tour builder"
        subtitle="Pick your Bali wishlist across Ubud, South, East, North, or West Bali. Check how smoothly your stops fit together, then send your plan to Wayan for a quote."
        trustChips={[
          "Single-day or multi-day",
          "Live Bali Route Zone check",
          "Pay Wayan directly in cash or transfer",
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <CustomTourBuilder />
        </div>
      </section>
    </>
  );
}
