import { ArrowUpRight, Languages } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { guideFleet } from "@/data/guide-fleet";

export function WayanIntro() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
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
                  <span>{guideFleet.baseVillage}</span>
                </figcaption>
              </figure>
            </ClipReveal>
          </div>

          <Reveal className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-senja" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-segara">
                Local Host / {guideFleet.yearsExperience}+ Years Driving Bali
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
              A friendly local host on Bali&apos;s roads, not a dispatcher
            </h2>

            <blockquote className="border-l-2 border-segara pl-4 font-display text-lg sm:text-xl italic leading-relaxed text-ink">
              &ldquo;When you message Melali With Wayan, you talk directly with
              me. Same person on WhatsApp, same person waiting at your hotel
              lobby.&rdquo;
            </blockquote>

            <div className="space-y-3.5 text-base leading-relaxed text-ink-muted">
              <p>{guideFleet.story[0]}</p>
              <p>{guideFleet.story[1]}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                <Languages className="h-4 w-4 text-segara" aria-hidden="true" />
                <span>{guideFleet.languages.join(" / ")}</span>
              </div>

              <Link
                href="/about"
                prefetch={false}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper-deep hover:border-ink/30 transition-colors"
              >
                <span>Read Wayan&apos;s story &amp; car details</span>
                <ArrowUpRight
                  className="h-4 w-4 text-segara transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
