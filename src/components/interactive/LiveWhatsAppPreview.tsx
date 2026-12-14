"use client";

import { CheckCheck } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/data/site-config";

export interface LiveWhatsAppPreviewProps {
  message: string;
  label?: string;
}

export function LiveWhatsAppPreview({
  message,
  label = "Live WhatsApp message preview",
}: LiveWhatsAppPreviewProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_8px_28px_-8px_rgba(21,37,56,0.08)]">
      <div className="flex items-center gap-3 bg-[#124E4B] px-4 py-3 text-white">
        <Image
          src="/images/brand/logo.jpeg"
          alt="Wayan avatar"
          width={36}
          height={36}
          className="h-9 w-9 rounded-full object-cover border border-white/25"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">
            Wayan · {siteConfig.brandName}
          </p>
          <p className="text-xs text-white/80">
            Replies personally on WhatsApp
          </p>
        </div>
      </div>

      <div className="bg-paper-deep/85 p-4 sm:p-5">
        <p className="mb-2 text-xs font-medium text-ink-muted">{label}</p>
        <div
          aria-live="polite"
          className="ml-auto max-w-[94%] rounded-2xl rounded-tr-sm border border-[#BFE3CC] bg-[#E7F7EE] px-4 py-3 text-sm leading-relaxed text-ink shadow-xs"
        >
          <pre className="whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed text-ink">
            {message}
          </pre>
          <div className="mt-1.5 flex items-center justify-end gap-1 text-[11px] text-ink-muted">
            <span>Draft</span>
            <CheckCheck className="h-3.5 w-3.5 text-segara" />
          </div>
        </div>
      </div>
    </div>
  );
}
