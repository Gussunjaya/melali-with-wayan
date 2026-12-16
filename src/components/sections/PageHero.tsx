import Image from "next/image";

export interface PageHeroProps {
  title: string;
  subtitle: string;
  /** Kept optional for backwards caller compatibility; omitted from visual chrome. */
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
  metaItems = [],
  accentImage,
}: PageHeroProps) {
  return (
    <section data-page-hero className="border-b border-border bg-linen/55">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-7 pb-6 sm:pt-12 sm:pb-10">
        <div
          className={
            accentImage
              ? "grid gap-8 lg:grid-cols-12 lg:items-center"
              : "max-w-3xl"
          }
        >
          <div className={accentImage ? "lg:col-span-8 space-y-3" : "space-y-3.5"}>
            <h1 className="font-display text-[1.85rem] sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.08] tracking-[-0.025em] text-charcoal">
              {title}
            </h1>

            <p className="max-w-2xl text-sm sm:text-lg leading-relaxed text-ink-muted">
              {subtitle}
            </p>
          </div>

          {accentImage ? (
            <div className="hidden lg:block lg:col-span-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-surface">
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
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-x-6 gap-y-1.5 border-t border-border pt-3.5 sm:pt-4 text-xs sm:text-sm font-medium text-charcoal">
            {metaItems.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 bg-olive/80"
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
