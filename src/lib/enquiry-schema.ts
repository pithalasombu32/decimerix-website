import { z } from "zod";
import { packages, plans } from "@/config/pricing";
import { enquiryServices } from "@/config/services";

const serviceIds = enquiryServices.map((s) => s.value) as [string, ...string[]];
const volumeIds = ["unsure", ...packages.map((p) => p.id as string)] as [string, ...string[]];
const planIds = plans.map((p) => p.id) as [string, ...string[]];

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
  .pipe(z.string().regex(/^(\+?\d{10,15})$/, "Enter a valid phone number with 10 to 15 digits."));

const email = z
  .string({ error: "Email is required." })
  .trim()
  .toLowerCase()
  .max(254, "Email is too long.")
  .email("Enter a valid email address.");

const optionalEnum = (ids: [string, ...string[]]) => z.enum(ids).optional().or(z.literal(""));

export const enquirySchema = z.object({
  name: trimmed(2, 80, "Name"),
  businessName: z.string().trim().max(120, "Business name is too long.").optional().or(z.literal("")),
  email,
  phone,
  service: z.enum(serviceIds, { error: "Please select a service." }),
  /** Package volume band from the estimator or the form; optional. */
  volume: optionalEnum(volumeIds),
  /** Plan chosen in the estimator; optional. */
  plan: optionalEnum(planIds),
  message: trimmed(10, 2000, "Requirement description"),
  consent: z.literal(true, { error: "Please accept the privacy policy and terms to continue." }),
  /** Honeypot, must stay empty. */
  company_website: z.string().max(0).optional().or(z.literal("")),
  /** Client timestamp when the form was first shown, for the minimum fill time check. */
  startedAt: z.number().optional(),
});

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
