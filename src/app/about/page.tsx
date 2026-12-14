import { Check, Languages, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { FleetShowcase } from "@/components/sections/FleetShowcase";
import { Gallery } from "@/components/sections/Gallery";
import { PageHero } from "@/components/sections/PageHero";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { Card } from "@/components/ui/Card";
import { guideFleet } from "@/data/guide-fleet";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Meet Wayan — Local Ubud Driver & Suzuki APV | Melali With Wayan",
  description:
    "Get to know Wayan, your English-speaking private driver based in Ubud, Bali, plus Suzuki APV comfort capacity for day tours and DPS airport transfers.",
  path: "/about",
  image: "/images/about/apv-placeholder.jpg",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge={`Based in ${guideFleet.baseVillage}`}
        title="Meet Wayan—your local Bali driver and guide"
        subtitle="When you book Melali With Wayan, you ride directly with the local host who plans your route, meets you at your lobby, and drives you safely around Bali."
        trustChips={[
          `${guideFleet.yearsExperience}+ years on Bali roads`,
          "Zero agency middlemen",
          "Personal Suzuki APV",
        ]}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-border bg-paper-deep aspect-[4/3]">
                <Image
                  src={guideFleet.portrait.src}
                  alt={guideFleet.portrait.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-medium text-segara">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {guideFleet.baseVillage}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Languages className="h-4 w-4" />
                  {guideFleet.languages.join(", ")}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                Personal Ubud hospitality from first WhatsApp message to drop-off
              </h2>

              <div className="space-y-3 text-base leading-relaxed text-ink-muted">
                {guideFleet.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/tours"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center rounded-full bg-segara px-5 py-2.5 text-sm font-semibold text-white hover:bg-segara-dark transition-colors"
                >
                  Explore Tour Packages
                </Link>
                <Link
                  href="/custom-tour"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper-deep transition-colors"
                >
                  Build a Custom Itinerary
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              Why travelers book directly with a local driver
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {guideFleet.directBenefits.map((benefit) => (
                <Card key={benefit.title} className="p-6 space-y-2">
                  <div className="flex items-center gap-2 text-segara">
                    <Check className="h-4 w-4 shrink-0" />
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {benefit.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                    {benefit.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FleetShowcase />
      <Gallery />
      <TestimonialGrid
        title="Traveler stories"
        subtitle="Sample guest reviews formatted for launch—ready to be replaced with verified guest feedback."
      />
      <CtaBand />
    </>
  );
}
