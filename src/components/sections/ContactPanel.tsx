"use client";

import { ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/data/site-config";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SOCIAL_ENTRIES = [
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "googleMaps", label: "Google Maps Reviews" },
  { key: "tripadvisor", label: "TripAdvisor" },
] as const;

export function ContactPanel() {
  const activeSocials = SOCIAL_ENTRIES.map((s) => ({
    ...s,
    url: siteConfig.socials[s.key]?.trim() ?? "",
  })).filter((s) => s.url.length > 0);

  const directWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! 👋 I would like to ask about booking a private driver in Bali."
  );

  return (
    <div className="grid gap-6 md:grid-cols-2 pt-8">
      <Card tone="deep" className="p-6 sm:p-7 space-y-5">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-segara">
            Direct Contact
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Direct WhatsApp &amp; hours
          </h2>
        </div>

        <div className="space-y-2.5 text-sm text-ink-muted">
          <p className="flex items-start gap-2.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-segara"
              aria-hidden="true"
            />
            <span>
              Base location:{" "}
              <strong className="text-ink">{siteConfig.baseLocation}</strong>
            </span>
          </p>
          <p className="flex items-start gap-2.5">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-segara"
              aria-hidden="true"
            />
            <span>{siteConfig.operatingHours}</span>
          </p>
          <p>{siteConfig.responsePromise}</p>
        </div>

        <a
          href={directWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversion({
              contentName: "Contact Page Direct WhatsApp",
              category: "general_contact",
              method: "whatsapp",
            })
          }
          className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white hover:bg-whatsapp-dark hover:-translate-y-[1px] hover:shadow-md transition-[background-color,box-shadow,transform] duration-200"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Open WhatsApp Chat</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>

        {activeSocials.length > 0 ? (
          <div className="border-t border-border pt-4 space-y-2">
            <p className="text-xs font-semibold text-ink">
              Social &amp; review profiles
            </p>
            <div className="flex flex-wrap gap-4">
              {activeSocials.map((item) => (
                <a
                  key={item.key}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-segara underline underline-offset-4 hover:text-segara-dark"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </Card>

      <Card className="overflow-hidden flex flex-col">
        <div className="p-5 pb-3 flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">
              Based in Ubud, Bali
            </h2>
            <p className="text-xs text-ink-muted">
              Serving hotels and villas across all Bali regions
            </p>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Ubud,Bali,Indonesia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 px-2 text-xs font-semibold text-segara hover:underline underline-offset-4 shrink-0"
          >
            <span>Open in Maps</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <div className="relative h-64 w-full bg-paper-deep">
          <iframe
            title="Map of Ubud, Bali"
            src="https://www.google.com/maps?q=Ubud,Bali,Indonesia&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </Card>
    </div>
  );
}
