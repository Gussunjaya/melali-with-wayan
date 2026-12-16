import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "surface" | "paper" | "deep" | "ink";
}

const TONE_CLASSES = {
  surface: "bg-surface border border-border text-charcoal",
  paper: "bg-ivory border border-border text-charcoal",
  deep: "bg-linen border border-border text-charcoal",
  ink: "bg-charcoal border border-white/12 text-ivory",
};

export function Card({
  tone = "surface",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div className={cn("rounded-md", TONE_CLASSES[tone], className)} {...props}>
      {children}
    </div>
  );
}
