import Image from "next/image";
import { ClipReveal } from "@/components/ui/Reveal";
import { galleryImages, tripVideoClips } from "@/data/testimonials-gallery";

export function Gallery() {
  return (
    <section className="border-t border-border bg-linen/45 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal">
            Real moments with Wayan&apos;s guests
          </h2>
          <p className="text-base text-ink-muted">
            Genuine photos from past private day tours, airport pickups, sunrise
            jeeps, and coastal trips around Bali.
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
                <figure className="group space-y-2.5">
                  <div
                    className={`relative w-full overflow-hidden rounded-md border border-border bg-surface ${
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
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="space-y-0.5">
                    <p className="text-sm font-semibold text-charcoal leading-snug">
                      {item.caption}
                    </p>
                    <p className="text-xs text-ink-muted">{item.location}</p>
                  </figcaption>
                </figure>
              </ClipReveal>
            );
          })}
        </div>

        {tripVideoClips.length > 0 ? (
          <div className="border-t border-border pt-10 space-y-5">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal">
                Short clips from Bali trips
              </h3>
              <p className="text-sm text-ink-muted">
                Tap play to watch quick real moments captured on the road with
                guests.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {tripVideoClips.map((clip) => (
                <figure key={clip.id} className="space-y-2">
                  <div className="overflow-hidden rounded-md border border-border bg-charcoal">
                    <video
                      src={clip.src}
                      poster={clip.poster}
                      controls
                      playsInline
                      preload="none"
                      aria-label={clip.caption}
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                  <figcaption className="space-y-0.5">
                    <p className="text-sm font-semibold text-charcoal">
                      {clip.title}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {clip.location} / {clip.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
