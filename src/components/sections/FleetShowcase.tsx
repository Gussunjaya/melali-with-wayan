"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Check, Luggage, Users } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ClipReveal } from "@/components/ui/Reveal";
import { guideFleet } from "@/data/guide-fleet";

type FleetMode = "tours" | "airport";

export function FleetShowcase() {
  const { vehicle } = guideFleet;
  const [mode, setMode] = useState<FleetMode>("tours");
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-ivory py-12 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal">
                Your ride: Wayan&apos;s personal {vehicle.model}
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                {vehicle.summary}
              </p>
            </div>

            <div className="rounded-md border border-border bg-surface p-4 sm:p-5 space-y-4">
              <div
                role="tablist"
                aria-label="Suzuki APV capacity guide"
                className="grid grid-cols-2 gap-1.5 rounded-md bg-linen p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "tours"}
                  onClick={() => setMode("tours")}
                  className="relative flex min-h-[44px] items-center justify-center gap-2 rounded-sm px-3 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  {mode === "tours" ? (
                    <m.span
                      layoutId="fleet-mode-tab"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-forest"
                    />
                  ) : null}
                  <Users
                    className={`relative z-10 h-4 w-4 ${
                      mode === "tours" ? "text-white" : "text-ink-muted"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`relative z-10 ${
                      mode === "tours" ? "text-white" : "text-charcoal"
                    }`}
                  >
                    Day Tours
                  </span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "airport"}
                  onClick={() => setMode("airport")}
                  className="relative flex min-h-[44px] items-center justify-center gap-2 rounded-sm px-3 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  {mode === "airport" ? (
                    <m.span
                      layoutId="fleet-mode-tab"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-forest"
                    />
                  ) : null}
                  <Luggage
                    className={`relative z-10 h-4 w-4 ${
                      mode === "airport" ? "text-white" : "text-ink-muted"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`relative z-10 ${
                      mode === "airport" ? "text-white" : "text-charcoal"
                    }`}
                  >
                    Airport Runs
                  </span>
                </button>
              </div>

              <AnimatePresence initial={false} mode="wait">
                {mode === "tours" ? (
                  <m.div
                    key="tours"
                    initial={{ opacity: 0, y: prefersReduced ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: prefersReduced ? 0 : -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-1 pt-1"
                  >
                    <p className="font-display text-lg font-semibold text-charcoal">
                      Comfortable for {vehicle.dayTourOptimalPax} to{" "}
                      {vehicle.dayTourMaxComfortPax} guests
                    </p>
                    <p className="text-sm text-ink-muted">
                      Full rear bench open without suitcases, dual-zone front
                      and rear AC, and room to stretch out between Bali stops.
                    </p>
                  </m.div>
                ) : (
                  <m.div
                    key="airport"
                    initial={{ opacity: 0, y: prefersReduced ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: prefersReduced ? 0 : -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-1 pt-1"
                  >
                    <p className="font-display text-lg font-semibold text-charcoal">
                      Ideal for up to {vehicle.airportTransferOptimalPax} guests
                      plus suitcases
                    </p>
                    <p className="text-sm text-ink-muted">
                      Rear seats fold cleanly for standard luggage. Traveling
                      with 5+ guests or surfboards? Check space honestly with
                      Wayan on WhatsApp first.
                    </p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <ul className="grid gap-x-6 gap-y-2.5 border-t border-border pt-4 sm:grid-cols-2">
              {vehicle.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-sm text-charcoal"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:order-first">
            <ClipReveal>
              <figure className="space-y-2.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-linen">
                  <Image
                    src={vehicle.photo.src}
                    alt={vehicle.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between text-xs text-ink-muted">
                  <span className="font-semibold text-charcoal">
                    {vehicle.model}
                  </span>
                  <span>Non-smoking cabin / Cold water &amp; USB charging</span>
                </figcaption>
              </figure>
              {vehicle.gallery && vehicle.gallery.length > 0 ? (
                <div
                  className={`mt-3 grid gap-2.5 ${
                    vehicle.gallery.length === 2 ? "grid-cols-2" : "grid-cols-3"
                  }`}
                >
                  {vehicle.gallery.slice(0, 3).map((item) => (
                    <figure
                      key={item.image.src}
                      className="overflow-hidden rounded-sm border border-border bg-surface"
                    >
                      <div className="relative aspect-[4/3] w-full bg-linen">
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          sizes={
                            vehicle.gallery?.length === 2
                              ? "(max-width: 1024px) 50vw, 25vw"
                              : "(max-width: 1024px) 33vw, 16vw"
                          }
                          className="object-cover object-top"
                        />
                      </div>
                      <figcaption className="px-2 py-1 text-[11px] font-medium text-ink-muted truncate">
                        {item.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
