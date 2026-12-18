import { z } from "zod";

export function sanitizeText(input: string, maxLen: number): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, maxLen);
}

export function isPastDate(iso: string, today: Date = new Date()): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const localToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  const picked = new Date(year, month - 1, day);
  if (
    picked.getFullYear() !== year ||
    picked.getMonth() !== month - 1 ||
    picked.getDate() !== day
  ) {
    return true;
  }
  return picked.getTime() < localToday.getTime();
}

const futureDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a valid date")
  .refine((val) => !isPastDate(val), {
    message: "Please choose today or a future date",
  });

const optionalDateSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === "" || (/^\d{4}-\d{2}-\d{2}$/.test(val) && !isPastDate(val)),
    { message: "Please choose today or a future date" }
  );

const pickupSchema = z
  .string()
  .transform((v) => sanitizeText(v, 140))
  .refine((v) => v.length >= 2, {
    message: "Please enter your hotel name or pickup area",
  });

const notesSchema = z
  .string()
  .optional()
  .default("")
  .transform((v) => sanitizeText(v, 500));

export const fixedTourSchema = z.object({
  packageId: z.string().min(1),
  packageTitle: z.string().min(1),
  date: futureDateSchema,
  pax: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest is required")
    .max(8, "Please select up to 8 guests"),
  pickupLocation: pickupSchema,
  notes: notesSchema,
});

export type FixedTourInquiry = z.infer<typeof fixedTourSchema>;

export const customTourSchema = z
  .object({
    tripType: z.enum(["single", "multi"]),
    days: z.coerce.number().int().min(1).max(14),
    startDate: futureDateSchema,
    duration: z.enum(["half", "full", "flexible"]),
    pax: z.coerce
      .number()
      .int()
      .min(1, "At least 1 guest is required")
      .max(8, "Please select up to 8 guests"),
    pickupLocation: pickupSchema,
    destinations: z
      .array(z.string().min(1))
      .min(1, "Please select at least 1 destination"),
    notes: notesSchema,
  })
  .superRefine((data, ctx) => {
    if (data.tripType === "multi" && data.days < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["days"],
        message: "Multi-day trips need at least 2 consecutive days",
      });
    }
  });

export type CustomTourInquiry = z.infer<typeof customTourSchema>;

export const airportTransferSchema = z
  .object({
    direction: z.enum(["pickup", "dropoff", "point-to-point"]),
    date: futureDateSchema,
    time: z
      .string()
      .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Please select a pickup time"),
    flightNumber: z
      .string()
      .optional()
      .default("")
      .transform((v) => sanitizeText(v, 12).toUpperCase())
      .refine((v) => v === "" || /^[A-Z0-9 ]{2,10}$/.test(v), {
        message: "Flight number should look like GA 404 or SQ 938",
      }),
    hotelArea: z
      .string()
      .transform((v) => sanitizeText(v, 140))
      .refine((v) => v.length >= 2, {
        message: "Please enter a location (hotel, villa, harbor, or area)",
      }),
    dropoffLocation: z
      .string()
      .optional()
      .default("")
      .transform((v) => sanitizeText(v, 140)),
    pax: z.coerce
      .number()
      .int()
      .min(1, "At least 1 passenger is required")
      .max(8, "Please select up to 8 passengers"),
    luggage: z.coerce
      .number()
      .int()
      .min(0, "Luggage count cannot be negative")
      .max(12, "Please select up to 12 bags"),
    notes: notesSchema,
  })
  .superRefine((data, ctx) => {
    if (data.direction === "point-to-point") {
      if (data.dropoffLocation.length < 2) {
        ctx.addIssue({
          code: "custom",
          path: ["dropoffLocation"],
          message:
            "Please enter your drop-off location (hotel, villa, harbor, or place)",
        });
        return;
      }
      if (
        data.hotelArea.trim().toLowerCase() ===
        data.dropoffLocation.trim().toLowerCase()
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["dropoffLocation"],
          message: "Pickup and drop-off locations should be different",
        });
      }
    }
  });

export type AirportTransferInquiry = z.infer<typeof airportTransferSchema>;

export const generalContactSchema = z.object({
  preferredDate: optionalDateSchema,
  message: z
    .string()
    .transform((v) => sanitizeText(v, 1000))
    .refine((v) => v.length >= 5, {
      message: "Please write a short question or trip note (at least 5 characters)",
    }),
});

export type GeneralContactInquiry = z.infer<typeof generalContactSchema>;

export const contactDetailsSchema = z
  .object({
    name: z
      .string()
      .transform((v) => sanitizeText(v, 80))
      .refine((v) => v.length >= 2, {
        message: "Please enter your name",
      }),
    phone: z
      .string()
      .optional()
      .default("")
      .transform((v) => sanitizeText(v, 24))
      .refine((v) => v === "" || /^\+?[0-9 ()-]{6,20}$/.test(v), {
        message: "Please enter a valid WhatsApp or phone number",
      }),
    email: z
      .string()
      .optional()
      .default("")
      .transform((v) => sanitizeText(v, 120))
      .refine((v) => v === "" || z.string().email().safeParse(v).success, {
        message: "Please enter a valid email address",
      }),
  })
  .superRefine((data, ctx) => {
    if (!data.phone && !data.email) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Please add your WhatsApp number or email",
      });
    }
  });

export type ContactDetails = z.infer<typeof contactDetailsSchema>;

export function getFieldErrors<T>(
  result: { success: boolean; error?: z.ZodError<T> }
): Record<string, string> {
  if (result.success || !result.error) return {};
  const map: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!map[key]) {
      map[key] = issue.message;
    }
  }
  return map;
}
