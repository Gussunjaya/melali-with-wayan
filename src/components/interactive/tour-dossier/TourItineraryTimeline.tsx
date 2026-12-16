import Image from "next/image";
import { getStopInfo } from "@/data/destination-descriptions";
import type { TourScheduleItem } from "@/data/types";

export interface TourItineraryTimelineProps {
  stops: string[];
  schedule?: TourScheduleItem[];
}

export function TourItineraryTimeline({
  stops,
  schedule,
}: TourItineraryTimelineProps) {
  const hasSchedule = Boolean(schedule && schedule.length > 0);
  if (!hasSchedule && stops.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="font-display text-xl font-semibold text-charcoal">
        {hasSchedule ? "Schedule and route stops" : "Route stops"}
      </h3>

      {hasSchedule && schedule ? (
        <div className="space-y-6">
          <ol className="relative space-y-4 border-l border-border pl-5 sm:pl-6">
            {schedule.map((item, idx) => {
              const info = getStopInfo(item.activity);
              const showScheduleDesc =
                Boolean(info.image) ||
                /briefing|summit|breakfast|coffee|dolphin|snorkeling|black lava/i.test(
                  item.activity
                );
              return (
                <li key={`${item.time}-${idx}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[29px] top-1.5 h-2 w-2 bg-forest"
                  />
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest tabular-nums">
                      {item.time}
                    </p>
                    <p className="text-sm sm:text-base font-medium text-charcoal leading-snug">
                      {item.activity}
                    </p>
                    {showScheduleDesc ? (
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {info.description}
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>

          {stops.length > 0 ? (
            <div className="rounded-md border border-border bg-surface p-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                What happens on this trip
              </p>
              <ul className="space-y-3">
                {stops.map((stop) => {
                  const info = getStopInfo(stop);
                  return (
                    <li key={stop} className="flex items-start gap-3">
                      {info.image ? (
                        <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-sm border border-border bg-linen">
                          <Image
                            src={info.image}
                            alt={stop}
                            fill
                            loading="lazy"
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                      ) : null}
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="text-sm font-medium text-charcoal leading-snug">
                          {stop}
                        </p>
                        <p className="text-xs text-ink-muted leading-relaxed">
                          {info.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
      ) : (
        <ol className="relative space-y-4 border-l border-border pl-5 sm:pl-6">
          {stops.map((stop) => {
            const info = getStopInfo(stop);
            return (
              <li
                key={stop}
                data-stop-detail
                className="relative flex items-start justify-between gap-3"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[29px] top-2 h-2 w-2 bg-forest"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-sm sm:text-base font-medium text-charcoal leading-snug">
                    {stop}
                  </p>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {info.description}
                  </p>
                </div>
                {info.image ? (
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-sm border border-border bg-linen">
                    <Image
                      src={info.image}
                      alt={stop}
                      fill
                      loading="lazy"
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
