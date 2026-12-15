"use client";

import { Compass, MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! 👋 I would like to ask about booking a private Bali tour or driver."
  );

  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/ubud-terraces.jpg"
          alt="Terraced green rice fields and palm trees in Ubud, Bali"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(21,37,56,0.45) 0%, rgba(21,37,56,0.72) 55%, rgba(21,37,56,0.9) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-ink/55 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-paper backdrop-blur-xs">
            <MapPin className="h-4 w-4 text-kamboja" />
            <span>Based in {siteConfig.baseLocation}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-[-0.02em] text-white">
            Explore Bali at your own pace with a trusted Ubud local driver
          </h1>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-paper/90">
            Book directly with Wayan. No agencies, no rushed souvenir stops, and
            no hidden markups. Travel island-wide in a clean, air-conditioned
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
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-whatsapp-dark transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              Chat With Wayan on WhatsApp
            </a>

            <Link
              href="/custom-tour"
              prefetch={false}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-xs hover:bg-white/20 transition-colors"
            >
              <Compass className="h-5 w-5 text-kamboja" />
              Build Your Custom Tour
            </Link>
          </div>

          <p className="text-xs sm:text-sm text-paper/80">
            Quote-based directly on WhatsApp. Flexible payment in cash (IDR or
            foreign currency) or bank transfer after we agree.
          </p>
        </div>
      </div>
    </section>
  );
}
