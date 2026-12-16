const TRUST_ITEMS = [
  {
    title: "Direct With Wayan",
    detail: "Message the person driving you, with zero commission agents.",
  },
  {
    title: "Ubud Route Sense",
    detail:
      "Practical timing around Bali traffic, sunrise gates, and temple ceremonies.",
  },
  {
    title: "Private Suzuki APV",
    detail:
      "Clean, dual-AC cabin with bottled water and USB charging onboard.",
  },
  {
    title: "Pay Directly Off-Site",
    detail:
      "Agree on your quote on WhatsApp, then pay in cash or bank transfer.",
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Why travelers choose Melali With Wayan"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {TRUST_ITEMS.map((item, idx) => (
            <div
              key={item.title}
              className={`py-4 sm:py-6 ${
                idx === 0
                  ? "lg:pr-6"
                  : idx === TRUST_ITEMS.length - 1
                  ? "lg:pl-6"
                  : "lg:px-6"
              } ${idx % 2 === 0 ? "sm:pr-6 lg:pr-6" : "sm:pl-6 lg:pl-6"}`}
            >
              <h2 className="font-display text-base font-semibold text-charcoal">
                {item.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-ink-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-3 border-t border-border py-4 text-xs sm:grid-cols-2 sm:items-center sm:gap-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-charcoal">
            <span className="font-semibold uppercase tracking-[0.14em] text-forest">
              3-Step Booking
            </span>
            <span className="text-ink-muted">
              01 Pick route / 02 Get WhatsApp quote / 03 Pay cash or transfer
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:justify-end text-charcoal">
            <span className="font-semibold uppercase tracking-[0.14em] text-forest">
              Free Hotel Pickup
            </span>
            <span className="text-ink-muted">
              Ubud, Canggu, Seminyak, Kuta, Sanur, Nusa Dua, Uluwatu &amp; DPS
              Airport
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
