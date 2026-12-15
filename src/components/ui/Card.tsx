import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "surface" | "paper" | "deep" | "ink";
}

const TONE_CLASSES = {
  surface:
    "bg-surface border border-border text-ink shadow-[0_10px_30px_-10px_rgba(18,33,48,0.08)]",
  paper: "bg-paper border border-border text-ink",
  deep: "bg-paper-deep border border-border text-ink",
  ink: "bg-ink border border-white/12 text-paper",
};

export function Card({
  tone = "surface",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div className={cn("rounded-xl", TONE_CLASSES[tone], className)} {...props}>
      {children}
    </div>
  );
}
