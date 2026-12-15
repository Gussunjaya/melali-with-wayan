import { Check, Clock, Luggage, ShieldCheck } from "lucide-react";
import { AirportTransferForm } from "@/components/interactive/AirportTransferForm";
import { PageHero } from "@/components/sections/PageHero";
import { ViewContentTracker } from "@/components/tracking/ViewContentTracker";
import { Card } from "@/components/ui/Card";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Bali Airport Transfer (DPS), Private Pickup & Drop-off | Melali With Wayan",
  description:
    "Reliable private Bali airport pickup and drop-off at Ngurah Rai (DPS) to Ubud, Seminyak, Canggu, and Uluwatu in a clean AC Suzuki APV. Request a WhatsApp quote.",
  path: "/airport-transfer",
  image: "/images/about/apv-placeholder.jpg",
});

const MEET_STEPS = [
  {
    icon: Clock,
    title: "Share your flight number",
    description:
      "Wayan monitors Ngurah Rai (DPS) arrival updates and adjusts pickup timing if your flight lands early or late.",
  },
  {
    icon: ShieldCheck,
    title: "Meet at Arrivals with a name sign",
    description:
      "Walk past the taxi touts to the Arrivals pickup hall. Wayan waits with a clear name sign and sends a quick WhatsApp message once you land.",
  },
  {
    icon: Luggage,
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
        badge="Ngurah Rai Airport (DPS)"
        title="Private Bali airport pickup & drop-off"
        subtitle="Start or end your Bali trip calmly with a direct private transfer between DPS Airport and Ubud, Seminyak, Canggu, Sanur, or Uluwatu."
        trustChips={[
          "Direct meet & greet",
          "Flight delay tracking",
          "Quote agreed on WhatsApp",
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12">
          <AirportTransferForm />

          <div className="grid gap-5 md:grid-cols-3 pt-4">
            {MEET_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <Card key={step.title} tone="deep" className="p-6 space-y-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-segara/12 text-segara">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-lg font-semibold text-ink">
                    {step.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </Card>
              );
            })}
          </div>

          <Card tone="paper" className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-lg font-semibold text-ink">
                Included in every DPS transfer
              </p>
              <p className="text-sm text-ink-muted">
                Private Suzuki APV, fuel, Bali Mandara toll road if needed,
                airport parking fee, and cold drinking water.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-segara/30 bg-segara/10 px-4 py-2 text-xs font-semibold text-segara shrink-0">
              <Check className="h-4 w-4" />
              No prepayment needed
            </span>
          </Card>
        </div>
      </section>
    </>
  );
}
