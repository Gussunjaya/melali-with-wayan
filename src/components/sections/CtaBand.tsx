"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface CtaBandProps {
  title?: string;
  subtitle?: string;
}

export function CtaBand({
  title = "Ready to plan your Bali days with Wayan?",
  subtitle = "Send your dates or questions directly on WhatsApp. No prepayment required. Agree on the price and pay Wayan in cash or bank transfer.",
}: CtaBandProps) {
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! 👋 I would like to ask about availability and a quote for my trip in Bali."
  );

  return (
    <section className="bg-ink text-paper py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
          {title}
        </h2>
        <p className="mx-auto max-w-2xl text-base text-paper/80 leading-relaxed">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversion({
                contentName: "Bottom CTA Band WhatsApp",
                category: "general_contact",
                method: "whatsapp",
              })
            }
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-base font-semibold text-white hover:bg-whatsapp-dark transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            Message Wayan on WhatsApp
          </a>
          <Link
            href="/custom-tour"
            prefetch={false}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Design a Custom Tour
          </Link>
        </div>
      </div>
    </section>
  );
}
