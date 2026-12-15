import Image from "next/image";

export interface PageHeroProps {
  title: string;
  subtitle: string;
  kicker?: string;
  metaItems?: string[];
  accentImage?: {
    src: string;
    alt: string;
  };
}

export function PageHero({
  title,
  subtitle,
  kicker,
  metaItems = [],
  accentImage,
}: PageHeroProps) {
  return (
    <section className="border-b border-border bg-paper-deep/55">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-6 pb-5 sm:pt-11 sm:pb-10">
        <div
          className={
            accentImage
              ? "grid gap-8 lg:grid-cols-12 lg:items-center"
              : "max-w-3xl"
          }
        >
          <div className={accentImage ? "lg:col-span-8 space-y-3" : "space-y-3.5"}>
            {kicker ? (
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-segara" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-segara">
                  {kicker}
                </span>
              </div>
            ) : null}

            <h1 className="font-display text-[1.75rem] sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
              {title}
            </h1>

            <p className="max-w-2xl text-sm sm:text-lg leading-relaxed text-ink-muted">
              {subtitle}
            </p>
          </div>

          {accentImage ? (
            <div className="hidden lg:block lg:col-span-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface shadow-[0_10px_28px_-10px_rgba(18,33,48,0.1)]">
                <Image
                  src={accentImage.src}
                  alt={accentImage.alt}
                  fill
                  priority
                  sizes="360px"
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}
        </div>

        {metaItems.length > 0 ? (
          <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-border pt-3 sm:pt-4 text-xs sm:text-sm font-medium text-ink">
            {metaItems.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 bg-segara/65"
                />
                <span>{item}</span>
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
