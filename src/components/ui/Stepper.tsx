"use client";

import { Minus, Plus } from "lucide-react";

export interface StepperProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  unitLabel?: string;
  onChange: (next: number) => void;
}

export function Stepper({
  id,
  label,
  value,
  min,
  max,
  unitLabel,
  onChange,
}: StepperProps) {
  return (
    <div className="space-y-1.5">
      <span id={`${id}-label`} className="block text-sm font-semibold text-ink">
        {label}
      </span>
      <div
        className="flex items-center justify-between rounded-xl border border-border bg-surface px-2 py-1 min-h-[46px]"
        role="group"
        aria-labelledby={`${id}-label`}
      >
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-paper-deep disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="text-base font-semibold text-ink tabular-nums">
          {value}
          {unitLabel ? (
            <span className="ml-1 text-sm font-normal text-ink-muted">
              {unitLabel}
            </span>
          ) : null}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-paper-deep disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
