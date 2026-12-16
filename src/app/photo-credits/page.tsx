import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { wikimediaPhotoCredits } from "@/data/photo-credits";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Destination Photo Credits | Melali With Wayan",
  description:
    "Photographer attributions and Creative Commons license links for Bali destination images used across Melali With Wayan.",
  path: "/photo-credits",
  image: "/images/destinations/tegallalang.webp",
});

export default function PhotoCreditsPage() {
  return (
    <section className="bg-ivory py-12 sm:py-18">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8">
        <div className="space-y-3 border-b border-border pb-6">
          <Link
            href="/tours"
            prefetch={false}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-forest hover:underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Bali tour packages</span>
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal">
            Destination Photo Credits
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
            Alongside our own Bali photography, selected landmark images are
            shared under Creative Commons licenses via Wikimedia Commons. Below
            is the source, photographer credit, and license for each file.
          </p>
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {wikimediaPhotoCredits.map((item) => (
            <li
              key={item.file}
              className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-0.5">
                <p className="font-display text-lg font-semibold text-charcoal">
                  {item.title}
                </p>
                <p className="text-xs sm:text-sm text-ink-muted">
                  Photo by {item.author} ({item.license}) / File: {item.file}
                </p>
              </div>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-xs sm:text-sm font-semibold text-forest hover:underline underline-offset-4"
              >
                <span>Wikimedia Commons source</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
