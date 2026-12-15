import type { Metadata } from "next";
import { ArrowUpRight, Compass, Home, MessageCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "This page could not be found on Melali With Wayan. Return home, browse Bali private tour packages, or message Wayan on WhatsApp.",
};

export default function NotFound() {
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! I landed on a broken link and would like to ask about booking a private Bali tour or driver."
  );

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8">
        <div className="space-y-4 border-b border-border pb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-segara">
            404 / Off the Map
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
            This Bali road doesn&apos;t lead anywhere
          </h1>
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-ink-muted">
            The page you opened may have moved or typed differently. Pick one of
            our main routes below, or message Wayan directly on WhatsApp and
            ask about your dates.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href="/"
            prefetch={false}
            className="group flex min-h-[54px] items-center justify-between rounded-lg border border-border bg-surface px-5 py-3.5 text-sm font-semibold text-ink hover:bg-paper-deep hover:border-ink/30 hover:-translate-y-[1px] hover:shadow-sm transition-[background-color,border-color,box-shadow,transform] duration-200"
          >
            <span className="inline-flex items-center gap-2.5">
              <Home className="h-4 w-4 text-segara" aria-hidden="true" />
              <span>Return to Home</span>
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/tours"
            prefetch={false}
            className="group flex min-h-[54px] items-center justify-between rounded-lg border border-border bg-surface px-5 py-3.5 text-sm font-semibold text-ink hover:bg-paper-deep hover:border-ink/30 hover:-translate-y-[1px] hover:shadow-sm transition-[background-color,border-color,box-shadow,transform] duration-200"
          >
            <span className="inline-flex items-center gap-2.5">
              <Compass className="h-4 w-4 text-segara" aria-hidden="true" />
              <span>Browse Tour Packages</span>
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/custom-tour"
            prefetch={false}
            className="group flex min-h-[54px] items-center justify-between rounded-lg border border-border bg-surface px-5 py-3.5 text-sm font-semibold text-ink hover:bg-paper-deep hover:border-ink/30 hover:-translate-y-[1px] hover:shadow-sm transition-[background-color,border-color,box-shadow,transform] duration-200"
          >
            <span>Open Custom Tour Builder</span>
            <ArrowUpRight
              className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[54px] items-center justify-between rounded-lg bg-whatsapp px-5 py-3.5 text-sm font-semibold text-white hover:bg-whatsapp-dark hover:-translate-y-[1px] hover:shadow-md transition-[background-color,box-shadow,transform] duration-200"
          >
            <span className="inline-flex items-center gap-2.5">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Message Wayan on WhatsApp</span>
            </span>
            <ArrowUpRight
              className="h-4 w-4 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
