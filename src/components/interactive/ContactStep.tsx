"use client";

import { ArrowLeft, Lock } from "lucide-react";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";

export interface ContactStepValue {
  name: string;
  phone: string;
  email: string;
  botcheck: string;
}

export interface ContactStepProps {
  value: ContactStepValue;
  errors: Record<string, string>;
  onChange: (next: ContactStepValue) => void;
  onBack: () => void;
}

export function ContactStep({
  value,
  errors,
  onChange,
  onBack,
}: ContactStepProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-semibold text-charcoal">
            Your contact details
          </h3>
          <p className="text-sm text-ink-muted">
            Only your name is included in the WhatsApp message. Your number or
            email is sent privately for confirmation.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-charcoal hover:bg-linen cursor-pointer min-h-[44px] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Edit trip
        </button>
      </div>

      <Field id="guest-name" label="Your Name" required error={errors.name}>
        <Input
          id="guest-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="e.g. Sarah Miller"
          value={value.name}
          hasError={Boolean(errors.name)}
          onChange={(e) => onChange({ ...value, name: e.target.value })}
        />
      </Field>

      <div className="rounded-md border border-border bg-linen/55 p-3.5 space-y-3">
        <p className="text-xs font-medium text-ink-muted">
          Add your WhatsApp number or email (at least one is required):
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="guest-phone"
            label="WhatsApp / Phone Number"
            error={errors.phone}
          >
            <Input
              id="guest-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              spellCheck={false}
              placeholder="e.g. +61 412 345 678"
              value={value.phone}
              hasError={Boolean(errors.phone)}
              onChange={(e) => onChange({ ...value, phone: e.target.value })}
            />
          </Field>

          <Field id="guest-email" label="Email Address" error={errors.email}>
            <Input
              id="guest-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="e.g. sarah@example.com"
              value={value.email}
              hasError={Boolean(errors.email)}
              onChange={(e) => onChange({ ...value, email: e.target.value })}
            />
          </Field>
        </div>
      </div>

      {/* Honeypot field to filter automated bots */}
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={value.botcheck}
        onChange={(e) => onChange({ ...value, botcheck: e.target.value })}
        className="hidden"
      />

      <p className="flex items-center gap-1.5 text-xs text-ink-muted">
        <Lock className="h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
        <span>We only use your details to reply to your inquiry.</span>
      </p>
    </div>
  );
}
