"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import type { ConversionCategory } from "@/data/types";
import type { ContactDetails } from "@/lib/validation";
import { ContactStep, type ContactStepValue } from "./ContactStep";
import { LiveWhatsAppPreview } from "./LiveWhatsAppPreview";
import { WhatsAppActions } from "./WhatsAppActions";

export interface InquiryWizardProps {
  step: 1 | 2;
  onNext: () => void;
  onBack: () => void;
  nextLabel?: string;
  step1Content: ReactNode;
  contact: ContactStepValue;
  contactErrors: Record<string, string>;
  onContactChange: (next: ContactStepValue) => void;
  previewMessage: string;
  category: ConversionCategory;
  contentName: string;
  validateAndPrepare: () => {
    ok: boolean;
    message: string;
    contact?: ContactDetails;
    botcheck?: string;
  };
}

export function InquiryWizard({
  step,
  onNext,
  onBack,
  nextLabel = "Next: Your Details",
  step1Content,
  contact,
  contactErrors,
  onContactChange,
  previewMessage,
  category,
  contentName,
  validateAndPrepare,
}: InquiryWizardProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3" aria-label="Inquiry progress">
        <div
          className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
            step === 1
              ? "bg-segara text-white"
              : "bg-segara/12 text-segara"
          }`}
        >
          <span>1</span>
          <span>Trip details</span>
        </div>
        <div className="h-px flex-1 bg-border" />
        <div
          className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
            step === 2
              ? "bg-segara text-white"
              : "bg-paper-deep text-ink-muted"
          }`}
        >
          <span>2</span>
          <span>Your details &amp; send</span>
        </div>
      </div>

      {step === 1 ? (
        <div className="space-y-5">
          {step1Content}
          <div data-submit-zone className="pt-1">
            <Button variant="primary" size="lg" fullWidth onClick={onNext}>
              {nextLabel}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <ContactStep
            value={contact}
            errors={contactErrors}
            onChange={onContactChange}
            onBack={onBack}
          />
          <LiveWhatsAppPreview
            message={previewMessage}
            label="Final WhatsApp message (your phone & email stay private)"
          />
          <WhatsAppActions
            category={category}
            contentName={contentName}
            validateAndPrepare={validateAndPrepare}
          />
        </div>
      )}
    </div>
  );
}
