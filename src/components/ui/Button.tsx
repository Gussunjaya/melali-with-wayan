"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "whatsapp"
  | "outline"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-segara text-white hover:bg-segara-dark shadow-xs border border-transparent",
  secondary:
    "bg-senja text-white hover:bg-[#933F12] shadow-xs border border-transparent",
  whatsapp:
    "bg-whatsapp text-white hover:bg-whatsapp-dark shadow-xs border border-transparent",
  outline:
    "bg-surface text-ink border border-border hover:bg-paper-deep hover:border-ink/30",
  ghost:
    "bg-transparent text-ink hover:bg-paper-deep border border-transparent",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-sm",
  md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-base",
  lg: "min-h-[50px] px-6 py-3 text-base",
};

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  type = "button",
  disabled,
  children,
  ...props
}: ButtonProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileTap={disabled || prefersReduced ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 460, damping: 30 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-[-0.01em] transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation",
        !disabled && "hover:-translate-y-[1px] hover:shadow-sm",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
