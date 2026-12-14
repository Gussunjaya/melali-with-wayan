import type { ConversionCategory, UtmKey } from "@/data/types";
import type { ContactDetails } from "./validation";

const CATEGORY_LABELS: Record<ConversionCategory, string> = {
  fixed_tour: "Tour Package",
  custom_tour: "Custom Tour",
  airport_transfer: "Airport Transfer",
  general_contact: "General Inquiry",
};

export interface LeadEmailInput {
  category: ConversionCategory;
  subject: string;
  contact: ContactDetails;
  message: string;
  page: string;
  utm: Partial<Record<UtmKey, string>>;
  botcheck?: string;
}

export function getWeb3FormsKey(): string | null {
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  return key && key.length > 0 ? key : null;
}

export function buildLeadEmailPayload(
  input: LeadEmailInput,
  accessKey: string
): Record<string, string> {
  const label = CATEGORY_LABELS[input.category];
  const payload: Record<string, string> = {
    access_key: accessKey,
    subject: `New ${label} inquiry from ${input.contact.name} — ${input.subject}`,
    from_name: "Melali With Wayan Website",
    name: input.contact.name,
    inquiry_type: label,
    whatsapp_message: input.message,
    page: input.page,
    botcheck: input.botcheck ?? "",
  };

  if (input.contact.phone) {
    payload.phone = input.contact.phone;
  }
  if (input.contact.email) {
    payload.email = input.contact.email;
    payload.replyto = input.contact.email;
  }

  for (const [k, v] of Object.entries(input.utm)) {
    if (v) payload[k] = v;
  }

  return payload;
}

export function sendLeadEmail(input: LeadEmailInput): void {
  const key = getWeb3FormsKey();
  if (!key || typeof fetch !== "function") return;
  if (input.botcheck && input.botcheck.trim().length > 0) return;

  const body = JSON.stringify(buildLeadEmailPayload(input, key));
  try {
    void fetch("https://api.web3forms.com/submit", {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body,
    }).catch(() => {
      // Background lead relay must never block or disrupt WhatsApp handoff
    });
  } catch {
    // Ignore synchronous fetch exceptions in restricted environments
  }
}
