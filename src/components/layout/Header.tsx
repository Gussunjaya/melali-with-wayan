"use client";

import { Menu, MessageCircle } from "lucide-react";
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

  const directWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! 👋 I would like to ask about booking a private driver in Bali."
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            prefetch={false}
            className="flex items-center gap-3 min-w-0 shrink-0 group"
          >
            <Image
              src="/images/brand/logo.jpeg"
              alt="Melali With Wayan logo"
              width={44}
              height={44}
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-full object-cover border border-border shadow-xs"
            />
            <div className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-semibold text-ink tracking-tight">
                {siteConfig.brandName}
              </span>
              <span className="hidden sm:block text-xs text-ink-muted">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-segara/12 text-segara font-semibold"
                      : "text-ink hover:bg-paper-deep"
                  )}
                >
                  {link.label}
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
              className="hidden sm:inline-flex min-h-[42px] items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white hover:bg-whatsapp-dark transition-colors shadow-xs"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Wayan</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink hover:bg-paper-deep cursor-pointer"
            >
              <Menu className="h-5 w-5" />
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
