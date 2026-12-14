import { Languages, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { guideFleet } from "@/data/guide-fleet";

export function WayanIntro() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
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

            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-semibold text-segara">
                <MapPin className="h-3.5 w-3.5" />
                <span>
                  {guideFleet.guideName} — {guideFleet.baseVillage}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-ink">
                A friendly local host on Bali&apos;s roads, not a dispatcher
              </h2>

              <div className="space-y-3 text-base leading-relaxed text-ink-muted">
                <p>{guideFleet.story[0]}</p>
                <p>{guideFleet.story[1]}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                  <Languages className="h-4 w-4 text-segara" />
                  <span>{guideFleet.languages.join(", ")}</span>
                </div>

                <Link
                  href="/about"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-5 py-2 text-sm font-semibold text-ink hover:bg-paper-deep transition-colors"
                >
                  Read Wayan&apos;s story &amp; car details
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
