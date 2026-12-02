"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { enquirySchema, fieldErrors } from "@/lib/enquiry-schema";
import { enquiryServices } from "@/config/services";
import { plans, volumeOptions } from "@/config/pricing";
import { site } from "@/config/site";
import { trackEnquiry } from "@/lib/analytics";
import { Consent, FormAlert, Honeypot, SelectField, TextArea, TextField } from "./fields";
import { focusFirstError, submitEnquiry } from "./submit";
import { buttonClass } from "../ui";

const volumeChoices = [...volumeOptions, { value: "unsure", label: "Not sure" }];

const empty = { name: "", businessName: "", email: "", phone: "", service: "", volume: "", message: "" };
type Field = keyof typeof empty;

/**
 * Enquiry form used on /contact and /gst-filing.
 * Prefills from ?service=, ?volume= and ?plan= (set by package cards and the estimator).
 */
export function ContactForm({ defaultService = "", source = "contact" }: { defaultService?: string; source?: string }) {
  const params = useSearchParams();
  const [values, setValues] = useState({ ...empty, service: defaultService });
  const [plan, setPlan] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ kind: "success" | "error"; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const startedAt = useRef<number>(0);

  useEffect(() => {
    startedAt.current = Date.now();
    const s = params.get("service");
    const v = params.get("volume");
    const p = params.get("plan");
    setValues((cur) => ({
      ...cur,
      ...(s && enquiryServices.some((o) => o.value === s) ? { service: s } : {}),
      ...(v && volumeChoices.some((o) => o.value === v) ? { volume: v } : {}),
    }));
    if (p && plans.some((o) => o.id === p)) setPlan(p);
  }, [params]);

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors(({ [k]: _removed, ...rest }) => rest);
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const payload = { ...values, plan, consent, company_website: honeypot, startedAt: startedAt.current };
    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    setSubmitting(true);
    const res = await submitEnquiry(payload);
    setSubmitting(false);
    if (res.ok) {
      setStatus({ kind: "success", message: res.message });
      trackEnquiry({ form: source, service: values.service, volume: values.volume || null });
      setValues({ ...empty, service: defaultService });
      setPlan("");
      setConsent(false);
      setErrors({});
      startedAt.current = Date.now();
    } else {
      setErrors(res.errors ?? {});
      setStatus({ kind: "error", message: res.message });
      if (res.errors) focusFirstError(res.errors);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5" aria-label="Enquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="name" label="Your name" autoComplete="name" required value={values.name} onChange={set("name")} error={errors.name} />
        <TextField
          id="businessName"
          label="Business name"
          autoComplete="organization"
          value={values.businessName}
          onChange={set("businessName")}
          error={errors.businessName}
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={set("email")}
          error={errors.email}
        />
        <TextField
          id="phone"
          label="Phone or WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          required
          value={values.phone}
          onChange={set("phone")}
          error={errors.phone}
        />
        <SelectField
          id="service"
          label="Service"
          required
          options={enquiryServices}
          value={values.service}
          onChange={set("service")}
          error={errors.service}
        />
        <SelectField
          id="volume"
          label="Transactions a month"
          placeholder="Select if known"
          options={volumeChoices}
          value={values.volume}
          onChange={set("volume")}
          error={errors.volume}
        />
      </div>
      <TextArea
        id="message"
        label="What do you need?"
        required
        placeholder="For example: private limited company on Zoho Books, about 150 transactions a month, need bookkeeping and GST filing."
        value={values.message}
        onChange={set("message")}
        error={errors.message}
        maxLength={2000}
      />
      <Consent
        checked={consent}
        onChange={(v) => {
          setConsent(v);
          if (errors.consent) setErrors(({ consent: _c, ...r }) => r);
        }}
        error={errors.consent}
      />
      <Honeypot value={honeypot} onChange={setHoneypot} />

      {status && (
        <FormAlert kind={status.kind}>
          {status.message}
          {status.kind === "error" && (
            <span className="mt-1 block">
              You can also email{" "}
              <a className="font-semibold underline" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
              .
            </span>
          )}
        </FormAlert>
      )}

      <button type="submit" disabled={submitting} className={buttonClass("primary", "lg", "w-full sm:w-auto sm:justify-self-start")}>
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            Sending
          </>
        ) : (
          "Send enquiry"
        )}
      </button>
    </form>
  );
}
