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
        <ol className="relative space-y-4 border-l border-border pl-5 sm:pl-6">
          {schedule.map((item, idx) => (
            <li key={`${item.time}-${idx}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[29px] top-1.5 h-2 w-2 bg-forest"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest tabular-nums">
                  {item.time}
                </p>
                <p className="text-sm sm:text-base text-charcoal leading-snug">
                  {item.activity}
                </p>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <ol className="relative space-y-3.5 border-l border-border pl-5 sm:pl-6">
          {stops.map((stop) => (
            <li key={stop} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[29px] top-2 h-2 w-2 bg-forest"
              />
              <p className="text-sm sm:text-base font-medium text-charcoal leading-snug">
                {stop}
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
