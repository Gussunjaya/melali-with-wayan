"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { trackConversion } from "@/lib/meta-pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useSubmitZoneVisible } from "./useSubmitZoneVisible";

export function StickyWhatsAppCTA() {
  const submitZoneVisible = useSubmitZoneVisible();

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Wayan! 👋 I am browsing Melali With Wayan and would like to ask about a trip in Bali."
  );

  return (
    <AnimatePresence>
      {!submitZoneVisible ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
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
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-paper hover:bg-whatsapp-dark"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat With Wayan</span>
          </a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
