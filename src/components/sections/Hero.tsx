"use client";

import { ArrowUpRight, Compass, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LineReveal, ParallaxImage } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site-config";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const HERO_LINES = [
  "Explore Bali at your own pace",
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
      className="relative flex min-h-[78vh] sm:min-h-[84vh] flex-col justify-between overflow-hidden bg-ink text-paper"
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
            "linear-gradient(180deg, rgba(18,33,48,0.46) 0%, rgba(18,33,48,0.68) 50%, rgba(18,33,48,0.94) 100%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 sm:px-8 pt-14 sm:pt-20 pb-8 sm:pb-10">
        <div className="max-w-3xl space-y-6 my-auto py-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-kamboja" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/85">
              {siteConfig.baseLocation} / Private Driver &amp; Guide
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-semibold leading-[1.06] tracking-[-0.025em] text-white">
            <LineReveal lines={HERO_LINES} />
          </h1>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-paper/90">
            Book directly with Wayan. No agencies, no rushed souvenir stops, and
            no hidden markups. Ride island-wide in a clean, air-conditioned
            Suzuki APV with honest route advice on WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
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
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md bg-whatsapp px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-whatsapp-dark hover:-translate-y-[1px] hover:shadow-lg transition-[background-color,box-shadow,transform] duration-200"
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
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-white/35 bg-ink/45 px-6 py-3 text-base font-semibold text-white backdrop-blur-xs hover:bg-white/15 hover:-translate-y-[1px] hover:shadow-md transition-[background-color,border-color,box-shadow,transform] duration-200"
            >
              <Compass
                className="h-5 w-5 text-kamboja transition-transform duration-300 group-hover:rotate-12"
                aria-hidden="true"
              />
              <span>Build Your Custom Tour</span>
            </Link>
          </div>
        </div>

        <div className="grid gap-4 border-t border-white/18 pt-5 text-xs sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="uppercase tracking-[0.14em] text-paper/60">Vehicle</p>
            <p className="mt-0.5 font-medium text-paper/95">
              Private Suzuki APV, dual AC &amp; cold water
            </p>
          </div>
          <div>
            <p className="uppercase tracking-[0.14em] text-paper/60">Booking</p>
            <p className="mt-0.5 font-medium text-paper/95">
              Direct WhatsApp quote before you commit
            </p>
          </div>
          <div>
            <p className="uppercase tracking-[0.14em] text-paper/60">Payment</p>
            <p className="mt-0.5 font-medium text-paper/95">
              Cash (IDR or foreign) or bank transfer after chat
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
