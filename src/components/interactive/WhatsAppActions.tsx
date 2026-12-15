"use client";

import { Check, Copy, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { siteConfig } from "@/data/site-config";
import type { ConversionCategory } from "@/data/types";
import { copyText } from "@/lib/clipboard";
import { sendLeadEmail } from "@/lib/lead-email";
import { getStoredUtm, trackConversion } from "@/lib/meta-pixel";
import type { ContactDetails } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface WhatsAppActionsProps {
  category: ConversionCategory;
  contentName: string;
  validateAndPrepare: () => {
    ok: boolean;
    message: string;
    contact?: ContactDetails;
    botcheck?: string;
  };
}

export function WhatsAppActions({
  category,
  contentName,
  validateAndPrepare,
}: WhatsAppActionsProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const dispatchLead = (
    method: "whatsapp" | "copy",
    message: string,
    contact: ContactDetails,
    botcheck?: string
  ) => {
    const page =
      typeof window !== "undefined" ? window.location.pathname : "/";
    sendLeadEmail({
      category,
      subject: contentName,
      contact,
      message,
      page,
      utm: getStoredUtm(),
      botcheck,
    });
    trackConversion({ contentName, category, method });
  };

  const handleOpenWhatsApp = () => {
    const result = validateAndPrepare();
    if (!result.ok || !result.contact) return;

    const url = buildWhatsAppUrl(siteConfig.whatsappNumber, result.message);
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    dispatchLead("whatsapp", result.message, result.contact, result.botcheck);
    if (!popup) {
      window.location.assign(url);
    }
  };

  const handleCopy = async () => {
    const result = validateAndPrepare();
    if (!result.ok || !result.contact) return;

    // Fire email & tracking synchronously on user gesture, copy text cleanly
    dispatchLead("copy", result.message, result.contact, result.botcheck);

    const ok = await copyText(result.message);
    if (ok) {
      setCopied(true);
      showToast("Message copied. Paste it into WhatsApp to send to Wayan.");
      window.setTimeout(() => setCopied(false), 2600);
    } else {
      showToast(
        "Could not auto-copy. Please select the preview text above and copy it.",
        "info"
      );
    }
  };

  return (
    <div data-submit-zone className="space-y-2.5 pt-2">
      <div className="grid gap-2.5 sm:grid-cols-2">
        <Button
          variant="whatsapp"
          size="lg"
          fullWidth
          onClick={handleOpenWhatsApp}
        >
          <MessageCircle className="h-5 w-5" />
          Send on WhatsApp
        </Button>

        <Button
          variant="outline"
          size="lg"
          fullWidth
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-segara" />
              Copied to Clipboard
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Message
            </>
          )}
        </Button>
      </div>
      <p className="text-center text-xs text-ink-muted">
        On desktop without WhatsApp Web? Click Copy Message and paste it in your
        phone.
      </p>
    </div>
  );
}
