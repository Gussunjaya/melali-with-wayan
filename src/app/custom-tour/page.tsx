import { CustomTourBuilder } from "@/components/interactive/CustomTourBuilder";
import { PageHero } from "@/components/sections/PageHero";
import { ViewContentTracker } from "@/components/tracking/ViewContentTracker";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Custom Bali Day Tour Builder | Melali With Wayan",
  description:
    "Plan your own single-day or multi-day Bali tour across Ubud, Highlands, East, North, West, and South Bali with live route zone advice and instant WhatsApp quote requests.",
  path: "/custom-tour",
  image: "/images/destinations/jatiluwih.webp",
});

export default function CustomTourPage() {
  return (
    <>
      <ViewContentTracker
        contentName="Custom Bali Tour Builder"
        category="custom_tour"
      />
      <PageHero
        kicker="1 Day or Multi-Day"
        title="Custom Bali tour builder"
        subtitle="Choose the places you want to visit across Ubud, Highlands, East, North, West, or South Bali. Check if your stops fit in one day, then send your plan to Wayan on WhatsApp."
        metaItems={[
          "1 day or 2 to 14 days",
          "Live Bali region check",
          "Pay Wayan cash or transfer",
        ]}
      />

      <section className="pt-6 pb-24 sm:pt-12 sm:pb-24 lg:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <CustomTourBuilder />
        </div>
      </section>
    </>
  );
}
