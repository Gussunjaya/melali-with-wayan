import { Anchor, MapPin } from "lucide-react";
import { AirportTransferForm } from "@/components/interactive/AirportTransferForm";
import { PageHero } from "@/components/sections/PageHero";
import { ViewContentTracker } from "@/components/tracking/ViewContentTracker";
import {
  AIRPORT_BALI_AREAS,
  AIRPORT_HARBOR_ISLANDS,
} from "@/data/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Bali Airport & Point-to-Point Drop-Off Transfers | Melali With Wayan",
  description:
    "Private Bali airport transfers at Ngurah Rai (DPS) and point-to-point drop-offs between hotels, villas, harbors, and any Bali destination in a clean AC Suzuki APV.",
  path: "/airport-transfer",
  image: "/images/about/apv-placeholder.webp",
});

const MEET_STEPS = [
  {
    label: "Step 1",
    title: "Share your flight number",
    description:
      "Wayan monitors Ngurah Rai (DPS) arrival updates and adjusts pickup timing if your flight lands early or late.",
  },
  {
    label: "Step 2",
    title: "Meet at Arrivals with a name sign",
    description:
      "Walk past the taxi touts to the Arrivals pickup hall. Wayan waits with a clear name sign and sends a quick WhatsApp message once you land.",
  },
  {
    label: "Step 3",
    title: "Honest Suzuki APV luggage fit",
    description:
      "Up to 4 passengers with standard suitcases ride comfortably. Larger groups get an upfront space check before booking.",
  },
] as const;

export default function AirportTransferPage() {
  return (
    <>
      <ViewContentTracker
        contentName="Bali Airport Transfer (DPS)"
        category="airport_transfer"
      />
      <PageHero
        kicker="Bali Airport (DPS) & Anywhere in Bali"
        title="Airport &amp; private Bali drop-off transfers"
        subtitle="Book a direct private ride between DPS Airport, any Bali hotel or villa, boat harbors, beaches, or restaurants with clear luggage advice."
        metaItems={[
          "Airport, hotel, harbor & villa",
          "Flight delay check",
          "Clear price on WhatsApp",
        ]}
        accentImage={{
          src: "/images/about/apv-placeholder.webp",
          alt: "Clean air-conditioned Suzuki APV private transfer car in Bali",
        }}
      />

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-14">
          <AirportTransferForm />

          <div className="border-t border-border pt-12 space-y-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                Areas &amp; harbor connections covered
              </h2>
              <p className="text-sm sm:text-base text-ink-muted">
                Private rides between Bali Airport (DPS), hotels and villas across
                Bali, and boat harbors. Ask Wayan on WhatsApp for a route price.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8 rounded-md border border-border bg-surface p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Bali areas ({AIRPORT_BALI_AREAS.length})</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {AIRPORT_BALI_AREAS.map((area) => (
                    <li
                      key={area}
                      className="rounded-sm border border-border bg-ivory px-3 py-1.5 text-xs sm:text-sm font-medium text-charcoal"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 rounded-md border border-border bg-linen/65 p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                  <Anchor className="h-4 w-4" aria-hidden="true" />
                  <span>Harbor pick-ups &amp; drop-offs</span>
                </div>
                <ul className="space-y-2 text-sm font-medium text-charcoal">
                  {AIRPORT_HARBOR_ISLANDS.map((island) => (
                    <li
                      key={island}
                      className="flex items-center justify-between rounded-sm border border-border bg-ivory px-3 py-2"
                    >
                      <span>{island}</span>
                      <span className="text-xs text-ink-muted">Harbor boat</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-12 space-y-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              How your Ngurah Rai (DPS) pickup works
            </h2>
            <div className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
              {MEET_STEPS.map((step, idx) => (
                <div
                  key={step.title}
                  className={`py-6 ${
                    idx === 0
                      ? "md:pr-7"
                      : idx === MEET_STEPS.length - 1
                        ? "md:pl-7"
                        : "md:px-7"
                  } space-y-2`}
                >
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-segara">
                    {step.label}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-md border border-border bg-linen/65 p-6">
            <div className="space-y-1">
              <p className="font-display text-lg font-semibold text-ink">
                Included in every DPS transfer
              </p>
              <p className="text-sm text-ink-muted">
                Private Suzuki APV, fuel, Bali Mandara toll road if needed,
                airport parking fee, and cold drinking water.
              </p>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-segara shrink-0">
              No prepayment needed
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
