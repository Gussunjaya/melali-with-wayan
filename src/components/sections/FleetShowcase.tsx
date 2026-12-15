import { Check, Luggage, Users } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { guideFleet } from "@/data/guide-fleet";

export function FleetShowcase() {
  const { vehicle } = guideFleet;

  return (
    <section className="border-y border-border bg-paper-deep/45 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                Your ride: Wayan&apos;s personal {vehicle.model}
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                {vehicle.summary}
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <Card className="p-4 space-y-1">
                  <div className="flex items-center gap-2 text-segara">
                    <Users className="h-4 w-4" />
                    <span className="text-xs font-semibold">Day Tours</span>
                  </div>
                  <p className="text-sm font-semibold text-ink">
                    {vehicle.dayTourOptimalPax} to{" "}
                    {vehicle.dayTourMaxComfortPax} guests
                  </p>
                  <p className="text-xs text-ink-muted">
                    Comfortable cabin space without suitcases
                  </p>
                </Card>

                <Card className="p-4 space-y-1">
                  <div className="flex items-center gap-2 text-segara">
                    <Luggage className="h-4 w-4" />
                    <span className="text-xs font-semibold">
                      Airport Transfers
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-ink">
                    Up to {vehicle.airportTransferOptimalPax} guests + bags
                  </p>
                  <p className="text-xs text-ink-muted">
                    Rear fold space for standard suitcases
                  </p>
                </Card>
              </div>

              <ul className="grid gap-2 sm:grid-cols-2 pt-1">
                {vehicle.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-ink"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-segara" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-border bg-surface aspect-[16/10]">
                <Image
                  src={vehicle.photo.src}
                  alt={vehicle.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
