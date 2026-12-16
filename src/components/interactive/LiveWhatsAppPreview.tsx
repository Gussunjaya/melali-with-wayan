"use client";

import { m, useReducedMotion } from "framer-motion";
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
    <div className="overflow-hidden rounded-md border border-border bg-surface">
      <div className="flex items-center justify-between gap-3 bg-forest px-4 py-3 text-white">
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src="/images/brand/logo.webp"
            alt="Wayan avatar"
            width={36}
            height={36}
            className="h-9 w-9 rounded-sm object-cover border border-white/25"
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
          <m.span
            key={pulseKey}
            initial={{ opacity: 0.95 }}
            animate={{ opacity: 0.55 }}
            transition={{ duration: 0.9 }}
            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C3D1A8] shrink-0"
          >
            Synced
          </m.span>
        ) : null}
      </div>

      <div className="bg-linen/70 p-4 sm:p-5">
        <p className="mb-2 text-xs font-medium text-ink-muted">{label}</p>
        <m.div
          key={prefersReduced ? "static" : pulseKey}
          initial={
            prefersReduced || pulseKey === 0
              ? false
              : { borderColor: "#1F4433", backgroundColor: "#DCEEE1" }
          }
          animate={{ borderColor: "#BFD9C7", backgroundColor: "#EAF5ED" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          className="ml-auto max-w-[95%] rounded-md rounded-tr-xs border border-[#BFD9C7] bg-[#EAF5ED] px-4 py-3 text-sm leading-relaxed text-charcoal"
        >
          <pre className="whitespace-pre-wrap break-words font-sans text-[13.5px] leading-relaxed text-charcoal">
            {message}
          </pre>
          <div className="mt-2 flex items-center justify-end gap-1 text-[11px] font-medium text-ink-muted">
            <span>Draft</span>
            <CheckCheck className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
          </div>
        </m.div>
      </div>
    </div>
  );
}
