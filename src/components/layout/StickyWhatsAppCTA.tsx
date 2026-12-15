"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site-config";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useSubmitZoneVisible } from "./useSubmitZoneVisible";

const FORM_HEAVY_PREFIXES = [
  "/custom-tour",
  "/airport-transfer",
  "/contact",
];

export function StickyWhatsAppCTA() {
  const pathname = usePathname();
  const obstructed = useSubmitZoneVisible();
  const prefersReduced = useReducedMotion();

  const isFormPage = FORM_HEAVY_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );
  const shouldShow = !isFormPage && !obstructed;

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! 👋 I am browsing Melali With Wayan and would like to ask about a trip in Bali."
  );

  return (
    <AnimatePresence>
      {shouldShow ? (
        <motion.div
          initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 z-30 md:hidden pb-[env(safe-area-inset-bottom)]"
          data-sticky-wa
        >
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversion({
                contentName: "Sticky Mobile WhatsApp CTA",
                category: "general_contact",
                method: "whatsapp",
              })
            }
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/20 bg-whatsapp px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(18,33,48,0.45)] hover:bg-whatsapp-dark transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat With Wayan</span>
          </a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
