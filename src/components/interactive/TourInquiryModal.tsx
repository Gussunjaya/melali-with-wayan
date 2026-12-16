"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Input, Textarea } from "@/components/ui/Input";
import { Stepper } from "@/components/ui/Stepper";
import type { TourPackage } from "@/data/types";
import { focusFirstFieldError } from "@/lib/focus-error";
import { evaluateDayTourCapacity } from "@/lib/fleet-capacity";
import {
  contactDetailsSchema,
  fixedTourSchema,
  getFieldErrors,
} from "@/lib/validation";
import { buildFixedTourMessage } from "@/lib/whatsapp";
import { CapacityAdvisory } from "./CapacityAdvisory";
import type { ContactStepValue } from "./ContactStep";
import { InquiryWizard } from "./InquiryWizard";
import { LiveWhatsAppPreview } from "./LiveWhatsAppPreview";
import { useDialogFocusTrap } from "./tour-dossier/useDialogFocusTrap";

export interface TourInquiryModalProps {
  tour: TourPackage | null;
  onClose: () => void;
}

const INITIAL_CONTACT: ContactStepValue = {
  name: "",
  phone: "",
  email: "",
  botcheck: "",
};

const STEP1_FIELD_IDS: Record<string, string> = {
  date: "tour-date",
  pickupLocation: "tour-pickup",
};

const STEP2_FIELD_IDS: Record<string, string> = {
  name: "guest-name",
  phone: "guest-phone",
  email: "guest-email",
};

function TourInquiryModalBody({
  tour,
  onClose,
}: {
  tour: TourPackage;
  onClose: () => void;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [date, setDate] = useState("");
  const [pax, setPax] = useState(2);
  const [pickupLocation, setPickupLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [contact, setContact] = useState<ContactStepValue>(INITIAL_CONTACT);
  const [step1Errors, setStep1Errors] = useState<Record<string, string>>({});
  const [step2Errors, setStep2Errors] = useState<Record<string, string>>({});
  const [attempted1, setAttempted1] = useState(false);
  const [attempted2, setAttempted2] = useState(false);
  const prefersReduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useDialogFocusTrap(true, dialogRef, onClose);

  const todayIso = useMemo(() => {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }, []);

  const validateStep1 = (nextValues?: {
    date?: string;
    pax?: number;
    pickupLocation?: string;
    notes?: string;
  }) => {
    const res = fixedTourSchema.safeParse({
      packageId: tour.slug,
      packageTitle: tour.title,
      date: nextValues?.date ?? date,
      pax: nextValues?.pax ?? pax,
      pickupLocation: nextValues?.pickupLocation ?? pickupLocation,
      notes: nextValues?.notes ?? notes,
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

  const previewMessage = useMemo(
    () =>
      buildFixedTourMessage({
        guestName: contact.name.trim() || undefined,
        packageTitle: tour.title,
        date,
        pax,
        pickupLocation,
        notes,
      }),
    [tour.title, contact.name, date, pax, pickupLocation, notes]
  );

  const capacityAdvice = useMemo(() => evaluateDayTourCapacity(pax), [pax]);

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
    const finalMsg = buildFixedTourMessage({
      guestName: contactRes.data.name,
      packageTitle: tour.title,
      date,
      pax,
      pickupLocation,
      notes,
    });
    return {
      ok: true,
      message: finalMsg,
      contact: contactRes.data,
      botcheck: contact.botcheck,
    };
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
    >
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReduced ? 0.08 : 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-charcoal/60 backdrop-blur-xs"
      />

      <m.div
        ref={dialogRef}
        tabIndex={-1}
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
        animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-t-lg sm:rounded-md bg-ivory p-5 sm:p-7 shadow-xl border border-border focus:outline-none"
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="text-xs font-semibold text-forest">
              {tour.durationLabel}
            </p>
            <h2
              id="tour-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold text-charcoal"
            >
              {tour.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote drawer"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-charcoal hover:bg-linen cursor-pointer transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <InquiryWizard
          step={step}
          onNext={handleNext}
          onBack={() => setStep(1)}
          step1Content={
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="tour-date"
                  label="Preferred Date"
                  required
                  error={attempted1 ? step1Errors.date : undefined}
                >
                  <Input
                    id="tour-date"
                    type="date"
                    min={todayIso}
                    value={date}
                    hasError={Boolean(attempted1 && step1Errors.date)}
                    onChange={(e) => {
                      const v = e.target.value;
                      setDate(v);
                      if (attempted1) validateStep1({ date: v });
                    }}
                  />
                </Field>

                <Stepper
                  id="tour-pax"
                  label="Guests"
                  value={pax}
                  min={1}
                  max={8}
                  unitLabel={pax === 1 ? "guest" : "guests"}
                  onChange={(next) => {
                    setPax(next);
                    if (attempted1) validateStep1({ pax: next });
                  }}
                />
              </div>

              <Field
                id="tour-pickup"
                label="Pickup Hotel or Bali Area"
                required
                error={attempted1 ? step1Errors.pickupLocation : undefined}
              >
                <Input
                  id="tour-pickup"
                  type="text"
                  placeholder="e.g. Ubud Center, Maya Ubud, or Seminyak"
                  value={pickupLocation}
                  hasError={Boolean(attempted1 && step1Errors.pickupLocation)}
                  onChange={(e) => {
                    const v = e.target.value;
                    setPickupLocation(v);
                    if (attempted1) validateStep1({ pickupLocation: v });
                  }}
                />
              </Field>

              <Field
                id="tour-notes"
                label="Optional Notes"
                hint="Early start time, child seats, lunch preference, or stops to skip."
              >
                <Textarea
                  id="tour-notes"
                  rows={2}
                  placeholder="Anything Wayan should know?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </Field>

              <CapacityAdvisory advice={capacityAdvice} />

              <Card tone="paper" className="border-0 p-0">
                <LiveWhatsAppPreview message={previewMessage} />
              </Card>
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
          category="fixed_tour"
          contentName={tour.title}
          validateAndPrepare={validateAndPrepare}
        />
      </m.div>
    </div>
  );
}

export function TourInquiryModal({ tour, onClose }: TourInquiryModalProps) {
  return (
    <AnimatePresence>
      {tour ? (
        <TourInquiryModalBody key={tour.slug} tour={tour} onClose={onClose} />
      ) : null}
    </AnimatePresence>
  );
}
