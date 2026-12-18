"use client";

import { ArrowUpRight, Compass, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LineReveal, ParallaxImage } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site-config";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const HERO_LINES = [
  "See Bali at your own pace",
  "with a trusted Ubud local driver",
] as const;

export function Hero() {
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! 👋 I would like to ask about booking a private Bali tour or driver."
  );

  return (
    <section
      data-hero-wa
      className="relative flex min-h-[76vh] sm:min-h-[86vh] flex-col justify-end overflow-hidden bg-charcoal text-ivory"
    >
      <ParallaxImage className="absolute inset-0" offset={32}>
        <Image
          src="/images/hero/ubud-terraces.webp"
          alt="Terraced green rice fields and palm trees in Ubud, Bali"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </ParallaxImage>

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(30,33,30,0.18) 0%, rgba(30,33,30,0.62) 48%, rgba(30,33,30,0.94) 100%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-end px-5 sm:px-8 pt-24 sm:pt-32 pb-7 sm:pb-10 space-y-8 sm:space-y-10">
        <div className="max-w-3xl space-y-5">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.15rem] font-semibold leading-[1.04] tracking-[-0.025em] text-white">
            <LineReveal lines={HERO_LINES} />
          </h1>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-ivory/90">
            Skip tourist traps and middlemen. Ride straight with Wayan in a
            cool, private Suzuki APV with honest local tips and pay only after
            your trip.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversion({
                  contentName: "Home Hero WhatsApp CTA",
                  category: "general_contact",
                  method: "whatsapp",
                })
              }
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md bg-whatsapp px-6 py-3 text-base font-semibold text-white hover:bg-whatsapp-dark hover:-translate-y-[1px] transition-[background-color,transform] duration-200"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Chat With Wayan on WhatsApp</span>
              <ArrowUpRight
                className="h-4 w-4 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <Link
              href="/custom-tour"
              prefetch={false}
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-white/40 bg-charcoal/55 px-6 py-3 text-base font-semibold text-white hover:bg-white/15 hover:-translate-y-[1px] transition-[background-color,border-color,transform] duration-200"
            >
              <Compass
                className="h-5 w-5 text-[#C3D1A8] transition-transform duration-300 group-hover:rotate-12"
                aria-hidden="true"
              />
              <span>Build Your Custom Tour</span>
            </Link>
          </div>
        </div>

        <div className="grid gap-4 border-t border-white/20 pt-4 sm:pt-5 text-xs sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="uppercase tracking-[0.14em] text-ivory/65">Private Car</p>
            <p className="mt-0.5 font-medium text-ivory/95">
              Clean Suzuki APV, cold AC &amp; free water
            </p>
          </div>
          <div>
            <p className="uppercase tracking-[0.14em] text-ivory/65">No Deposit</p>
            <p className="mt-0.5 font-medium text-ivory/95">
              Ask Wayan for a quote on WhatsApp first
            </p>
          </div>
          <div>
            <p className="uppercase tracking-[0.14em] text-ivory/65">Flexible Pay</p>
            <p className="mt-0.5 font-medium text-ivory/95">
              Pay cash or bank transfer after your ride
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
