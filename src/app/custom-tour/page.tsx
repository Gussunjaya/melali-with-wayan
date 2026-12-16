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
        kicker="Single-Day & Multi-Day"
        title="Custom Bali tour builder"
        subtitle="Pick your Bali wishlist across Ubud, Highlands, East, North, West, or South Bali. Check how smoothly your stops fit together, then send your plan to Wayan for a quote."
        metaItems={[
          "Single-day or multi-day",
          "Live Bali Route Zone check",
          "Pay Wayan directly in cash or transfer",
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
