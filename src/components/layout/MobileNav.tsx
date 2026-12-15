"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { siteConfig } from "@/data/site-config";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface NavLink {
  href: string;
  label: string;
}

export interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  links: readonly NavLink[];
}

export function MobileNav({ open, onClose, links }: MobileNavProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const directWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! 👋 I found Melali With Wayan online and would like to ask about a private driver in Bali."
  );

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/60 backdrop-blur-xs"
          />

          <motion.nav
            initial={{ x: prefersReduced ? 0 : "100%", opacity: prefersReduced ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: prefersReduced ? 0 : "100%", opacity: prefersReduced ? 0 : 1 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-border bg-paper p-6 shadow-2xl overscroll-contain"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <span className="block font-display text-lg font-semibold text-ink">
                    {siteConfig.brandName}
                  </span>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    {siteConfig.tagline}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-ink hover:bg-paper-deep cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-4 divide-y divide-border/70">
                {links.map((item, idx) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={prefersReduced ? false : { opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: prefersReduced ? 0 : 0.04 + idx * 0.035,
                        duration: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        prefetch={false}
                        onClick={onClose}
                        className={`flex min-h-[48px] items-center justify-between px-2 text-base font-medium transition-colors ${
                          active
                            ? "text-segara font-semibold"
                            : "text-ink hover:text-segara"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span className="text-[11px] uppercase tracking-[0.14em] text-segara">
                            Here
                          </span>
                        ) : null}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              <p className="text-xs text-ink-muted">
                {siteConfig.baseLocation} / {siteConfig.operatingHours}
              </p>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackConversion({
                    contentName: "Mobile Drawer WhatsApp",
                    category: "general_contact",
                    method: "whatsapp",
                  });
                  onClose();
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-3 text-sm font-semibold text-white hover:bg-whatsapp-dark transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat with Wayan on WhatsApp
              </a>
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
