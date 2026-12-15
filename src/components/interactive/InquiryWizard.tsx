"use client";

import { motion, useReducedMotion } from "framer-motion";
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
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-6">
      <div className="space-y-2.5" aria-label="Inquiry progress">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className={step === 1 ? "text-segara" : "text-ink-muted"}>
            01 / Trip details
          </span>
          <span className={step === 2 ? "text-segara" : "text-ink-muted"}>
            02 / Your details &amp; send
          </span>
        </div>
        <div className="relative h-1 w-full overflow-hidden rounded-sm bg-paper-deep">
          <motion.div
            initial={false}
            animate={{ width: step === 1 ? "50%" : "100%" }}
            transition={{
              duration: prefersReduced ? 0.1 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full bg-segara"
          />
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
