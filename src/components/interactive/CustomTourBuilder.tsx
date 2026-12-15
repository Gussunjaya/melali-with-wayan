"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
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
  const prefersReduced = useReducedMotion();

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
              <div className="space-y-2">
                <span className="block text-sm font-semibold text-ink">
                  Trip length
                </span>
                <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-paper-deep p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTripType("single");
                      if (attempted1) validateStep1({ tripType: "single" });
                    }}
                    className={`relative min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      tripType === "single"
                        ? "text-white"
                        : "text-ink hover:bg-surface/60"
                    }`}
                  >
                    {tripType === "single" ? (
                      <motion.span
                        layoutId="custom-trip-type"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-segara shadow-xs"
                      />
                    ) : null}
                    <span className="relative z-10">Single-Day Tour</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTripType("multi");
                      if (attempted1) validateStep1({ tripType: "multi" });
                    }}
                    className={`relative min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      tripType === "multi"
                        ? "text-white"
                        : "text-ink hover:bg-surface/60"
                    }`}
                  >
                    {tripType === "multi" ? (
                      <motion.span
                        layoutId="custom-trip-type"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-segara shadow-xs"
                      />
                    ) : null}
                    <span className="relative z-10">
                      Multi-Day (Consecutive)
                    </span>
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

              <div className="space-y-2">
                <span className="block text-sm font-semibold text-ink">
                  Daily duration preference
                </span>
                <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-paper-deep p-1">
                  {(["half", "full", "flexible"] as const).map((pref) => {
                    const active = duration === pref;
                    return (
                      <button
                        key={pref}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDuration(pref)}
                        className={`relative min-h-[40px] rounded-md px-2.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? "text-white"
                            : "text-ink hover:bg-surface/60"
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="custom-duration"
                            transition={{
                              type: "spring",
                              stiffness: 450,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-md bg-segara shadow-xs"
                          />
                        ) : null}
                        <span className="relative z-10">
                          {DURATION_LABELS[pref]}
                        </span>
                      </button>
                    );
                  })}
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

              <RouteZoneIndicator
                analysis={routeAnalysis}
                onSwitchToFullDay={() => setDuration("full")}
              />

              <div
                id="custom-destinations-section"
                tabIndex={-1}
                className="space-y-4 pt-1 focus:outline-none"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink flex items-center gap-2">
                      <span>Choose destinations</span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-border bg-paper-deep px-2 py-0.5 font-sans text-xs font-semibold text-segara tabular-nums">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={selectedIds.length}
                            initial={
                              prefersReduced ? { opacity: 0 } : { y: 6, opacity: 0 }
                            }
                            animate={{ y: 0, opacity: 1 }}
                            exit={
                              prefersReduced ? { opacity: 0 } : { y: -6, opacity: 0 }
                            }
                            transition={{ duration: 0.14 }}
                          >
                            {selectedIds.length}
                          </motion.span>
                        </AnimatePresence>
                        <span>selected</span>
                      </span>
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

                <div
                  className="flex flex-wrap gap-1.5 border-b border-border/70 pb-3"
                  role="group"
                  aria-label="Filter destinations by category"
                >
                  {CATEGORIES.map((cat) => {
                    const active = categoryFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCategoryFilter(cat)}
                        className={`relative min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "text-white"
                            : "text-ink hover:bg-paper-deep border border-border bg-surface"
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="custom-category"
                            transition={{
                              type: "spring",
                              stiffness: 450,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-md bg-ink"
                          />
                        ) : null}
                        <span className="relative z-10">{cat}</span>
                      </button>
                    );
                  })}
                </div>

                {attempted1 && step1Errors.destinations ? (
                  <p role="alert" className="text-sm font-medium text-danger">
                    {step1Errors.destinations}
                  </p>
                ) : null}

                <div className="space-y-6">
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
                        <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-segara border-b border-border/70 pb-1.5">
                          {ZONE_LABELS[zone]}
                        </h4>
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {items.map((dest) => {
                            const selected = selectedIds.includes(dest.id);
                            return (
                              <motion.button
                                key={dest.id}
                                type="button"
                                aria-pressed={selected}
                                whileTap={
                                  prefersReduced ? undefined : { scale: 0.985 }
                                }
                                onClick={() => toggleDestination(dest.id)}
                                className={`flex items-center gap-3 rounded-lg border p-2.5 text-left transition-colors cursor-pointer min-h-[64px] ${
                                  selected
                                    ? "border-segara bg-segara/8 shadow-xs"
                                    : "border-border bg-surface hover:bg-paper-deep/65"
                                }`}
                              >
                                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-paper-deep">
                                  <Image
                                    src={dest.image.src}
                                    alt={dest.image.alt}
                                    fill
                                    sizes="48px"
                                    className="object-cover"
                                  />
                                </div>

                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm font-semibold text-ink leading-snug">
                                    {dest.name}
                                  </span>
                                  <span className="block text-xs text-ink-muted line-clamp-2">
                                    {dest.category} / {dest.shortNote}
                                  </span>
                                </span>

                                <motion.span
                                  animate={{
                                    scale: selected && !prefersReduced ? 1.05 : 1,
                                  }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 500,
                                    damping: 26,
                                  }}
                                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                                    selected
                                      ? "border-segara bg-segara text-white"
                                      : "border-border bg-paper text-transparent"
                                  }`}
                                >
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                </motion.span>
                              </motion.button>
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
              <Sparkles className="h-4 w-4" aria-hidden="true" />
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
