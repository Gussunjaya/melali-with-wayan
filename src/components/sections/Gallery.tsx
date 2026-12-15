import Image from "next/image";
import { ClipReveal } from "@/components/ui/Reveal";
import { galleryImages } from "@/data/testimonials-gallery";

export function Gallery() {
  return (
    <section className="border-t border-border bg-paper-deep/45 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-segara" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-segara">
              Across Bali
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            Moments around the island
          </h2>
          <p className="text-base text-ink-muted">
            From early morning temple gates in Karangasem to quiet coastal
            sunsets in West and South Bali.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {galleryImages.map((item, idx) => {
            const isWide = idx === 0 || idx === 5;
            return (
              <ClipReveal
                key={item.id}
                delay={idx * 0.04}
                className={isWide ? "lg:col-span-6" : "lg:col-span-3"}
              >
                <figure className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface">
                  <div
                    className={`relative w-full overflow-hidden bg-paper-deep ${
                      isWide ? "aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes={
                        isWide
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 640px) 100vw, 25vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col justify-between p-4 space-y-1">
                    <p className="text-sm font-semibold text-ink leading-snug">
                      {item.caption}
                    </p>
                    <p className="text-xs text-ink-muted">{item.location}</p>
                  </figcaption>
                </figure>
              </ClipReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
