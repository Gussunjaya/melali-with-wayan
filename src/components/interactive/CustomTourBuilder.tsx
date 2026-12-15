"use client";

import { Check, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Field } from "@/components/ui/Field";
import { Input, Textarea } from "@/components/ui/Input";
import { Stepper } from "@/components/ui/Stepper";
import { customDestinations } from "@/data/custom-destinations";
import type {
  DestinationCategory,
  DurationPreference,
  RouteZone,
  TripType,
} from "@/data/types";
import { evaluateDayTourCapacity } from "@/lib/fleet-capacity";
import { focusFirstFieldError } from "@/lib/focus-error";
import { analyzeRoute, ZONE_LABELS } from "@/lib/route-zones";
import {
  contactDetailsSchema,
  customTourSchema,
  getFieldErrors,
} from "@/lib/validation";
import { buildCustomTourMessage, DURATION_LABELS } from "@/lib/whatsapp";
import { CapacityAdvisory } from "./CapacityAdvisory";
import type { ContactStepValue } from "./ContactStep";
import { InquiryWizard } from "./InquiryWizard";
import { LiveWhatsAppPreview } from "./LiveWhatsAppPreview";
import { RouteZoneIndicator } from "./RouteZoneIndicator";

const CATEGORIES: readonly ("All" | DestinationCategory)[] = [
  "All",
  "Culture",
  "Waterfall",
  "Beach",
  "Rice Terrace",
  "Viewpoint",
];

const ZONE_ORDER: readonly RouteZone[] = [
  "ubud-central",
  "south-uluwatu",
  "east-karangasem",
  "north-bedugul",
  "west-tanah-lot",
];

const INITIAL_CONTACT: ContactStepValue = {
  name: "",
  phone: "",
  email: "",
  botcheck: "",
};

const STEP1_FIELD_IDS: Record<string, string> = {
  startDate: "custom-date",
  pickupLocation: "custom-pickup",
  destinations: "custom-destinations-section",
};

const STEP2_FIELD_IDS: Record<string, string> = {
  name: "guest-name",
  phone: "guest-phone",
  email: "guest-email",
};

