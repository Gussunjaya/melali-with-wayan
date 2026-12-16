"use client";

import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { guideFleet } from "@/data/guide-fleet";
import { siteConfig } from "@/data/site-config";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SOCIAL_LINKS = [
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "googleMaps", label: "Google Maps" },
  { key: "tripadvisor", label: "TripAdvisor" },
] as const;

export function Footer() {
  const activeSocials = SOCIAL_LINKS.map((item) => ({
    ...item,
    url: siteConfig.socials[item.key]?.trim() ?? "",
  })).filter((item) => item.url.length > 0);

  const directWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! I would like to ask about booking a private driver in Bali."
  );

  return (
    <footer className="bg-charcoal text-ivory border-t border-white/12">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-16 sm:py-6">
        <div className="grid gap-5 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4 space-y-2">
            <div className="flex items-center gap-3">
              <Image
                src="/images/brand/logo.webp"
                alt="Melali With Wayan mark"
                width={40}
                height={40}
                className="h-10 w-10 rounded-sm object-cover border border-white/20"
              />
              <div>
                <p className="font-display text-base font-semibold text-ivory leading-tight">
                  {siteConfig.brandName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-ivory/70">
                  {guideFleet.vehicle.model} Private Driver / {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-ivory/75">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-[#D68A6C]"
                aria-hidden="true"
              />
              <span>
                {siteConfig.baseLocation} / {siteConfig.operatingHours}
              </span>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="md:col-span-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-paper/85 md:justify-center"
          >
            <Link
              href="/tours"
              prefetch={false}
              className="inline-flex min-h-[36px] items-center hover:text-white underline-offset-4 hover:underline"
            >
              Tour Packages
            </Link>
            <Link
              href="/custom-tour"
              prefetch={false}
              className="inline-flex min-h-[36px] items-center hover:text-white underline-offset-4 hover:underline"
            >
              Custom Tour
            </Link>
            <Link
              href="/airport-transfer"
              prefetch={false}
              className="inline-flex min-h-[36px] items-center hover:text-white underline-offset-4 hover:underline"
            >
              Airport Transfer
            </Link>
            <Link
              href="/about"
              prefetch={false}
              className="inline-flex min-h-[36px] items-center hover:text-white underline-offset-4 hover:underline"
            >
              About Wayan
            </Link>
            <Link
              href="/contact"
              prefetch={false}
              className="inline-flex min-h-[36px] items-center hover:text-white underline-offset-4 hover:underline"
            >
              Contact &amp; FAQ
            </Link>
          </nav>

          <div className="md:col-span-3 flex flex-wrap items-center gap-3 md:justify-end">
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversion({
                  contentName: "Footer WhatsApp CTA",
                  category: "general_contact",
                  method: "whatsapp",
                })
              }
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-md bg-whatsapp px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-whatsapp-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Message Wayan</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {activeSocials.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {activeSocials.map((social) => (
                  <a
                    key={social.key}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-paper/85 underline underline-offset-4 hover:text-white"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-4 pt-3.5 border-t border-white/12 flex flex-col gap-1.5 text-[11px] text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. Ubud,
            Bali.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>Direct local service. No online payment, no booking fees.</p>
            <Link
              href="/photo-credits"
              prefetch={false}
              className="text-paper/75 hover:text-white underline underline-offset-4"
            >
              Photo credits
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
