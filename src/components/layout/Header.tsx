"use client";

import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/cn";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { MobileNav, type NavLink } from "./MobileNav";

const NAV_LINKS: readonly NavLink[] = [
  { href: "/tours", label: "Tour Packages" },
  { href: "/custom-tour", label: "Custom Tour" },
  { href: "/airport-transfer", label: "Airport Transfer" },
  { href: "/about", label: "About Wayan" },
  { href: "/contact", label: "Contact & FAQ" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 16;
    if (next !== scrolled) setScrolled(next);
  });

  const directWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! 👋 I would like to ask about booking a private driver in Bali."
  );

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-colors duration-200",
          scrolled
            ? "border-border bg-ivory/96 backdrop-blur-xs"
            : "border-border/80 bg-ivory/94 backdrop-blur-xs"
        )}
      >
        <div className="mx-auto flex h-16 sm:h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            prefetch={false}
            className="flex items-center gap-3 min-w-0 shrink-0 group"
          >
            <Image
              src="/images/brand/logo.webp"
              alt="Melali With Wayan logo"
              width={44}
              height={44}
              priority
              fetchPriority="high"
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-sm object-cover border border-border transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-semibold text-charcoal tracking-tight">
                {siteConfig.brandName}
              </span>
              <span className="hidden sm:block text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className={cn(
                    "group relative inline-flex min-h-[44px] items-center py-2 text-sm font-medium transition-colors",
                    active ? "text-forest font-semibold" : "text-charcoal hover:text-forest"
                  )}
                >
                  <span>{link.label}</span>
                  {active ? (
                    <m.span
                      layoutId="header-active-indicator"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-forest"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] origin-left scale-x-0 bg-charcoal/35 transition-transform duration-200 group-hover:scale-x-100"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversion({
                  contentName: "Header WhatsApp CTA",
                  category: "general_contact",
                  method: "whatsapp",
                })
              }
              className="group hidden sm:inline-flex min-h-[42px] items-center gap-2 rounded-md bg-whatsapp px-4 py-2 text-sm font-semibold text-white hover:bg-whatsapp-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp Wayan</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-ink hover:bg-paper-deep cursor-pointer transition-colors"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={[{ href: "/", label: "Home" }, ...NAV_LINKS]}
      />
    </>
  );
}
