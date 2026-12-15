"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface ChipProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "onAnimationStart" | "onDrag" | "onDragEnd" | "onDragStart"
  > {
  active?: boolean;
}

export function Chip({
  active = false,
  className,
  type = "button",
  children,
  ...props
}: ChipProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      type={type}
      aria-pressed={active}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 500, damping: 32 }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 min-h-[40px] text-sm font-medium border transition-colors cursor-pointer touch-manipulation",
        active
          ? "bg-segara text-white border-segara shadow-xs"
          : "bg-surface text-ink border-border hover:bg-paper-deep hover:border-ink/25",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
