import { z } from "zod";
import { volumeBands } from "@/config/pricing";
import { serviceOptions } from "@/config/services";

const serviceIds = serviceOptions.map((s) => s.value) as [string, ...string[]];
const bandIds = volumeBands.map((b) => b.value) as [string, ...string[]];

const trimmed = (min: number, max: number, label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(min, min <= 1 ? `${label} is required.` : `${label} must be at least ${min} characters.`)
    .max(max, `${label} must be at most ${max} characters.`);

/** Indian mobile or landline, or international format. Spaces, dashes and brackets allowed. */
const phone = z
  .string({ error: "Phone number is required." })
  .trim()
  .transform((v) => v.replace(/[\s\-()]/g, ""))
  .pipe(
    z
      .string()
      .regex(/^(\+?\d{10,15})$/, "Enter a valid phone number with 10 to 15 digits."),
  );

const email = z
  .string({ error: "Email is required." })
  .trim()
  .toLowerCase()
  .max(254, "Email is too long.")
  .email("Enter a valid email address.");

const consent = z.literal(true, { error: "Please accept the privacy policy to continue." });

/** Anti spam fields, checked on the server only. */
const antiSpam = {
  company_website: z.string().max(0).optional().or(z.literal("")), // honeypot, must stay empty
  startedAt: z.number().optional(),
};

const count = (label: string, max: number) =>
  z.coerce
    .number({ error: `${label} must be a number.` })
    .int(`${label} must be a whole number.`)
    .min(0, `${label} cannot be negative.`)
    .max(max, `${label} must be ${max} or fewer.`);

export const contactSchema = z.object({
  type: z.literal("contact"),
  name: trimmed(2, 80, "Name"),
  businessName: z.string().trim().max(120, "Business name is too long.").optional().or(z.literal("")),
  email,
  phone,
  service: z.enum(serviceIds, { error: "Please select a service." }),
  message: trimmed(10, 2000, "Requirement description"),
  consent,
  ...antiSpam,
});

export const quoteSchema = z.object({
  type: z.literal("quote"),
  businessName: trimmed(2, 120, "Business name"),
  name: trimmed(2, 80, "Contact person"),
  email,
  phone,
  businessType: trimmed(2, 60, "Business type"),
  volume: z.enum(bandIds, { error: "Please select your monthly transaction volume." }),
  bankAccounts: count("Number of bank accounts", 100).refine((n) => n >= 1, "Enter at least 1 bank account."),
  gstRegistrations: count("Number of GST registrations", 50),
  branches: count("Number of branches or locations", 200).refine((n) => n >= 1, "Enter at least 1 location."),
  software: trimmed(2, 60, "Accounting software"),
  inventory: z.boolean(),
  payroll: z.boolean(),
  reportingFrequency: z.enum(["monthly", "quarterly", "none"]),
  services: z
    .array(z.enum(serviceIds))
    .min(1, "Select at least one service.")
    .max(serviceIds.length),
  notes: z.string().trim().max(2000, "Additional requirements must be at most 2,000 characters.").optional().or(z.literal("")),
  consent,
  ...antiSpam,
});

export const enquirySchema = z.discriminatedUnion("type", [contactSchema, quoteSchema]);

export type ContactInput = z.infer<typeof contactSchema>;
export type QuoteInput = z.infer<typeof quoteSchema>;
export type EnquiryInput = z.infer<typeof enquirySchema>;

/** Flatten zod issues into { field: message } for form display. */
export const fieldErrors = (error: z.ZodError): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
};
