import { ArrowUpRight, Languages } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { guideFleet } from "@/data/guide-fleet";

export function WayanIntro() {
  const hasVerifiedPortrait = Boolean(guideFleet.portrait);
  const introImage = guideFleet.portrait ?? guideFleet.editorialScene;

  return (
    <section className="bg-ivory py-12 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-9 sm:space-y-11">
        <div className="grid gap-7 sm:gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <ClipReveal>
              <figure className="space-y-2.5">
                <div className="relative aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden rounded-md border border-border bg-linen">
                  <Image
                    src={introImage.src}
                    alt={introImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className={
                      hasVerifiedPortrait
                        ? "object-cover object-top"
                        : "object-cover object-center"
                    }
                  />
                </div>
                <figcaption className="flex items-center justify-between text-xs text-ink-muted">
                  <span className="font-semibold text-charcoal">
                    {hasVerifiedPortrait
                      ? guideFleet.guideName
                      : "Ubud & Central Bali"}
                  </span>
                  <span>
                    {hasVerifiedPortrait
                      ? guideFleet.baseVillage
                      : `${guideFleet.yearsExperience}+ years on Bali roads`}
                  </span>
                </figcaption>
              </figure>
            </ClipReveal>
          </div>

          <Reveal className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal">
              A friendly local host on Bali&apos;s roads, not a dispatcher
            </h2>

            <blockquote className="border-l-2 border-forest pl-4 font-display text-lg sm:text-xl italic leading-relaxed text-charcoal">
              &ldquo;When you message Melali With Wayan, you talk directly with
              me. Same person on WhatsApp, same person waiting at your hotel
              lobby.&rdquo;
            </blockquote>

            <div className="max-w-[65ch] space-y-3 text-base leading-relaxed text-ink-muted">
              <p>{guideFleet.story[0]}</p>
              <p>{guideFleet.story[1]}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-charcoal">
                <Languages className="h-4 w-4 text-forest" aria-hidden="true" />
                <span>{guideFleet.languages.join(" / ")}</span>
              </div>

              <Link
                href="/about"
                prefetch={false}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-charcoal hover:bg-linen hover:border-charcoal/35 transition-colors"
              >
                <span>Read Wayan&apos;s story &amp; car details</span>
                <ArrowUpRight
                  className="h-4 w-4 text-forest transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-3 border-t border-border pt-5 text-xs sm:grid-cols-2 sm:items-center sm:gap-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-charcoal">
            <span className="font-semibold uppercase tracking-[0.14em] text-forest">
              Direct Booking
            </span>
            <span className="text-ink-muted">
              Pick route, ask Wayan for a quote on WhatsApp, then pay cash or
              transfer
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:justify-end text-charcoal">
            <span className="font-semibold uppercase tracking-[0.14em] text-forest">
              Free Hotel Pickup
            </span>
            <span className="text-ink-muted">
              Ubud, Canggu, Seminyak, Kuta, Sanur, Nusa Dua, Uluwatu &amp; DPS
              Airport
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
