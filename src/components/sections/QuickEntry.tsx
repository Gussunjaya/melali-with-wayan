import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

export function QuickEntry() {
  return (
    <section className="py-11 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12">
            <Card
              tone="ink"
              className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7 space-y-6 sm:space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-kamboja" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-kamboja">
                    01 / Build Your Own Route
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-tight text-white">
                  Have your own Bali wishlist?
                </h2>
                <p className="max-w-lg text-sm sm:text-base leading-relaxed text-paper/80">
                  Use our Custom Tour Builder for a single day or multiple
                  consecutive days. Pick destinations across Ubud, East, South,
                  North, or West Bali and check route flow before messaging
                  Wayan.
                </p>
              </div>
              <div className="border-t border-white/15 pt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-paper/65">
                  Single-day or 2 to 14 consecutive days
                </span>
                <Link
                  href="/custom-tour"
                  prefetch={false}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-senja px-6 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-[#933F12] hover:-translate-y-[1px] hover:shadow-md transition-[background-color,box-shadow,transform] duration-200"
                >
                  <span>Open Custom Tour Builder</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Card>

            <Card
              tone="deep"
              className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-segara" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-segara">
                    02 / DPS Airport Runs
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-ink">
                  Landing at Ngurah Rai Airport (DPS)?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                  Book a calm, direct pickup or drop-off between DPS Airport and
                  Ubud, Seminyak, Canggu, Sanur, or Uluwatu. Share your flight
                  number and bag count for a clear WhatsApp quote.
                </p>
              </div>
              <div className="border-t border-border pt-6">
                <Link
                  href="/airport-transfer"
                  prefetch={false}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-segara px-6 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-segara-dark hover:-translate-y-[1px] hover:shadow-md transition-[background-color,box-shadow,transform] duration-200"
                >
                  <span>Plan Airport Transfer</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
