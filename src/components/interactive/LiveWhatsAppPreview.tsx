"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCheck } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site-config";

export interface LiveWhatsAppPreviewProps {
  message: string;
  label?: string;
}

export function LiveWhatsAppPreview({
  message,
  label = "Live WhatsApp message preview",
}: LiveWhatsAppPreviewProps) {
  const prefersReduced = useReducedMotion();
  const isFirstRender = useRef(true);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      setPulseKey((k) => k + 1);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [message]);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_10px_30px_-10px_rgba(18,33,48,0.08)]">
      <div className="flex items-center justify-between gap-3 bg-[#104441] px-4 py-3 text-white">
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src="/images/brand/logo.webp"
            alt="Wayan avatar"
            width={36}
            height={36}
            className="h-9 w-9 rounded-md object-cover border border-white/25"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              Wayan / {siteConfig.brandName}
            </p>
            <p className="text-xs text-white/80">
              Replies personally on WhatsApp
            </p>
          </div>
        </div>
        {pulseKey > 0 ? (
          <motion.span
            key={pulseKey}
            initial={{ opacity: 0.95 }}
            animate={{ opacity: 0.45 }}
            transition={{ duration: 0.9 }}
            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-kamboja shrink-0"
          >
            Synced
          </motion.span>
        ) : null}
      </div>

      <div className="bg-paper-deep/85 p-4 sm:p-5">
        <p className="mb-2 text-xs font-medium text-ink-muted">{label}</p>
        <motion.div
          key={prefersReduced ? "static" : pulseKey}
          initial={
            prefersReduced || pulseKey === 0
              ? false
              : { borderColor: "#165A56", backgroundColor: "#DCF3E6" }
          }
          animate={{ borderColor: "#BFE3CC", backgroundColor: "#E7F7EE" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          className="ml-auto max-w-[95%] rounded-xl rounded-tr-xs border border-[#BFE3CC] bg-[#E7F7EE] px-4 py-3 text-sm leading-relaxed text-ink shadow-xs"
        >
          <pre className="whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed text-ink">
            {message}
          </pre>
          <div className="mt-1.5 flex items-center justify-end gap-1 text-[11px] text-ink-muted">
            <span>Draft</span>
            <CheckCheck className="h-3.5 w-3.5 text-segara" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
