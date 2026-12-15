"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
    <section className="border-y border-border bg-paper-deep/45 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-segara" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-segara">
                  The Car / Clean &amp; Private
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                Your ride: Wayan&apos;s personal {vehicle.model}
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                {vehicle.summary}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface p-4 sm:p-5 space-y-4">
              <div
                role="tablist"
                aria-label="Suzuki APV capacity guide"
                className="grid grid-cols-2 gap-1.5 rounded-lg bg-paper-deep p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "tours"}
                  onClick={() => setMode("tours")}
                  className="relative flex min-h-[40px] items-center justify-center gap-2 rounded-md px-3 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  {mode === "tours" ? (
                    <motion.span
                      layoutId="fleet-mode-tab"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-segara shadow-xs"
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
                      mode === "tours" ? "text-white" : "text-ink"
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
                  className="relative flex min-h-[40px] items-center justify-center gap-2 rounded-md px-3 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  {mode === "airport" ? (
                    <motion.span
                      layoutId="fleet-mode-tab"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-segara shadow-xs"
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
                      mode === "airport" ? "text-white" : "text-ink"
                    }`}
                  >
                    Airport Runs
                  </span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {mode === "tours" ? (
                  <motion.div
                    key="tours"
                    initial={{ opacity: 0, y: prefersReduced ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: prefersReduced ? 0 : -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-1 pt-1"
                  >
                    <p className="font-display text-lg font-semibold text-ink">
                      Comfortable for {vehicle.dayTourOptimalPax} to{" "}
                      {vehicle.dayTourMaxComfortPax} guests
                    </p>
                    <p className="text-sm text-ink-muted">
                      Full rear bench open without suitcases, dual-zone front
                      and rear AC, and room to stretch out between Bali stops.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="airport"
                    initial={{ opacity: 0, y: prefersReduced ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: prefersReduced ? 0 : -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-1 pt-1"
                  >
                    <p className="font-display text-lg font-semibold text-ink">
                      Ideal for up to {vehicle.airportTransferOptimalPax} guests
                      plus suitcases
                    </p>
                    <p className="text-sm text-ink-muted">
                      Rear seats fold cleanly for standard luggage. Traveling
                      with 5+ guests or surfboards? Check space honestly with
                      Wayan on WhatsApp first.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <ul className="grid gap-x-6 gap-y-2.5 border-t border-border pt-4 sm:grid-cols-2">
              {vehicle.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-sm text-ink"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-segara"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <ClipReveal>
              <figure className="overflow-hidden rounded-xl border border-border bg-surface">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={vehicle.photo.src}
                    alt={vehicle.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-ink-muted">
                  <span className="font-semibold text-ink">
                    {vehicle.model}
                  </span>
                  <span>Non-smoking cabin / Cold water &amp; USB charging</span>
                </figcaption>
              </figure>
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
