import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const BASE_CONTROL =
  "w-full rounded-xl border bg-surface px-3.5 py-2.5 min-h-[44px] text-base text-ink placeholder:text-ink-muted/65 transition-colors focus:border-segara focus:outline-none";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({ hasError = false, className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        BASE_CONTROL,
        hasError ? "border-danger" : "border-border",
        className
      )}
      {...props}
    />
  );
}

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function Textarea({
  hasError = false,
  className,
  rows = 3,
  ...props
}: TextareaProps) {
  return (
    <textarea
      rows={rows}
      className={cn(
        BASE_CONTROL,
        "min-h-[96px] py-3",
        hasError ? "border-danger" : "border-border",
        className
      )}
      {...props}
    />
  );
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export function Select({
  hasError = false,
  className,
  children,
  ...props
}: SelectProps) {
  return (
    <select
      className={cn(
        BASE_CONTROL,
        hasError ? "border-danger" : "border-border",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
