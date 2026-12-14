import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { galleryImages } from "@/data/testimonials-gallery";

export function Gallery() {
  return (
    <section className="border-t border-border bg-paper-deep/45 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl space-y-2 mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            Moments around the island
          </h2>
          <p className="text-base text-ink-muted">
            From early morning temple gates in Karangasem to quiet coastal
            sunsets in West and South Bali.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_8px_28px_-8px_rgba(21,37,56,0.08)]">
                <div className="relative aspect-[3/2] w-full bg-paper-deep">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4 space-y-0.5">
                  <p className="text-sm font-semibold text-ink">
                    {item.caption}
                  </p>
                  <p className="text-xs text-ink-muted">{item.location}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