export function CustomTourBuilder() {
  const [step, setStep] = useState<1 | 2>(1);
  const [tripType, setTripType] = useState<TripType>("single");
  const [days, setDays] = useState(2);
  const [startDate, setStartDate] = useState("");
  const [duration, setDuration] = useState<DurationPreference>("full");
  const [pax, setPax] = useState(2);
  const [pickupLocation, setPickupLocation] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "dest-tegallalang",
    "dest-tirta-empul",
  ]);
  const [categoryFilter, setCategoryFilter] = useState<
    "All" | DestinationCategory
  >("All");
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

  const selectedDestinations = useMemo(
    () => customDestinations.filter((d) => selectedIds.includes(d.id)),
    [selectedIds]
  );

  const routeAnalysis = useMemo(
    () =>
      analyzeRoute(
        selectedDestinations.map((d) => d.zone),
        { duration, tripType }
      ),
    [selectedDestinations, duration, tripType]
  );

  const capacityAdvice = useMemo(() => evaluateDayTourCapacity(pax), [pax]);

  const previewMessage = useMemo(
    () =>
      buildCustomTourMessage({
        guestName: contact.name.trim() || undefined,
        tripType,
        days: tripType === "multi" ? days : 1,
        startDate,
        duration,
        pax,
        pickupLocation,
        destinations: selectedDestinations.map((d) => d.name),
        notes,
      }),
    [
      contact.name,
      tripType,
      days,
      startDate,
      duration,
      pax,
      pickupLocation,
      selectedDestinations,
      notes,
    ]
  );

  const toggleDestination = (id: string) => {
    const nextIds = selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];
    setSelectedIds(nextIds);
    if (attempted1) {
      validateStep1({ selectedIds: nextIds });
    }
  };

  const validateStep1 = (overrides?: {
    tripType?: TripType;
    days?: number;
    startDate?: string;
    duration?: DurationPreference;
    pax?: number;
    pickupLocation?: string;
    selectedIds?: string[];
  }) => {
    const effTripType = overrides?.tripType ?? tripType;
    const effIds = overrides?.selectedIds ?? selectedIds;
    const effNames = customDestinations
      .filter((d) => effIds.includes(d.id))
      .map((d) => d.name);

    const res = customTourSchema.safeParse({
      tripType: effTripType,
      days: effTripType === "multi" ? (overrides?.days ?? days) : 1,
      startDate: overrides?.startDate ?? startDate,
      duration: overrides?.duration ?? duration,
      pax: overrides?.pax ?? pax,
      pickupLocation: overrides?.pickupLocation ?? pickupLocation,
      destinations: effNames,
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
    const finalMsg = buildCustomTourMessage({
      guestName: contactRes.data.name,
      tripType,
      days: tripType === "multi" ? days : 1,
      startDate,
      duration,
      pax,
      pickupLocation,
      destinations: selectedDestinations.map((d) => d.name),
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
            <div className="space-y-6">
              {/* Trip length toggle */}
              <div className="space-y-2">
                <span className="block text-sm font-semibold text-ink">
                  Trip length
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setTripType("single");
                      if (attempted1) validateStep1({ tripType: "single" });
                    }}
                    className={`min-h-[46px] rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                      tripType === "single"
                        ? "border-segara bg-segara text-white"
                        : "border-border bg-surface text-ink hover:bg-paper-deep"
                    }`}
                  >
                    Single-Day Tour
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTripType("multi");
                      if (attempted1) validateStep1({ tripType: "multi" });
                    }}
                    className={`min-h-[46px] rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                      tripType === "multi"
                        ? "border-segara bg-segara text-white"
                        : "border-border bg-surface text-ink hover:bg-paper-deep"
                    }`}
                  >
                    Multi-Day (Consecutive)
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {tripType === "multi" ? (
                  <Stepper
                    id="custom-days"
                    label="Consecutive Days"
                    value={days}
                    min={2}
                    max={14}
                    unitLabel="days"
                    onChange={(next) => {
                      setDays(next);
                      if (attempted1) validateStep1({ days: next });
                    }}
                  />
                ) : null}

                <Field
                  id="custom-date"
                  label={tripType === "multi" ? "Start Date" : "Tour Date"}
                  required
                  error={attempted1 ? step1Errors.startDate : undefined}
                >
                  <Input
                    id="custom-date"
                    type="date"
                    min={todayIso}
                    value={startDate}
                    hasError={Boolean(attempted1 && step1Errors.startDate)}
                    onChange={(e) => {
                      const v = e.target.value;
                      setStartDate(v);
                      if (attempted1) validateStep1({ startDate: v });
                    }}
                  />
                </Field>

                <Stepper
                  id="custom-pax"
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

              {/* Duration preference */}
              <div className="space-y-2">
                <span className="block text-sm font-semibold text-ink">
                  Daily duration preference
                </span>
                <div className="flex flex-wrap gap-2">
                  {(["half", "full", "flexible"] as const).map((pref) => (
                    <Chip
                      key={pref}
                      active={duration === pref}
                      onClick={() => setDuration(pref)}
                    >
                      {DURATION_LABELS[pref]}
                    </Chip>
                  ))}
                </div>
              </div>

              <Field
                id="custom-pickup"
                label="Pickup Hotel or Bali Area"
                required
                error={attempted1 ? step1Errors.pickupLocation : undefined}
              >
                <Input
                  id="custom-pickup"
                  type="text"
                  placeholder="e.g. Ubud, Canggu, Seminyak, or Sanur"
                  value={pickupLocation}
                  hasError={Boolean(attempted1 && step1Errors.pickupLocation)}
                  onChange={(e) => {
                    const v = e.target.value;
                    setPickupLocation(v);
                    if (attempted1) validateStep1({ pickupLocation: v });
                  }}
                />
              </Field>

              {/* Route Zone Indicator */}
              <RouteZoneIndicator
                analysis={routeAnalysis}
                onSwitchToFullDay={() => setDuration("full")}
              />

              {/* Destination selector grouped by zone */}
              <div
                id="custom-destinations-section"
                tabIndex={-1}
                className="space-y-4 pt-1 focus:outline-none"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Choose destinations ({selectedIds.length} selected)
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Grouped by Bali region so you can combine nearby stops.
                    </p>
                  </div>
                  {selectedIds.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setSelectedIds([])}
                      className="text-xs font-semibold text-senja hover:underline cursor-pointer"
                    >
                      Clear all
                    </button>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter destinations by category">
                  {CATEGORIES.map((cat) => (
                    <Chip
                      key={cat}
                      active={categoryFilter === cat}
                      onClick={() => setCategoryFilter(cat)}
                      className="min-h-[36px] px-3 py-1 text-xs"
                    >
                      {cat}
                    </Chip>
                  ))}
                </div>

                {attempted1 && step1Errors.destinations ? (
                  <p role="alert" className="text-sm font-medium text-danger">
                    {step1Errors.destinations}
                  </p>
                ) : null}

                <div className="space-y-5">
                  {ZONE_ORDER.map((zone) => {
                    const items = customDestinations.filter(
                      (d) =>
                        d.zone === zone &&
                        (categoryFilter === "All" ||
                          d.category === categoryFilter)
                    );
                    if (items.length === 0) return null;

                    return (
                      <div key={zone} className="space-y-2.5">
                        <h4 className="text-sm font-semibold text-segara border-b border-border/70 pb-1">
                          {ZONE_LABELS[zone]}
                        </h4>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {items.map((dest) => {
                            const selected = selectedIds.includes(dest.id);
                            return (
                              <button
                                key={dest.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => toggleDestination(dest.id)}
                                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-colors cursor-pointer min-h-[48px] ${
                                  selected
                                    ? "border-segara bg-segara/10"
                                    : "border-border bg-surface hover:bg-paper-deep/70"
                                }`}
                              >
                                <span
                                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                    selected
                                      ? "border-segara bg-segara text-white"
                                      : "border-border bg-paper text-transparent"
                                  }`}
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-ink">
                                    {dest.name}
                                  </span>
                                  <span className="block text-xs text-ink-muted">
                                    {dest.category} — {dest.shortNote}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Field
                id="custom-notes"
                label="Custom Notes or Requests"
                hint="Any specific coffee farm, swing, sunset dinner spot, or accessibility need."
              >
                <Textarea
                  id="custom-notes"
                  rows={3}
                  placeholder="e.g. Prefer an early 7:30 AM departure to beat traffic."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </Field>

              <CapacityAdvisory advice={capacityAdvice} />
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
          category="custom_tour"
          contentName={
            tripType === "multi"
              ? `Custom ${days}-Day Bali Tour`
              : "Custom Single-Day Bali Tour"
          }
          validateAndPrepare={validateAndPrepare}
        />
      </Card>

      <div className="space-y-4 lg:col-span-5 lg:sticky lg:top-24">
        {step === 1 ? (
          <LiveWhatsAppPreview message={previewMessage} />
        ) : (
          <Card tone="deep" className="p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-segara">
              <Sparkles className="h-4 w-4" />
              <p className="text-sm font-semibold">Almost done</p>
            </div>
            <p className="text-sm text-ink-muted">
              Fill in your name and WhatsApp number or email on the left, then
              send your custom itinerary straight to Wayan for a quote and route
              tips.
            </p>
          </Card>
        )}

        <Card tone="paper" className="p-4 text-xs leading-relaxed text-ink-muted">
          No fixed price calculator or upfront deposit. Wayan replies with an
          honest all-in car quote and practical timing advice for your stops.
        </Card>
      </div>
    </div>
  );
}
