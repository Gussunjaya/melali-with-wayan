"use client";

import { m } from "framer-motion";
import { ArrowLeftRight, ArrowUpDown, PlaneLanding, PlaneTakeoff } from "lucide-react";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Input, Textarea } from "@/components/ui/Input";
import { Stepper } from "@/components/ui/Stepper";
import {
  AIRPORT_BALI_AREAS,
  AIRPORT_HARBOR_ISLANDS,
  TRANSFER_POPULAR_PLACES,
} from "@/data/site-config";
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
  dropoffLocation: "airport-dropoff",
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
  const [dropoffLocation, setDropoffLocation] = useState("");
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
        dropoffLocation,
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
      dropoffLocation,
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
    dropoffLocation?: string;
    pax?: number;
    luggage?: number;
  }) => {
    const res = airportTransferSchema.safeParse({
      direction: overrides?.direction ?? direction,
      date: overrides?.date ?? date,
      time: overrides?.time ?? time,
      flightNumber: overrides?.flightNumber ?? flightNumber,
      hotelArea: overrides?.hotelArea ?? hotelArea,
      dropoffLocation: overrides?.dropoffLocation ?? dropoffLocation,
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
      dropoffLocation,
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
                  Transfer type
                </span>
                <div className="grid gap-1.5 rounded-lg bg-paper-deep p-1 sm:grid-cols-3">
                  <button
                    type="button"
                    aria-pressed={direction === "pickup"}
                    onClick={() => {
                      setDirection("pickup");
                      if (attempted1) validateStep1({ direction: "pickup" });
                    }}
                    className={`relative flex min-h-[46px] items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      direction === "pickup"
                        ? "text-white"
                        : "text-ink hover:bg-surface/60"
                    }`}
                  >
                    {direction === "pickup" ? (
                      <m.span
                        layoutId="airport-direction"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-segara shadow-xs"
                      />
                    ) : null}
                    <PlaneLanding
                      className="relative z-10 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">DPS Pickup</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={direction === "dropoff"}
                    onClick={() => {
                      setDirection("dropoff");
                      if (attempted1) validateStep1({ direction: "dropoff" });
                    }}
                    className={`relative flex min-h-[46px] items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      direction === "dropoff"
                        ? "text-white"
                        : "text-ink hover:bg-surface/60"
                    }`}
                  >
                    {direction === "dropoff" ? (
                      <m.span
                        layoutId="airport-direction"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-segara shadow-xs"
                      />
                    ) : null}
                    <PlaneTakeoff
                      className="relative z-10 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">DPS Drop-off</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={direction === "point-to-point"}
                    onClick={() => {
                      setDirection("point-to-point");
                      if (attempted1)
                        validateStep1({ direction: "point-to-point" });
                    }}
                    className={`relative flex min-h-[46px] items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      direction === "point-to-point"
                        ? "text-white"
                        : "text-ink hover:bg-surface/60"
                    }`}
                  >
                    {direction === "point-to-point" ? (
                      <m.span
                        layoutId="airport-direction"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-segara shadow-xs"
                      />
                    ) : null}
                    <ArrowLeftRight
                      className="relative z-10 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">Place to Place</span>
                  </button>
                </div>
                <p className="text-xs text-ink-muted">
                  {direction === "pickup"
                    ? "From Ngurah Rai Airport (DPS) to any hotel, villa, harbor, beach, or spot in Bali."
                    : direction === "dropoff"
                      ? "From any Bali hotel, villa, harbor, or restaurant to Ngurah Rai Airport (DPS)."
                      : "Private drop-off between any two places in Bali (hotel to hotel, villa, harbor, beach, or restaurant)."}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="airport-date"
                  label={
                    direction === "pickup"
                      ? "Arrival Date"
                      : direction === "dropoff"
                        ? "Pickup Date"
                        : "Transfer Date"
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
                      : "Pickup Time"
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
                {direction !== "point-to-point" ? (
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
                      hasError={Boolean(
                        attempted1 && step1Errors.flightNumber
                      )}
                      onChange={(e) => {
                        const v = e.target.value;
                        setFlightNumber(v);
                        if (attempted1) validateStep1({ flightNumber: v });
                      }}
                    />
                  </Field>
                ) : null}

                <Field
                  id="airport-hotel"
                  label={
                    direction === "pickup"
                      ? "Drop-off Location (Hotel, Villa, Harbor, or Place)"
                      : "Pickup Location (Hotel, Villa, Harbor, or Place)"
                  }
                  required
                  error={attempted1 ? step1Errors.hotelArea : undefined}
                >
                  <Input
                    id="airport-hotel"
                    type="text"
                    list="airport-bali-areas"
                    placeholder="e.g. Ubud Villa, Sanur Harbor, or Seminyak"
                    value={hotelArea}
                    hasError={Boolean(attempted1 && step1Errors.hotelArea)}
                    onChange={(e) => {
                      const v = e.target.value;
                      setHotelArea(v);
                      if (attempted1) validateStep1({ hotelArea: v });
                    }}
                  />
                  <datalist id="airport-bali-areas">
                    {TRANSFER_POPULAR_PLACES.map((place) => (
                      <option key={place} value={place} />
                    ))}
                    {AIRPORT_BALI_AREAS.map((area) => (
                      <option key={area} value={area} />
                    ))}
                    {AIRPORT_HARBOR_ISLANDS.map((island) => (
                      <option
                        key={island}
                        value={`Harbor transfer for ${island}`}
                      />
                    ))}
                  </datalist>
                </Field>

                {direction === "point-to-point" ? (
                  <Field
                    id="airport-dropoff"
                    label="Drop-off Location (Any Bali Destination)"
                    required
                    error={attempted1 ? step1Errors.dropoffLocation : undefined}
                  >
                    <Input
                      id="airport-dropoff"
                      type="text"
                      list="airport-bali-areas"
                      placeholder="e.g. Canggu Hotel, Uluwatu Beach, or Padangbai"
                      value={dropoffLocation}
                      hasError={Boolean(
                        attempted1 && step1Errors.dropoffLocation
                      )}
                      onChange={(e) => {
                        const v = e.target.value;
                        setDropoffLocation(v);
                        if (attempted1) validateStep1({ dropoffLocation: v });
                      }}
                    />
                  </Field>
                ) : null}
              </div>

              <div
                className={
                  direction === "point-to-point"
                    ? "grid gap-3 sm:grid-cols-2 items-end"
                    : "space-y-1.5"
                }
              >
                <div className="space-y-1.5">
                  <label
                    htmlFor="airport-quick-area"
                    className="block text-xs font-medium text-ink-muted"
                  >
                    {direction === "point-to-point"
                      ? "Quick pickup location"
                      : "Or pick an area, harbor, or popular spot"}
                  </label>
                  <select
                    id="airport-quick-area"
                    value=""
                    onChange={(e) => {
                      const picked = e.target.value;
                      if (!picked) return;
                      setHotelArea(picked);
                      if (attempted1) validateStep1({ hotelArea: picked });
                    }}
                    className="min-h-[44px] w-full rounded-md border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-charcoal focus:border-forest focus:outline-none cursor-pointer"
                  >
                    <option value="">Select place, area, or harbor...</option>
                    <optgroup label="Harbors & Popular Drop-offs">
                      {TRANSFER_POPULAR_PLACES.map((place) => (
                        <option key={place} value={place}>
                          {place}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Bali Areas">
                      {AIRPORT_BALI_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Island Harbor Transfers">
                      {AIRPORT_HARBOR_ISLANDS.map((island) => (
                        <option
                          key={island}
                          value={`Harbor transfer for ${island}`}
                        >
                          Harbor pick-up / drop-off for {island}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                {direction === "point-to-point" ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="airport-quick-dropoff"
                        className="block text-xs font-medium text-ink-muted"
                      >
                        Quick drop-off location
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const prevPickup = hotelArea;
                          const prevDropoff = dropoffLocation;
                          setHotelArea(prevDropoff);
                          setDropoffLocation(prevPickup);
                          if (attempted1) {
                            validateStep1({
                              hotelArea: prevDropoff,
                              dropoffLocation: prevPickup,
                            });
                          }
                        }}
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-sm border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-forest hover:bg-linen cursor-pointer"
                      >
                        <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                        <span>Swap</span>
                      </button>
                    </div>
                    <select
                      id="airport-quick-dropoff"
                      value=""
                      onChange={(e) => {
                        const picked = e.target.value;
                        if (!picked) return;
                        setDropoffLocation(picked);
                        if (attempted1)
                          validateStep1({ dropoffLocation: picked });
                      }}
                      className="min-h-[44px] w-full rounded-md border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-charcoal focus:border-forest focus:outline-none cursor-pointer"
                    >
                      <option value="">
                        Select drop-off place, area, or harbor...
                      </option>
                      <optgroup label="Harbors & Popular Drop-offs">
                        {TRANSFER_POPULAR_PLACES.map((place) => (
                          <option key={place} value={place}>
                            {place}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Bali Areas">
                        {AIRPORT_BALI_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Island Harbor Transfers">
                        {AIRPORT_HARBOR_ISLANDS.map((island) => (
                          <option
                            key={island}
                            value={`Harbor transfer for ${island}`}
                          >
                            Harbor pick-up / drop-off for {island}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                ) : null}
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
              ? "Bali Airport Pickup (DPS)"
              : direction === "dropoff"
                ? "Bali Airport Drop-off (DPS)"
                : "Bali Point-to-Point Drop-off Transfer"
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
