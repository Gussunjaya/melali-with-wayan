"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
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
    <section className="bg-ink text-paper py-16 sm:py-22 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-kamboja" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-kamboja">
                Talk Directly With Wayan
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-white">
              {title}
            </h2>
            <p className="max-w-xl text-base text-paper/80 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:col-span-6 lg:justify-end gap-3">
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
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-whatsapp px-6 py-3 text-base font-semibold text-white hover:bg-whatsapp-dark transition-colors"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Message Wayan on WhatsApp</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <Link
              href="/custom-tour"
              prefetch={false}
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-md border border-white/30 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Design a Custom Tour
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
