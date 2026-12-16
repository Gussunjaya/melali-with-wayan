import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function QuickEntry() {
  return (
    <section className="bg-ivory py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-8 border-y border-border py-8 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-border">
            <div className="flex flex-col justify-between gap-5 lg:col-span-7 lg:pr-10">
              <div className="space-y-2.5">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-charcoal">
                  Have your own Bali wishlist?
                </h2>
                <p className="max-w-lg text-sm sm:text-base leading-relaxed text-ink-muted">
                  Use our Custom Tour Builder for a single day or 2 to 14
                  consecutive days across Ubud, East, South, North, or West Bali
                  before messaging Wayan.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/custom-tour"
                  prefetch={false}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-terracotta px-5 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-terracotta-dark hover:-translate-y-[1px] transition-[background-color,transform] duration-200"
                >
                  <span>Open Custom Tour Builder</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <span className="text-xs text-ink-muted">
                  Live Bali route zone check included
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 border-t border-border pt-7 lg:border-t-0 lg:pt-0 lg:col-span-5 lg:pl-10">
              <div className="space-y-2.5">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-charcoal">
                  Landing at Ngurah Rai Airport (DPS)?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                  Book a direct pickup or drop-off between DPS Airport and Ubud,
                  Seminyak, Canggu, Sanur, or Uluwatu with honest luggage
                  capacity advice.
                </p>
              </div>
              <div>
                <Link
                  href="/airport-transfer"
                  prefetch={false}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-forest px-5 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-forest-dark hover:-translate-y-[1px] transition-[background-color,transform] duration-200"
                >
                  <span>Plan Airport Transfer</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
