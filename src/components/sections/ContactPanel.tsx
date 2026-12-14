"use client";

import { Clock, ExternalLink, MapPin, MessageCircle } from "lucide-react";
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
      <Card tone="deep" className="p-6 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Direct WhatsApp &amp; hours
        </h2>

        <div className="space-y-2.5 text-sm text-ink-muted">
          <p className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-segara" />
            <span>
              Base location:{" "}
              <strong className="text-ink">{siteConfig.baseLocation}</strong>
            </span>
          </p>
          <p className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-segara" />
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
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white hover:bg-whatsapp-dark transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          Open WhatsApp Chat
        </a>

        {activeSocials.length > 0 ? (
          <div className="border-t border-border pt-4 space-y-2">
            <p className="text-xs font-semibold text-ink">
              Social &amp; review profiles
            </p>
            <div className="flex flex-wrap gap-2">
              {activeSocials.map((item) => (
                <a
                  key={item.key}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-paper"
                >
                  <span>{item.label}</span>
                  <ExternalLink className="h-3 w-3" />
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
            className="inline-flex items-center gap-1 text-xs font-semibold text-segara hover:underline shrink-0"
          >
            Open in Maps
            <ExternalLink className="h-3.5 w-3.5" />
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
