"use client";

import { AnimatePresence, motion } from "framer-motion";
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
          className="fixed inset-0 z-50 md:hidden"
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
            className="fixed inset-0 bg-ink/55 backdrop-blur-xs"
          />

          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-paper p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-display text-lg font-semibold text-ink">
                  {siteConfig.brandName}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-paper-deep cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-5 space-y-1.5">
                {links.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        prefetch={false}
                        onClick={onClose}
                        className={`flex min-h-[46px] items-center rounded-xl px-3.5 text-base font-medium transition-colors ${
                          active
                            ? "bg-segara text-white"
                            : "text-ink hover:bg-paper-deep"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              <p className="text-xs text-ink-muted">
                {siteConfig.baseLocation} · {siteConfig.operatingHours}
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
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white hover:bg-whatsapp-dark"
              >
                <MessageCircle className="h-4 w-4" />
                Chat with Wayan on WhatsApp
              </a>
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
