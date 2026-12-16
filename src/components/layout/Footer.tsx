"use client";

import { ArrowUpRight, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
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
    "Hi Wayan! 👋 I would like to ask about booking a private driver in Bali."
  );

  return (
    <footer className="bg-charcoal text-ivory border-t border-white/12">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 md:py-10">
        <div className="grid gap-6 md:gap-8 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <Image
                src="/images/brand/logo.webp"
                alt="Melali With Wayan mark"
                width={40}
                height={40}
                className="h-10 w-10 rounded-sm object-cover border border-white/20"
              />
              <div>
                <p className="font-display text-lg font-semibold text-ivory leading-tight">
                  {siteConfig.brandName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-ivory/75">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="max-w-md text-[13px] sm:text-sm leading-relaxed text-ivory/80">
              Personal, direct-booking private Bali driver and local guide based
              in Ubud, traveling in a clean, air-conditioned{" "}
              {guideFleet.vehicle.model} with zero agency middlemen.
            </p>
            <div className="space-y-2 border-t border-white/12 pt-3">
              <div className="flex items-start gap-2.5 text-[13px] sm:text-sm text-ivory/80">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D68A6C]"
                  aria-hidden="true"
                />
                <span>
                  {siteConfig.baseLocation} / {siteConfig.operatingHours}
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-[13px] sm:text-sm text-ivory/80">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A8B88E]"
                  aria-hidden="true"
                />
                <span>
                  Quote-based via WhatsApp. Flexible payment in cash (IDR or
                  foreign currency) or bank transfer as agreed with Wayan.
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="mb-3 text-xs uppercase tracking-[0.16em] font-semibold text-paper/65">
              Plan Your Ride
            </h2>
            <ul className="space-y-2 text-[13px] sm:text-sm text-paper/85">
              <li>
                <Link
                  href="/tours"
                  prefetch={false}
                  className="inline-flex py-0.5 items-center hover:text-white underline-offset-4 hover:underline"
                >
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/custom-tour"
                  prefetch={false}
                  className="inline-flex py-0.5 items-center hover:text-white underline-offset-4 hover:underline"
                >
                  Custom Tour Builder
                </Link>
              </li>
              <li>
                <Link
                  href="/airport-transfer"
                  prefetch={false}
                  className="inline-flex py-0.5 items-center hover:text-white underline-offset-4 hover:underline"
                >
                  Airport Transfer (DPS)
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  prefetch={false}
                  className="inline-flex py-0.5 items-center hover:text-white underline-offset-4 hover:underline"
                >
                  About Wayan &amp; Suzuki APV
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  prefetch={false}
                  className="inline-flex py-0.5 items-center hover:text-white underline-offset-4 hover:underline"
                >
                  Contact &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="mb-3 text-xs uppercase tracking-[0.16em] font-semibold text-paper/65">
              Talk Directly With Wayan
            </h2>
            <div className="space-y-3">
              <p className="text-[13px] sm:text-sm text-paper/80 leading-relaxed">
                {siteConfig.responsePromise}
              </p>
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
                className="group inline-flex min-h-[40px] items-center gap-2 rounded-md bg-whatsapp px-4 py-2 text-[13px] sm:text-sm font-semibold text-white hover:bg-whatsapp-dark transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message Wayan on WhatsApp</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {activeSocials.length > 0 ? (
                <div className="pt-1">
                  <p className="mb-1.5 text-xs font-medium text-paper/65">
                    Profiles &amp; Reviews
                  </p>
                  <div className="flex flex-wrap gap-3.5">
                    {activeSocials.map((social) => (
                      <a
                        key={social.key}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-paper/90 underline underline-offset-4 hover:text-white"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-7 pt-4 border-t border-white/12 flex flex-col gap-1.5 text-[11px] sm:text-xs text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. Ubud,
            Bali.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>Direct local service. No online checkout, no hidden agency fees.</p>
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
