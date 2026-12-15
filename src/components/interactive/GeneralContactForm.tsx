"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Input, Textarea } from "@/components/ui/Input";
import { focusFirstFieldError } from "@/lib/focus-error";
import {
  contactDetailsSchema,
  generalContactSchema,
  getFieldErrors,
} from "@/lib/validation";
import { buildGeneralContactMessage } from "@/lib/whatsapp";
import type { ContactStepValue } from "./ContactStep";
import { InquiryWizard } from "./InquiryWizard";
import { LiveWhatsAppPreview } from "./LiveWhatsAppPreview";

const INITIAL_CONTACT: ContactStepValue = {
  name: "",
  phone: "",
  email: "",
  botcheck: "",
};

const STEP1_FIELD_IDS: Record<string, string> = {
  preferredDate: "contact-date",
  message: "contact-message",
};

const STEP2_FIELD_IDS: Record<string, string> = {
  name: "guest-name",
  phone: "guest-phone",
  email: "guest-email",
};

export function GeneralContactForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState<ContactStepValue>(INITIAL_CONTACT);
  const [step1Errors, setStep1Errors] = useState<Record<string, string>>({});
  const [step2Errors, setStep2Errors] = useState<Record<string, string>>({});
  const [attempted1, setAttempted1] = useState(false);
  const [attempted2, setAttempted2] = useState(false);

  const todayIso = useMemo(() => {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }, []);

  const previewMessage = useMemo(
    () =>
      buildGeneralContactMessage({
        guestName: contact.name.trim() || undefined,
        preferredDate,
        message,
      }),
    [contact.name, preferredDate, message]
  );

  const validateStep1 = (overrides?: {
    preferredDate?: string;
    message?: string;
  }) => {
    const res = generalContactSchema.safeParse({
      preferredDate: overrides?.preferredDate ?? preferredDate,
      message: overrides?.message ?? message,
    });
    const errors = getFieldErrors(res);
    setStep1Errors(errors);
    return { ok: res.success, errors };
  };

  const handleNext = () => {
    setAttempted1(true);
    const { ok, errors } = validateStep1();
    if (ok) {
      setStep(2);
    } else {
      focusFirstFieldError(errors, STEP1_FIELD_IDS);
    }
  };

  const validateAndPrepare = () => {
    setAttempted2(true);
    const contactRes = contactDetailsSchema.safeParse({
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
    });
    const errors = getFieldErrors(contactRes);
    setStep2Errors(errors);
    if (!contactRes.success) {
      focusFirstFieldError(errors, STEP2_FIELD_IDS);
      return { ok: false, message: previewMessage };
    }
    const finalMsg = buildGeneralContactMessage({
      guestName: contactRes.data.name,
      preferredDate,
      message,
    });
    return {
      ok: true,
      message: finalMsg,
      contact: contactRes.data,
      botcheck: contact.botcheck,
    };
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <Card className="p-5 sm:p-7 lg:col-span-7">
        <InquiryWizard
          step={step}
          onNext={handleNext}
          onBack={() => setStep(1)}
          step1Content={
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                  Ask Wayan a question
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Share your travel dates or questions first. No commitment or
                  upfront booking required.
                </p>
              </div>

              <Field
                id="contact-date"
                label="Preferred Travel Date (Optional)"
                error={attempted1 ? step1Errors.preferredDate : undefined}
              >
                <Input
                  id="contact-date"
                  type="date"
                  min={todayIso}
                  value={preferredDate}
                  hasError={Boolean(attempted1 && step1Errors.preferredDate)}
                  onChange={(e) => {
                    const v = e.target.value;
                    setPreferredDate(v);
                    if (attempted1) validateStep1({ preferredDate: v });
                  }}
                />
              </Field>

              <Field
                id="contact-message"
                label="Your Question or Trip Plan"
                required
                error={attempted1 ? step1Errors.message : undefined}
              >
                <Textarea
                  id="contact-message"
                  rows={4}
                  placeholder="e.g. We are 2 adults staying in Ubud next week and looking for a full-day east Bali driver."
                  value={message}
                  hasError={Boolean(attempted1 && step1Errors.message)}
                  onChange={(e) => {
                    const v = e.target.value;
                    setMessage(v);
                    if (attempted1) validateStep1({ message: v });
                  }}
                />
              </Field>
            </div>
          }
          contact={contact}
          contactErrors={attempted2 ? step2Errors : {}}
          onContactChange={(next) => {
            setContact(next);
            if (attempted2) {
              setStep2Errors(
                getFieldErrors(contactDetailsSchema.safeParse(next))
              );
            }
          }}
          previewMessage={previewMessage}
          category="general_contact"
          contentName="General Contact Inquiry"
          validateAndPrepare={validateAndPrepare}
        />
      </Card>

      <div className="lg:col-span-5 lg:sticky lg:top-24">
        {step === 1 ? (
          <LiveWhatsAppPreview message={previewMessage} />
        ) : (
          <Card tone="deep" className="p-5 space-y-2">
            <p className="text-sm font-semibold text-ink">
              Personal reply from Wayan
            </p>
            <p className="text-sm text-ink-muted">
              Once you click Send on WhatsApp, your message opens directly in
              chat with Wayan, and a confirmation copy is recorded.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
