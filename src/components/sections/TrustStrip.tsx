import { CarFront, Handshake, MapPin, Wallet } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Handshake,
    title: "Direct With Wayan",
    detail: "Message the person driving you, with zero agency markups.",
  },
  {
    icon: MapPin,
    title: "Ubud-Based Local Sense",
    detail: "Practical route timing around Bali traffic and ceremonies.",
  },
  {
    icon: CarFront,
    title: "Private Suzuki APV",
    detail: "Clean, dual-AC cabin with bottled water and phone chargers.",
  },
  {
    icon: Wallet,
    title: "Flexible Off-Site Payment",
    detail: "Quote via WhatsApp; pay in cash (IDR/foreign) or bank transfer.",
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Why travelers choose Melali With Wayan"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-segara/10 text-segara">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-sm leading-snug text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
