"use client";

import { motion } from "framer-motion";
import { PlaneLanding, PlaneTakeoff } from "lucide-react";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Input, Textarea } from "@/components/ui/Input";
import { Stepper } from "@/components/ui/Stepper";
import type { TransferDirection } from "@/data/types";
import { evaluateAirportCapacity } from "@/lib/fleet-capacity";
import { focusFirstFieldError } from "@/lib/focus-error";
import {
  airportTransferSchema,
  contactDetailsSchema,
  getFieldErrors,
} from "@/lib/validation";
import { buildAirportTransferMessage } from "@/lib/whatsapp";
import { CapacityAdvisory } from "./CapacityAdvisory";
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
  date: "airport-date",
  time: "airport-time",
  flightNumber: "airport-flight",
  hotelArea: "airport-hotel",
};

const STEP2_FIELD_IDS: Record<string, string> = {
  name: "guest-name",
  phone: "guest-phone",
  email: "guest-email",
};

export function AirportTransferForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [direction, setDirection] = useState<TransferDirection>("pickup");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("14:00");
  const [flightNumber, setFlightNumber] = useState("");
  const [hotelArea, setHotelArea] = useState("");
  const [pax, setPax] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [notes, setNotes] = useState("");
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

  const capacityAdvice = useMemo(
    () => evaluateAirportCapacity(pax, luggage),
    [pax, luggage]
  );

  const previewMessage = useMemo(
    () =>
      buildAirportTransferMessage({
        guestName: contact.name.trim() || undefined,
        direction,
        date,
        time,
        flightNumber: flightNumber.trim().toUpperCase(),
        hotelArea,
        pax,
        luggage,
        notes,
      }),
    [
      contact.name,
      direction,
      date,
      time,
      flightNumber,
      hotelArea,
      pax,
      luggage,
      notes,
    ]
  );

  const validateStep1 = (overrides?: {
    direction?: TransferDirection;
    date?: string;
    time?: string;
    flightNumber?: string;
    hotelArea?: string;
    pax?: number;
    luggage?: number;
  }) => {
    const res = airportTransferSchema.safeParse({
      direction: overrides?.direction ?? direction,
      date: overrides?.date ?? date,
      time: overrides?.time ?? time,
      flightNumber: overrides?.flightNumber ?? flightNumber,
      hotelArea: overrides?.hotelArea ?? hotelArea,
      pax: overrides?.pax ?? pax,
      luggage: overrides?.luggage ?? luggage,
      notes,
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
    const finalMsg = buildAirportTransferMessage({
      guestName: contactRes.data.name,
      direction,
      date,
      time,
      flightNumber: flightNumber.trim().toUpperCase(),
      hotelArea,
      pax,
      luggage,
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
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <Card className="p-5 sm:p-7 lg:col-span-7">
        <InquiryWizard
          step={step}
          onNext={handleNext}
          onBack={() => setStep(1)}
          step1Content={
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="block text-sm font-semibold text-ink">
                  Transfer direction
                </span>
                <div className="grid gap-1.5 rounded-lg bg-paper-deep p-1 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setDirection("pickup")}
                    className={`relative flex min-h-[46px] items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      direction === "pickup"
                        ? "text-white"
                        : "text-ink hover:bg-surface/60"
                    }`}
                  >
                    {direction === "pickup" ? (
                      <motion.span
                        layoutId="airport-direction"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-segara shadow-xs"
                      />
                    ) : null}
                    <PlaneLanding className="relative z-10 h-4 w-4" aria-hidden="true" />
                    <span className="relative z-10">
                      Airport Pickup (DPS to Hotel)
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDirection("dropoff")}
                    className={`relative flex min-h-[46px] items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      direction === "dropoff"
                        ? "text-white"
                        : "text-ink hover:bg-surface/60"
                    }`}
                  >
                    {direction === "dropoff" ? (
                      <motion.span
                        layoutId="airport-direction"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-segara shadow-xs"
                      />
                    ) : null}
                    <PlaneTakeoff className="relative z-10 h-4 w-4" aria-hidden="true" />
                    <span className="relative z-10">
                      Airport Drop-off (Hotel to DPS)
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="airport-date"
                  label={
                    direction === "pickup" ? "Arrival Date" : "Pickup Date"
                  }
                  required
                  error={attempted1 ? step1Errors.date : undefined}
                >
                  <Input
                    id="airport-date"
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

                <Field
                  id="airport-time"
                  label={
                    direction === "pickup"
                      ? "Flight Landing Time"
                      : "Hotel Pickup Time"
                  }
                  required
                  error={attempted1 ? step1Errors.time : undefined}
                >
                  <Input
                    id="airport-time"
                    type="time"
                    value={time}
                    hasError={Boolean(attempted1 && step1Errors.time)}
                    onChange={(e) => {
                      const v = e.target.value;
                      setTime(v);
                      if (attempted1) validateStep1({ time: v });
                    }}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="airport-flight"
                  label="Flight Number (Optional)"
                  hint="Helps Wayan track flight delays automatically."
                  error={attempted1 ? step1Errors.flightNumber : undefined}
                >
                  <Input
                    id="airport-flight"
                    type="text"
                    placeholder="e.g. GA 404 or JQ 37"
                    value={flightNumber}
                    hasError={Boolean(attempted1 && step1Errors.flightNumber)}
                    onChange={(e) => {
                      const v = e.target.value;
                      setFlightNumber(v);
                      if (attempted1) validateStep1({ flightNumber: v });
                    }}
                  />
                </Field>

                <Field
                  id="airport-hotel"
                  label={
                    direction === "pickup"
                      ? "Destination Hotel or Area"
                      : "Pickup Hotel or Area"
                  }
                  required
                  error={attempted1 ? step1Errors.hotelArea : undefined}
                >
                  <Input
                    id="airport-hotel"
                    type="text"
                    placeholder="e.g. Ubud Center, Canggu, or Seminyak"
                    value={hotelArea}
                    hasError={Boolean(attempted1 && step1Errors.hotelArea)}
                    onChange={(e) => {
                      const v = e.target.value;
                      setHotelArea(v);
                      if (attempted1) validateStep1({ hotelArea: v });
                    }}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Stepper
                  id="airport-pax"
                  label="Passengers"
                  value={pax}
                  min={1}
                  max={8}
                  unitLabel={pax === 1 ? "person" : "people"}
                  onChange={(next) => {
                    setPax(next);
                    if (attempted1) validateStep1({ pax: next });
                  }}
                />
                <Stepper
                  id="airport-luggage"
                  label="Suitcases / Large Bags"
                  value={luggage}
                  min={0}
                  max={12}
                  unitLabel={luggage === 1 ? "bag" : "bags"}
                  onChange={(next) => {
                    setLuggage(next);
                    if (attempted1) validateStep1({ luggage: next });
                  }}
                />
              </div>

              <CapacityAdvisory advice={capacityAdvice} />

              <Field
                id="airport-notes"
                label="Optional Notes"
                hint="e.g. SIM card stop, surfboard bag, baby seat request."
              >
                <Textarea
                  id="airport-notes"
                  rows={2}
                  placeholder="Anything else for your driver?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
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
          category="airport_transfer"
          contentName={
            direction === "pickup"
              ? "Bali Airport Pickup (DPS -> Hotel)"
              : "Bali Airport Drop-off (Hotel -> DPS)"
          }
          validateAndPrepare={validateAndPrepare}
        />
      </Card>

      <div className="space-y-4 lg:col-span-5 lg:sticky lg:top-24">
        {step === 1 ? (
          <LiveWhatsAppPreview message={previewMessage} />
        ) : (
          <Card tone="deep" className="p-5 space-y-2">
            <p className="text-sm font-semibold text-ink">
              Meet &amp; greet at DPS Arrivals
            </p>
            <p className="text-sm text-ink-muted">
              Once you send on WhatsApp, Wayan confirms the fixed vehicle quote
              and meets you at Arrivals with a clear name sign.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
