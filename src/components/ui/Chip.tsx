import type { ButtonHTMLAttributes, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function Chip({
  active = false,
  className,
  type = "button",
  children,
  ...props
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 min-h-[40px] text-sm font-medium border transition-colors cursor-pointer",
        active
          ? "bg-segara text-white border-segara shadow-xs"
          : "bg-surface text-ink border-border hover:bg-paper-deep",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "segara" | "senja" | "sand" | "dark";
}

const BADGE_TONES = {
  segara: "bg-segara/12 text-segara border-segara/25",
  senja: "bg-senja/12 text-senja border-senja/25",
  sand: "bg-paper-deep text-ink border-border",
  dark: "bg-ink text-paper border-ink",
};

export function Badge({
  tone = "sand",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
        BADGE_TONES[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
