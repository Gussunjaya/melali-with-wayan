"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, MessageCircle, Search, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Input, Textarea } from "@/components/ui/Input";
import { Stepper } from "@/components/ui/Stepper";
import { customDestinations } from "@/data/custom-destinations";
import { getTourBySlug, tourPackages } from "@/data/tour-packages";
import type {
  CustomDestination,
  DestinationKind,
  DurationPreference,
  Region,
  RouteZone,
  TripType,
} from "@/data/types";
import {
  autoGroupStopsByRegion,
  groupStopsByDay,
  normalizeDayAssignments,
  reorderList,
} from "@/lib/custom-itinerary";
import { evaluateDayTourCapacity } from "@/lib/fleet-capacity";
import { focusFirstFieldError } from "@/lib/focus-error";
import {
  calculateRouteLegs,
  evaluateCandidateDistance,
  findDayForCandidate,
  MAX_SAME_DAY_LEG_KM,
} from "@/lib/route-distance";
import {
  analyzeRoute,
  evaluateSingleDayCandidate,
  REGION_SHORT_LABELS,
  ZONE_LABELS,
} from "@/lib/route-zones";
import {
  contactDetailsSchema,
  customTourSchema,
  getFieldErrors,
} from "@/lib/validation";
import { buildCustomTourMessage, DURATION_LABELS } from "@/lib/whatsapp";
import { CapacityAdvisory } from "./CapacityAdvisory";
import type { ContactStepValue } from "./ContactStep";
import { DestinationDetailModal } from "./custom-tour/DestinationDetailModal";
import { FarRouteAlertModal } from "./custom-tour/FarRouteAlertModal";
import { SelectedStopsPanel } from "./custom-tour/SelectedStopsPanel";
import { InquiryWizard } from "./InquiryWizard";
import { LiveWhatsAppPreview } from "./LiveWhatsAppPreview";
import { RouteZoneIndicator } from "./RouteZoneIndicator";

const KINDS: readonly ("All" | DestinationKind)[] = [
  "All",
  "temple",
  "nature",
  "waterfall",
  "beach",
  "culture",
  "adventure",
  "food",
  "viewpoint",
];

const ZONE_ORDER: readonly Region[] = [
  "ubud",
  "highlands",
  "east",
  "north",
  "west",
  "south",
];

