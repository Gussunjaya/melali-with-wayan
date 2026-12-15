"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-1.5">
      <span id={`${id}-label`} className="block text-sm font-semibold text-ink">
        {label}
      </span>
      <div
        className="flex items-center justify-between rounded-lg border border-border bg-surface px-2 py-1 min-h-[46px]"
        role="group"
        aria-labelledby={`${id}-label`}
      >
        <motion.button
          type="button"
          whileTap={value <= min || prefersReduced ? undefined : { scale: 0.92 }}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-paper-deep disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </motion.button>

        <div className="flex items-baseline gap-1 overflow-hidden px-2">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={prefersReduced ? { opacity: 0 } : { y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { y: -8, opacity: 0 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block text-base font-semibold text-ink tabular-nums"
            >
              {value}
            </motion.span>
          </AnimatePresence>
          {unitLabel ? (
            <span className="text-sm font-normal text-ink-muted">
              {unitLabel}
            </span>
          ) : null}
        </div>

        <motion.button
          type="button"
          whileTap={value >= max || prefersReduced ? undefined : { scale: 0.92 }}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-paper-deep disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      </div>
    </div>
  );
}
