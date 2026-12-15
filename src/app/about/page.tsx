import { ArrowUpRight, Languages, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { FleetShowcase } from "@/components/sections/FleetShowcase";
import { Gallery } from "@/components/sections/Gallery";
import { PageHero } from "@/components/sections/PageHero";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { ClipReveal } from "@/components/ui/Reveal";
import { guideFleet } from "@/data/guide-fleet";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Meet Wayan, Local Ubud Driver & Suzuki APV | Melali With Wayan",
  description:
    "Get to know Wayan, your English-speaking private driver based in Ubud, Bali, plus Suzuki APV comfort capacity for day tours and DPS airport transfers.",
  path: "/about",
  image: "/images/about/apv-placeholder.jpg",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker={guideFleet.baseVillage}
        title="Meet Wayan, your local Bali driver and guide"
        subtitle="When you book Melali With Wayan, you ride directly with the local host who plans your route, meets you at your lobby, and drives you safely around Bali."
        metaItems={[
          `${guideFleet.yearsExperience}+ years on Bali roads`,
          "Zero agency middlemen",
          "Personal Suzuki APV",
        ]}
        accentImage={{
          src: "/images/gallery/guest-2.webp",
          alt: "Morning views across Ubud hills and temples in Bali",
        }}
      />

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <ClipReveal>
                <figure className="overflow-hidden rounded-xl border border-border bg-surface">
                  <div className="relative aspect-[4/5] w-full bg-paper-deep">
                    <Image
                      src={guideFleet.portrait.src}
                      alt={guideFleet.portrait.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-ink-muted">
                    <span className="font-semibold text-ink">
                      {guideFleet.guideName}
                    </span>
                    <span>{guideFleet.roleTitle}</span>
                  </figcaption>
                </figure>
              </ClipReveal>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-5 text-xs sm:text-sm font-medium text-segara">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {guideFleet.baseVillage}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Languages className="h-4 w-4" aria-hidden="true" />
                  {guideFleet.languages.join(" / ")}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-ink">
                Personal Ubud hospitality from first WhatsApp message to
                drop-off
              </h2>

              <div className="space-y-3.5 text-base leading-relaxed text-ink-muted">
                {guideFleet.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  href="/tours"
                  prefetch={false}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-segara px-5 py-2.5 text-sm font-semibold text-white hover:bg-segara-dark transition-colors"
                >
                  <span>Explore Tour Packages</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/custom-tour"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper-deep transition-colors"
                >
                  Build a Custom Itinerary
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-6 border-t border-border pt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              Why travelers book directly with a local driver
            </h2>
            <div className="grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
              {guideFleet.directBenefits.map((benefit, idx) => (
                <div
                  key={benefit.title}
                  className="space-y-2 border-b border-border/70 pb-6"
                >
                  <span className="block font-display text-xs font-semibold tracking-[0.16em] text-segara">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {benefit.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FleetShowcase />
      <Gallery />
      <TestimonialGrid
        title="Traveler stories"
        subtitle="Notes from travelers who rode with Wayan around the island."
      />
      <CtaBand />
    </>
  );
}