const ROUTE_PRESETS: readonly {
  id: string;
  label: string;
  ids: readonly string[];
  zones: readonly RouteZone[];
}[] = [
    {
      id: "preset-ubud",
      label: "Ubud Classics",
      ids: ["dest-tegallalang", "dest-tirta-empul", "dest-tegenungan"],
      zones: ["ubud"],
    },
    {
      id: "preset-east",
      label: "East Bali & Water Palaces",
      ids: ["dest-lempuyang", "dest-tirta-gangga", "dest-virgin-beach"],
      zones: ["east"],
    },
    {
      id: "preset-uluwatu",
      label: "Uluwatu Beaches & Sunset",
      ids: ["dest-melasti-beach", "dest-padang-padang", "dest-uluwatu-temple"],
      zones: ["south"],
    },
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
  const [openZones, setOpenZones] = useState<RouteZone[]>(["ubud"]);
  const [regionFilter, setRegionFilter] = useState<"all" | Region>("all");
  const [categoryFilter, setCategoryFilter] = useState<
    "All" | DestinationKind
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [starterSlug, setStarterSlug] = useState("");
  const [notes, setNotes] = useState("");
  const [dayById, setDayById] = useState<Record<string, number>>({});
  const [contact, setContact] = useState<ContactStepValue>(INITIAL_CONTACT);
  const [step1Errors, setStep1Errors] = useState<Record<string, string>>({});
  const [step2Errors, setStep2Errors] = useState<Record<string, string>>({});
  const [attempted1, setAttempted1] = useState(false);
  const [attempted2, setAttempted2] = useState(false);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
  const [previewDestination, setPreviewDestination] =
    useState<CustomDestination | null>(null);
  const [pendingFarDestination, setPendingFarDestination] =
    useState<CustomDestination | null>(null);
  const [autoConfigNotice, setAutoConfigNotice] = useState<string | null>(null);
  const [submitZoneVisible, setSubmitZoneVisible] = useState(false);
  const [loadedFromTourTitle, setLoadedFromTourTitle] = useState<string | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("fromTour");
    if (!slug) return;
    const matched = getTourBySlug(slug);
    if (!matched || matched.customDestinationIds.length === 0) return;

    const validDests = customDestinations.filter((d) =>
      matched.customDestinationIds.includes(d.id)
    );
    if (validDests.length === 0) return;

    const frame = window.requestAnimationFrame(() => {
      const uniqueRegions = Array.from(new Set(validDests.map((d) => d.region)));
      const legs = calculateRouteLegs(validDests);
      const needsMulti =
        uniqueRegions.length > 1 ||
        legs.maxLegKm > MAX_SAME_DAY_LEG_KM ||
        legs.totalKm > 75;
      setSelectedIds(validDests.map((d) => d.id));
      if (needsMulti) {
        const nextDays = Math.min(14, Math.max(2, uniqueRegions.length));
        setTripType("multi");
        setDays(nextDays);
        setDayById(autoGroupStopsByRegion(validDests, nextDays));
      } else {
        setTripType("single");
        setDayById({});
      }
      setDuration(
        matched.durationLabel.toLowerCase().includes("half") ? "half" : "full"
      );
      setOpenZones(uniqueRegions);
      setStarterSlug(matched.slug);
      setLoadedFromTourTitle(matched.title);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const nodes = document.querySelectorAll("[data-submit-zone]");
    if (nodes.length === 0) return;

    const intersecting = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target);
          else intersecting.delete(entry.target);
        }
        setSubmitZoneVisible(intersecting.size > 0);
      },
      { threshold: 0.08 }
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [step]);

  useEffect(() => {
    if (!mobilePreviewOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobilePreviewOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobilePreviewOpen]);

  const todayIso = useMemo(() => {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }, []);

  const selectedDestinations = useMemo(() => {
    const byId = new Map<string, CustomDestination>();
    for (const d of customDestinations) {
      byId.set(d.id, d);
    }
    return selectedIds
      .map((id) => byId.get(id))
      .filter((d): d is CustomDestination => Boolean(d));
  }, [selectedIds]);

  const normalizedDayById = useMemo(
    () =>
      normalizeDayAssignments(
        selectedIds,
        dayById,
        tripType === "multi" ? Math.max(2, days) : 1
      ),
    [selectedIds, dayById, tripType, days]
  );

  const zoneCounts = useMemo(() => {
    const counts: Partial<Record<RouteZone, number>> = {};
    for (const d of selectedDestinations) {
      counts[d.region] = (counts[d.region] ?? 0) + 1;
    }
    return counts;
  }, [selectedDestinations]);

  const groupedStops = useMemo(
    () =>
      groupStopsByDay(
        selectedDestinations,
        normalizedDayById,
        tripType === "multi" ? Math.max(2, days) : 1
      ),
    [selectedDestinations, normalizedDayById, tripType, days]
  );

  const singleDayLegs = useMemo(
    () => calculateRouteLegs(selectedDestinations),
    [selectedDestinations]
  );

  const totalRouteKm = useMemo(
    () =>
      groupedStops.reduce(
        (sum, g) => sum + calculateRouteLegs(g.stops).totalKm,
        0
      ),
    [groupedStops]
  );

  const dayGroupsInput = useMemo(() => {
    if (tripType !== "multi") return undefined;
    return groupedStops.map((g) => ({
      day: g.day,
      destinations: g.stops.map((s) => s.name),
      approxKm: calculateRouteLegs(g.stops).totalKm,
    }));
  }, [tripType, groupedStops]);

  const routeAnalysis = useMemo(
    () =>
      analyzeRoute(
        selectedDestinations.map((d) => d.region),
        {
          duration,
          tripType,
          stopCount: selectedDestinations.length,
          routeTotalKm: singleDayLegs.totalKm,
          maxLegKm: singleDayLegs.maxLegKm,
        }
      ),
    [selectedDestinations, duration, tripType, singleDayLegs]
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
        dayGroups: dayGroupsInput,
        approxRouteKm: tripType === "single" ? singleDayLegs.totalKm : undefined,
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
      dayGroupsInput,
      singleDayLegs.totalKm,
      notes,
    ]
  );

  const handleAutoSplitMultiDay = (
    targetDays: number,
    extraDestId?: string
  ) => {
    const nextIds =
      extraDestId && !selectedIds.includes(extraDestId)
        ? [...selectedIds, extraDestId]
        : [...selectedIds];
    const destMap = new Map(customDestinations.map((d) => [d.id, d]));
    const nextDests = nextIds
      .map((item) => destMap.get(item))
      .filter((d): d is CustomDestination => Boolean(d));
    const finalDays = Math.min(14, Math.max(2, targetDays));
    setTripType("multi");
    setDays(finalDays);
    setSelectedIds(nextIds);
    setDayById(autoGroupStopsByRegion(nextDests, finalDays));
    setPendingFarDestination(null);
    setPreviewDestination(null);
    setAutoConfigNotice(
      `Auto-configured as a ${finalDays}-day trip grouped by Bali region.`
    );
    if (attempted1) {
      validateStep1({
        tripType: "multi",
        days: finalDays,
        selectedIds: nextIds,
      });
    }
  };

  const toggleDestination = (id: string) => {
    const alreadySelected = selectedIds.includes(id);
    if (alreadySelected) {
      const nextIds = selectedIds.filter((item) => item !== id);
      setSelectedIds(nextIds);
      if (attempted1) {
        validateStep1({ selectedIds: nextIds });
      }
      return;
    }

    const dest = customDestinations.find((item) => item.id === id);
    if (!dest) return;

    if (tripType === "single" && selectedDestinations.length > 0) {
      const distEval = evaluateCandidateDistance(selectedDestinations, dest);
      if (distEval.exceedsDistanceLimit) {
        setPreviewDestination(null);
        setPendingFarDestination(dest);
        return;
      }

      if (distEval.isDifferentRegion) {
        const nextIds = [...selectedIds, id];
        const nextDests = [...selectedDestinations, dest];
        const prevStop = selectedDestinations[selectedDestinations.length - 1];
        const finalDays = 2;
        setTripType("multi");
        setDays(finalDays);
        setSelectedIds(nextIds);
        setDayById(autoGroupStopsByRegion(nextDests, finalDays));
        setAutoConfigNotice(
          `Switched to a 2-day trip automatically: ${dest.name} is in ${ZONE_LABELS[dest.region]} (~${distEval.distanceFromLastKm} km from ${prevStop.name}), so each Bali region stays on its own day.`
        );
        if (attempted1) {
          validateStep1({
            tripType: "multi",
            days: finalDays,
            selectedIds: nextIds,
          });
        }
        return;
      }
    }

    const nextIds = [...selectedIds, id];
    setSelectedIds(nextIds);

    if (tripType === "multi") {
      const dayLists = groupedStops.map((g) => g.stops);
      const { targetDay, needsNewDay } = findDayForCandidate(dayLists, dest);
      if (needsNewDay && targetDay > 14) {
        setAutoConfigNotice(
          "Maximum 14 days reached. Remove a stop before adding another Bali region."
        );
        return;
      }
      const nextDays = needsNewDay ? Math.min(14, Math.max(days, targetDay)) : days;
      if (needsNewDay) {
        setDays(nextDays);
      }
      setDayById((prev) => ({
        ...prev,
        [id]: Math.min(14, targetDay),
      }));
      if (needsNewDay || targetDay > 1) {
        const isNewRegion = !selectedDestinations.some(
          (s) => s.region === dest.region
        );
        if (isNewRegion) {
          setAutoConfigNotice(
            `Placed ${dest.name} (${ZONE_LABELS[dest.region]}) on Day ${targetDay} so each Bali region stays on its own day.`
          );
        }
      }
    }

    if (attempted1) {
      validateStep1({ selectedIds: nextIds });
    }
  };

  const handleReorderStops = (fromIndex: number, toIndex: number) => {
    setSelectedIds((prev) => reorderList(prev, fromIndex, toIndex));
  };

  const handleAssignDay = (id: string, day: number) => {
    setDayById((prev) => ({ ...prev, [id]: day }));
  };

  const handleAutoGroupByRegion = () => {
    setDayById(
      autoGroupStopsByRegion(selectedDestinations, Math.max(2, days))
    );
  };

  const handleZoneSelect = (zone: RouteZone) => {
    const hasMatchInCurrentFilter =
      categoryFilter === "All" ||
      customDestinations.some(
        (d) => d.region === zone && d.kind === categoryFilter
      );
    if (!hasMatchInCurrentFilter) {
      setCategoryFilter("All");
    }
    setOpenZones((prev) => (prev.includes(zone) ? prev : [...prev, zone]));
    window.requestAnimationFrame(() => {
      document
        .getElementById(`zone-section-${zone}`)
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  const toggleZoneAccordion = (zone: RouteZone) => {
    setOpenZones((prev) =>
      prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]
    );
  };

  const applyPreset = (ids: readonly string[], zones: readonly RouteZone[]) => {
    const nextIds = [...ids];
    setSelectedIds(nextIds);
    setOpenZones((prev) => Array.from(new Set([...prev, ...zones])));
    if (attempted1) {
      validateStep1({ selectedIds: nextIds });
    }
  };

  const applyPackageStarter = (slug: string) => {
    setStarterSlug(slug);
    if (!slug) return;
    const pkg = getTourBySlug(slug);
    if (!pkg || pkg.customDestinationIds.length === 0) return;
    const validDests = customDestinations.filter((d) =>
      pkg.customDestinationIds.includes(d.id)
    );
    if (validDests.length === 0) return;

    const nextIds = validDests.map((d) => d.id);
    const uniqueRegions = Array.from(new Set(validDests.map((d) => d.region)));
    const legs = calculateRouteLegs(validDests);
    const needsMulti =
      uniqueRegions.length > 1 ||
      legs.maxLegKm > MAX_SAME_DAY_LEG_KM ||
      legs.totalKm > 75;
    setSelectedIds(nextIds);
    if (needsMulti) {
      const nextDays = Math.min(14, Math.max(2, uniqueRegions.length));
      setTripType("multi");
      setDays(nextDays);
      setDayById(autoGroupStopsByRegion(validDests, nextDays));
      setAutoConfigNotice(
        `Loaded ${pkg.title} as a ${nextDays}-day plan because it crosses multiple Bali regions or exceeds the 45 km same-day limit.`
      );
    } else {
      setTripType("single");
      setDayById({});
    }
    setRegionFilter("all");
    setCategoryFilter("All");
    setOpenZones(uniqueRegions);
    setLoadedFromTourTitle(pkg.title);
    if (attempted1) {
      validateStep1({ selectedIds: nextIds });
    }
  };

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const totalSelectedHours = useMemo(
    () => selectedDestinations.reduce((sum, d) => sum + d.hours, 0),
    [selectedDestinations]
  );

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
    if (!ok) {
      focusFirstFieldError(errors, STEP1_FIELD_IDS);
      return;
    }
    if (routeAnalysis.isBlockedSingleDay) {
      setStep1Errors((prev) => ({
        ...prev,
        destinations:
          "Selected regions are too far apart for a 1-day trip. Click Auto-Configure Multi-Day or keep stops in nearby regions.",
      }));
      document
        .querySelector('[data-route-level="spread"]')
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setStep(2);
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
      dayGroups: dayGroupsInput,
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
    <>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <Card className="min-w-0 p-5 sm:p-7 lg:col-span-7">
          <InquiryWizard
            step={step}
            onNext={handleNext}
            onBack={() => setStep(1)}
            step1Content={
              <div className="min-w-0 space-y-6">
                {loadedFromTourTitle ? (
                  <div
                    role="status"
                    className="flex items-start justify-between gap-3 rounded-md border border-forest/30 bg-linen/75 px-3.5 py-2.5 text-xs sm:text-sm text-charcoal"
                  >
                    <p>
                      Loaded stops from{" "}
                      <strong className="font-semibold text-forest">
                        {loadedFromTourTitle}
                      </strong>
                      . Adjust any stop, date, or region below.
                    </p>
                    <button
                      type="button"
                      aria-label="Dismiss loaded route notice"
                      onClick={() => setLoadedFromTourTitle(null)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-ink-muted hover:text-charcoal cursor-pointer"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}

                {autoConfigNotice ? (
                  <div
                    role="status"
                    data-auto-config-notice
                    className="flex items-center justify-between gap-3 rounded-md border border-forest/35 bg-forest/8 px-4 py-3 text-xs sm:text-sm text-charcoal"
                  >
                    <p>{autoConfigNotice}</p>
                    <button
                      type="button"
                      aria-label="Dismiss auto-configure notice"
                      onClick={() => setAutoConfigNotice(null)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-ink-muted hover:text-charcoal cursor-pointer"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}

                <div className="space-y-2">
                  <span className="block text-sm font-semibold text-ink">
                    Trip length
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-paper-deep p-1">
                    <button
                      type="button"
                      onClick={() => {
                        const uniqueRegions = Array.from(
                          new Set(selectedDestinations.map((d) => d.region))
                        );
                        if (
                          uniqueRegions.length > 1 ||
                          singleDayLegs.maxLegKm > MAX_SAME_DAY_LEG_KM ||
                          singleDayLegs.totalKm > 75
                        ) {
                          setAutoConfigNotice(
                            "Keeping Multi-Day mode: your current stops span different Bali regions or exceed the 45 km / 75 km daily distance limit. Remove extra regions first to switch to a 1-day tour."
                          );
                          return;
                        }
                        setTripType("single");
                        if (attempted1) validateStep1({ tripType: "single" });
                      }}
                      className={`relative min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${tripType === "single"
                          ? "text-white"
                          : "text-ink hover:bg-surface/60"
                        }`}
                    >
                      {tripType === "single" ? (
                        <m.span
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
                        const distinctZones = new Set(
                          selectedDestinations.map((d) => d.region)
                        );
                        const hasAssignedOtherDays = Object.values(
                          normalizedDayById
                        ).some((d) => d > 1);
                        if (distinctZones.size > 1 && !hasAssignedOtherDays) {
                          setDayById(
                            autoGroupStopsByRegion(
                              selectedDestinations,
                              Math.max(2, days)
                            )
                          );
                        }
                        if (attempted1) validateStep1({ tripType: "multi" });
                      }}
                      className={`relative min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${tripType === "multi"
                          ? "text-white"
                          : "text-ink hover:bg-surface/60"
                        }`}
                    >
                      {tripType === "multi" ? (
                        <m.span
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
                          className={`relative min-h-[44px] rounded-md px-2.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${active
                              ? "text-white"
                              : "text-ink hover:bg-surface/60"
                            }`}
                        >
                          {active ? (
                            <m.span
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
                  zoneCounts={zoneCounts}
                  totalRouteKm={totalRouteKm}
                  onZoneSelect={handleZoneSelect}
                  onSwitchToFullDay={() => setDuration("full")}
                  onAutoSplitMultiDay={(recDays) =>
                    handleAutoSplitMultiDay(recDays)
                  }
                />

                <div
                  id="custom-destinations-section"
                  tabIndex={-1}
                  className="min-w-0 space-y-4 pt-1 focus:outline-none"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display text-lg sm:text-xl font-semibold text-ink flex items-center gap-2">
                        <span>Choose destinations</span>
                        <span className="inline-flex items-center gap-1 rounded-md border border-border bg-paper-deep px-2 py-0.5 font-sans text-xs font-semibold text-segara tabular-nums">
                          <AnimatePresence mode="popLayout" initial={false}>
                            <m.span
                              key={selectedIds.length}
                              initial={
                                prefersReduced
                                  ? { opacity: 0 }
                                  : { y: 6, opacity: 0 }
                              }
                              animate={{ y: 0, opacity: 1 }}
                              exit={
                                prefersReduced
                                  ? { opacity: 0 }
                                  : { y: -6, opacity: 0 }
                              }
                              transition={{ duration: 0.14 }}
                            >
                              {selectedIds.length}
                            </m.span>
                          </AnimatePresence>
                          <span>selected</span>
                        </span>
                      </h2>
                      <p className="text-xs text-ink-muted">
                        Pick a quick starter below or mix spots by Bali region.
                      </p>
                    </div>
                    {selectedIds.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => setSelectedIds([])}
                        className="inline-flex min-h-[44px] items-center px-2.5 text-xs font-semibold text-senja hover:underline cursor-pointer"
                      >
                        Clear all
                      </button>
                    ) : null}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="custom-package-starter"
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted"
                      >
                        Start from a package
                      </label>
                      <select
                        id="custom-package-starter"
                        value={starterSlug}
                        onChange={(e) => applyPackageStarter(e.target.value)}
                        className="min-h-[44px] w-full rounded-md border border-border bg-surface px-3 py-2 text-xs sm:text-sm font-medium text-charcoal focus:border-forest focus:outline-none cursor-pointer"
                      >
                        <option value="">Choose a tour package for Day 1...</option>
                        {tourPackages.map((pkg) => (
                          <option key={pkg.slug} value={pkg.slug}>
                            {pkg.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="custom-destination-search"
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted"
                      >
                        Search {customDestinations.length} destinations
                      </label>
                      <div className="relative">
                        <Search
                          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                          aria-hidden="true"
                        />
                        <input
                          id="custom-destination-search"
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search waterfall, Uluwatu, temple..."
                          className="min-h-[44px] w-full rounded-md border border-border bg-surface pl-9 pr-3 py-2 text-xs sm:text-sm text-charcoal placeholder:text-ink-muted/75 focus:border-forest focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    role="group"
                    aria-label="Filter destinations by region"
                    className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap gap-1.5"
                  >
                    {(["all", ...ZONE_ORDER] as const).map((r) => {
                      const active = regionFilter === r;
                      return (
                        <button
                          key={r}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setRegionFilter(r)}
                          className={`relative min-h-[40px] shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? "bg-forest text-white"
                              : "border border-border bg-surface text-charcoal hover:bg-linen"
                          }`}
                        >
                          {r === "all" ? "All Regions" : REGION_SHORT_LABELS[r]}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    role="group"
                    aria-label="Quick route starters"
                    className="space-y-1.5"
                  >
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Quick starters
                    </span>
                    <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1">
                      {ROUTE_PRESETS.map((preset) => {
                        const isMatched =
                          selectedIds.length === preset.ids.length &&
                          preset.ids.every((id) => selectedIds.includes(id));
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() =>
                              applyPreset(preset.ids, preset.zones)
                            }
                            className={`inline-flex min-h-[44px] shrink-0 items-center rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${isMatched
                                ? "border-segara bg-segara/10 text-segara"
                                : "border-border bg-paper hover:bg-paper-deep text-ink"
                              }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div
                    className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap gap-1.5 border-b border-border/70 pb-3"
                    role="group"
                    aria-label="Filter destinations by category"
                  >
                    {KINDS.map((cat) => {
                      const active = categoryFilter === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setCategoryFilter(cat)}
                          className={`relative min-h-[44px] shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold capitalize transition-colors cursor-pointer whitespace-nowrap ${active
                              ? "text-white"
                              : "text-ink hover:bg-paper-deep border border-border bg-surface"
                            }`}
                        >
                          {active ? (
                            <m.span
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

                  <div className="space-y-4 sm:space-y-6">
                    {ZONE_ORDER.filter(
                      (z) => regionFilter === "all" || regionFilter === z
                    ).map((zone) => {
                      const items = customDestinations.filter(
                        (d) =>
                          d.region === zone &&
                          (categoryFilter === "All" ||
                            d.kind === categoryFilter) &&
                          (normalizedSearch === "" ||
                            d.name.toLowerCase().includes(normalizedSearch) ||
                            d.kind.toLowerCase().includes(normalizedSearch) ||
                            ZONE_LABELS[d.region]
                              .toLowerCase()
                              .includes(normalizedSearch))
                      );
                      if (items.length === 0) return null;

                      const zonePickedCount = items.filter((d) =>
                        selectedIds.includes(d.id)
                      ).length;
                      const isExpanded =
                        regionFilter !== "all" ||
                        categoryFilter !== "All" ||
                        normalizedSearch !== "" ||
                        openZones.includes(zone);

                      return (
                        <div
                          key={zone}
                          id={`zone-section-${zone}`}
                          className="space-y-2.5"
                        >
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => toggleZoneAccordion(zone)}
                            className="flex w-full min-h-[48px] items-center justify-between border-b border-border pb-1.5 text-left cursor-pointer"
                          >
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-segara">
                              {ZONE_LABELS[zone]}
                            </span>
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted">
                              {zonePickedCount > 0 ? (
                                <span className="text-segara font-semibold">
                                  {zonePickedCount} selected
                                </span>
                              ) : (
                                <span>{items.length} spots</span>
                              )}
                              <ChevronDown
                                className={`h-4 w-4 transition-transform duration-200 ${
                                  isExpanded ? "rotate-180 text-segara" : ""
                                }`}
                                aria-hidden="true"
                              />
                            </span>
                          </button>

                          {isExpanded ? (
                            <div className="grid gap-2.5 sm:grid-cols-2">
                            {items.map((dest) => {
                              const selected = selectedIds.includes(dest.id);
                              const distEval =
                                !selected && selectedDestinations.length > 0
                                  ? evaluateCandidateDistance(
                                      selectedDestinations,
                                      dest
                                    )
                                  : null;
                              const isBlockedDistance = Boolean(
                                tripType === "single" &&
                                  distEval?.exceedsDistanceLimit
                              );
                              const isDiffRegionSingle = Boolean(
                                tripType === "single" &&
                                  !isBlockedDistance &&
                                  distEval?.isDifferentRegion
                              );
                              return (
                                <div
                                  key={dest.id}
                                  data-dest-card={dest.id}
                                  className={`flex min-w-0 overflow-hidden items-stretch rounded-md border transition-colors ${
                                    selected
                                      ? "border-segara bg-segara/8 shadow-xs"
                                      : isBlockedDistance
                                        ? "border-terracotta/45 bg-terracotta/5 opacity-90"
                                        : isDiffRegionSingle
                                          ? "border-olive/50 bg-[#EFF2E8]/60 hover:bg-[#EFF2E8]"
                                          : "border-border bg-surface hover:bg-paper-deep/55"
                                  }`}
                                >
                                  <button
                                    type="button"
                                    onClick={() => setPreviewDestination(dest)}
                                    aria-label={`View details for ${dest.name}`}
                                    className="flex min-w-0 flex-1 items-center gap-3 p-2.5 text-left cursor-pointer min-h-[68px]"
                                  >
                                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm bg-paper-deep">
                                      <Image
                                        src={dest.image}
                                        alt={dest.name}
                                        fill
                                        loading="lazy"
                                        sizes="48px"
                                        className="object-cover"
                                      />
                                    </div>

                                    <span className="min-w-0 flex-1 space-y-0.5 overflow-hidden">
                                      <span className="block text-sm font-semibold text-ink leading-snug">
                                        {dest.name}
                                      </span>
                                      <span className="block text-[11px] text-ink-muted capitalize tabular-nums">
                                        {dest.kind} / ~{dest.hours} hrs
                                        {distEval && distEval.distanceFromLastKm > 0 ? (
                                          <span
                                            className={`ml-1.5 font-semibold normal-case ${
                                              isBlockedDistance
                                                ? "text-terracotta"
                                                : isDiffRegionSingle
                                                  ? "text-olive"
                                                  : "text-forest"
                                            }`}
                                          >
                                            · ~{distEval.distanceFromLastKm} km
                                          </span>
                                        ) : null}
                                      </span>
                                      {isBlockedDistance ? (
                                        <span className="block text-[11px] font-semibold text-terracotta leading-snug">
                                          Too far for 1 day (max {MAX_SAME_DAY_LEG_KM} km)
                                        </span>
                                      ) : isDiffRegionSingle ? (
                                        <span className="block text-[11px] font-semibold text-olive leading-snug">
                                          Different region: auto-moves to Day 2
                                        </span>
                                      ) : (
                                        <span className="block truncate text-xs text-ink-muted/90">
                                          {dest.description}
                                        </span>
                                      )}
                                    </span>
                                  </button>

                                  <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked={selected}
                                    aria-disabled={isBlockedDistance || undefined}
                                    disabled={isBlockedDistance}
                                    aria-label={
                                      isBlockedDistance
                                        ? `${dest.name} unavailable on 1-day tour (over ${MAX_SAME_DAY_LEG_KM} km away)`
                                        : `Select ${dest.name}`
                                    }
                                    title={
                                      isBlockedDistance
                                        ? distEval?.blockReason ?? "Too far for 1 day"
                                        : undefined
                                    }
                                    onClick={() => toggleDestination(dest.id)}
                                    className={`flex min-w-[48px] shrink-0 items-center justify-center border-l border-border/70 px-2.5 transition-colors ${
                                      isBlockedDistance
                                        ? "cursor-not-allowed bg-terracotta/10 opacity-60"
                                        : "cursor-pointer hover:bg-linen/70"
                                    }`}
                                  >
                                    <m.span
                                      animate={{
                                        scale:
                                          selected && !prefersReduced ? 1.06 : 1,
                                      }}
                                      transition={{
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 26,
                                      }}
                                      className={`inline-flex h-5 w-5 items-center justify-center rounded-sm border transition-colors ${
                                        selected
                                          ? "border-segara bg-segara text-white"
                                          : isBlockedDistance
                                            ? "border-terracotta/50 bg-ivory text-transparent"
                                            : "border-border bg-paper text-transparent"
                                      }`}
                                    >
                                      <Check
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    </m.span>
                                  </button>
                                </div>
                              );
                            })}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:hidden">
                  <SelectedStopsPanel
                    stops={selectedDestinations}
                    tripType={tripType}
                    days={days}
                    duration={duration}
                    dayById={normalizedDayById}
                    onReorder={handleReorderStops}
                    onRemove={toggleDestination}
                    onAssignDay={handleAssignDay}
                    onAutoGroupByRegion={handleAutoGroupByRegion}
                  />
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

        <div className="min-w-0 space-y-4 lg:col-span-5 lg:sticky lg:top-24">
          {step === 1 ? (
            <>
              <div className="hidden lg:block">
                <SelectedStopsPanel
                  stops={selectedDestinations}
                  tripType={tripType}
                  days={days}
                  duration={duration}
                  dayById={normalizedDayById}
                  onReorder={handleReorderStops}
                  onRemove={toggleDestination}
                  onAssignDay={handleAssignDay}
                  onAutoGroupByRegion={handleAutoGroupByRegion}
                />
              </div>
              <LiveWhatsAppPreview message={previewMessage} />
            </>
          ) : (
            <Card tone="deep" className="p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-segara">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <p className="text-sm font-semibold">Almost done</p>
              </div>
              <p className="text-sm text-ink-muted">
                Fill in your name and WhatsApp number or email on the left, then
                send your custom itinerary straight to Wayan for a quote and
                route tips.
              </p>
            </Card>
          )}

          <Card tone="paper" className="p-4 text-xs leading-relaxed text-ink-muted">
            No fixed price calculator or upfront deposit. Wayan replies with an
            honest all-in car quote and practical timing advice for your stops.
          </Card>
        </div>
      </div>

      {/* Floating mobile summary bar for Custom Tour Step 1 */}
      {step === 1 && !submitZoneVisible ? (
        <div
          data-custom-mobile-bar
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-ivory/95 backdrop-blur-md px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-6px_18px_-8px_rgba(30,33,30,0.14)] lg:hidden"
        >
          <div className="mx-auto flex max-w-xl items-center justify-between gap-2.5">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-ink tabular-nums">
                {selectedIds.length}{" "}
                {selectedIds.length === 1 ? "stop" : "stops"} (~
                {Number(totalSelectedHours.toFixed(1))} hrs
                {totalRouteKm > 0 ? ` / ~${totalRouteKm} km` : ""})
              </p>
              <p className="truncate text-[11px] text-ink-muted">
                {routeAnalysis.title}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setMobilePreviewOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-xs font-semibold text-ink hover:bg-paper-deep cursor-pointer"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 text-whatsapp"
                  aria-hidden="true"
                />
                <span>Preview WA</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[44px] items-center rounded-md bg-segara px-4 py-2 text-xs font-semibold text-white hover:bg-segara-dark cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <DestinationDetailModal
        destination={previewDestination}
        selected={
          previewDestination
            ? selectedIds.includes(previewDestination.id)
            : false
        }
        distanceKm={
          previewDestination &&
          selectedDestinations.length > 0 &&
          !selectedIds.includes(previewDestination.id)
            ? evaluateCandidateDistance(selectedDestinations, previewDestination)
                .distanceFromLastKm
            : null
        }
        distanceBlockReason={
          previewDestination &&
          tripType === "single" &&
          selectedDestinations.length > 0 &&
          !selectedIds.includes(previewDestination.id)
            ? evaluateCandidateDistance(selectedDestinations, previewDestination)
                .blockReason
            : null
        }
        farDaysRecommended={
          previewDestination &&
          tripType === "single" &&
          selectedDestinations.length > 0 &&
          !selectedIds.includes(previewDestination.id)
            ? evaluateSingleDayCandidate(
                selectedDestinations.map((d) => d.region),
                previewDestination.region
              ).isFar ||
              evaluateCandidateDistance(selectedDestinations, previewDestination)
                .exceedsDistanceLimit
              ? Math.max(
                  2,
                  evaluateSingleDayCandidate(
                    selectedDestinations.map((d) => d.region),
                    previewDestination.region
                  ).recommendedDays
                )
              : null
            : null
        }
        onAutoSplitAndAdd={(recDays, destId) =>
          handleAutoSplitMultiDay(recDays, destId)
        }
        onToggle={toggleDestination}
        onClose={() => setPreviewDestination(null)}
      />

      <FarRouteAlertModal
        destination={pendingFarDestination}
        currentRegions={selectedDestinations.map((d) => d.region)}
        recommendedDays={
          pendingFarDestination
            ? evaluateSingleDayCandidate(
                selectedDestinations.map((d) => d.region),
                pendingFarDestination.region
              ).recommendedDays
            : 2
        }
        onAutoConfigureMultiDay={() => {
          if (!pendingFarDestination) return;
          const rec = evaluateSingleDayCandidate(
            selectedDestinations.map((d) => d.region),
            pendingFarDestination.region
          ).recommendedDays;
          handleAutoSplitMultiDay(rec, pendingFarDestination.id);
        }}
        onCancel={() => setPendingFarDestination(null)}
      />

      <AnimatePresence>
        {mobilePreviewOpen ? (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="WhatsApp message preview"
          >
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobilePreviewOpen(false)}
              className="fixed inset-0 bg-charcoal/60 backdrop-blur-xs"
            />
            <m.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="relative z-10 w-full max-w-lg rounded-t-lg border-t border-border bg-ivory p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <p className="font-display text-base font-semibold text-ink">
                  Your WhatsApp itinerary draft
                </p>
                <button
                  type="button"
                  onClick={() => setMobilePreviewOpen(false)}
                  aria-label="Close message preview"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <LiveWhatsAppPreview message={previewMessage} />
            </m.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
