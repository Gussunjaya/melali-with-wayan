import { Compass, PlaneLanding } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

export function QuickEntry() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            <Card tone="ink" className="flex flex-col justify-between p-7 sm:p-9 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-kamboja">
                  <Compass className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Have your own Bali wishlist?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-paper/80">
                  Use our Custom Tour Builder for a single day or multiple
                  consecutive days. Pick destinations across Ubud, East, South,
                  North, or West Bali and see instant route compatibility before
                  messaging Wayan.
                </p>
              </div>
              <div>
                <Link
                  href="/custom-tour"
                  prefetch={false}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-senja px-6 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-[#994414] transition-colors"
                >
                  Open Custom Tour Builder
                </Link>
              </div>
            </Card>

            <Card tone="deep" className="flex flex-col justify-between p-7 sm:p-9 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-segara/15 text-segara">
                  <PlaneLanding className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                  Landing at Ngurah Rai Airport (DPS)?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                  Book a calm, direct pickup or drop-off between DPS Airport and
                  Ubud, Seminyak, Canggu, Sanur, or Uluwatu. Share your flight
                  number and luggage count for an instant WhatsApp quote.
                </p>
              </div>
              <div>
                <Link
                  href="/airport-transfer"
                  prefetch={false}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-segara px-6 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-segara-dark transition-colors"
                >
                  Plan Airport Transfer
                </Link>
              </div>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
