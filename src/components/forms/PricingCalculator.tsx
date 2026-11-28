"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  engagementCategory,
  pricingSettings,
  tierForBand,
  tierPriceLabel,
  volumeBands,
  type ScopeInput,
} from "@/config/pricing";
import { businessTypes, coreServices, serviceOptions, softwareOptions } from "@/config/services";
import { site, whatsappHref } from "@/config/site";
import { quoteSchema, fieldErrors } from "@/lib/enquiry-schema";
import { track } from "@/lib/analytics";
import { Icon } from "../Icon";
import { buttonClass } from "../ui";
import { Consent, FormAlert, Honeypot, SelectField, TextArea, TextField, YesNo } from "./fields";
import { focusFirstError, submitEnquiry } from "./submit";

const tierDefaultBand: Record<string, string> = {
  starter: "51-100",
  growth: "101-200",
  business: "301-450",
  professional: "601-800",
  enterprise: "1001+",
};

const initial = {
  businessName: "",
  name: "",
  email: "",
  phone: "",
  businessType: "",
  volume: "",
  bankAccounts: "1",
  gstRegistrations: "1",
  branches: "1",
  software: "",
  reportingFrequency: "monthly" as ScopeInput["reportingFrequency"],
  notes: "",
};

type Submitted = {
  tierName: string;
  tierRange: string;
  tierPrice: string;
  category: ReturnType<typeof engagementCategory>;
  services: string[];
  delivered: boolean;
  message: string;
};

const label = (id: string) => serviceOptions.find((s) => s.value === id)?.label ?? id;

export function PricingCalculator() {
  const params = useSearchParams();
  const [v, setV] = useState(initial);
  const [inventory, setInventory] = useState(false);
  const [payroll, setPayroll] = useState(false);
  const [selected, setSelected] = useState<string[]>(["bookkeeping", "gst"]);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Submitted | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const startedAt = useRef(0);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    const t = params.get("tier");
    if (t && tierDefaultBand[t]) setV((s) => ({ ...s, volume: s.volume || tierDefaultBand[t] }));
  }, [params]);

  const clearError = (k: string) => errors[k] && setErrors(({ [k]: _r, ...rest }) => rest);
  const set = (k: keyof typeof initial) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    clearError(k);
  };
  const toggle = (id: string) => {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    clearError("services");
  };

  const num = (s: string) => Math.max(0, Number.parseInt(s, 10) || 0);
  const scope: ScopeInput = {
    bankAccounts: num(v.bankAccounts),
    gstRegistrations: num(v.gstRegistrations),
    branches: num(v.branches),
    inventory,
    payroll,
    services: selected,
    reportingFrequency: v.reportingFrequency,
  };
  const tier = v.volume ? tierForBand(v.volume) : null;
  const category = engagementCategory(scope);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    const payload = {
      type: "quote" as const,
      ...v,
      bankAccounts: v.bankAccounts,
      gstRegistrations: v.gstRegistrations,
      branches: v.branches,
      inventory,
      payroll,
      services: selected,
      consent,
      company_website: honeypot,
      startedAt: startedAt.current,
    };
    const parsed = quoteSchema.safeParse(payload);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    setSubmitting(true);
    const res = await submitEnquiry(parsed.data);
    setSubmitting(false);
    if (!res.ok && res.errors) {
      setErrors(res.errors);
      setFormError(res.message);
      focusFirstError(res.errors);
      return;
    }
    const t = tierForBand(parsed.data.volume);
    setResult({
      tierName: t.name,
      tierRange: t.rangeLabel,
      tierPrice: tierPriceLabel(t),
      category: engagementCategory(scope),
      services: selected,
      delivered: res.ok,
      message: res.message,
    });
    track("quote_submitted", { tier: t.id, category: category.id, delivered: res.ok });
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    resultRef.current?.focus();
  }

  if (result) {
    return (
      <div ref={resultRef} tabIndex={-1} className="scroll-mt-28 outline-none">
        <div className="rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-10">
          <div className="flex items-center gap-3">
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${result.delivered ? "bg-brand-100 text-brand-600" : "bg-orange-100 text-orange-700"}`}>
              <Icon name={result.delivered ? "check" : "mail"} className="h-5 w-5" />
            </span>
            <h3 className="text-2xl font-bold">Your indicative engagement summary</h3>
          </div>

          <div className="mt-5">
            <FormAlert kind={result.delivered ? "success" : "error"}>
              {result.delivered
                ? result.message
                : `${result.message} Your summary is shown below so you can share it with us directly.`}
            </FormAlert>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <dt className="text-sm font-medium text-muted">Transaction volume tier</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-navy-800">{result.tierName}</dd>
              <dd className="text-sm">{result.tierRange}</dd>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <dt className="text-sm font-medium text-muted">Engagement category</dt>
              <dd className="mt-1 font-display text-xl font-bold text-navy-800">{result.category.label}</dd>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <dt className="text-sm font-medium text-muted">Indicative fee</dt>
              <dd className="mt-1 font-display text-xl font-bold text-navy-800">{result.tierPrice}</dd>
            </div>
          </dl>

          <p className="mt-5 leading-relaxed">{result.category.description}</p>

          <h4 className="mt-8 text-sm font-bold uppercase tracking-wider text-muted">Selected services</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {result.services.map((s) => (
              <li key={s} className="rounded-full bg-brand-50 px-3.5 py-1.5 text-sm font-semibold text-brand-700">
                {label(s)}
              </li>
            ))}
          </ul>

          <p className="mt-8 flex items-start gap-3 rounded-xl border border-navy-800/10 bg-navy-800/[0.03] p-4 text-[0.9375rem] text-navy-800">
            <Icon name="doc" className="mt-0.5 h-5 w-5 shrink-0" />
            <span>
              <strong>This is not a quotation.</strong> The final monthly fee will be confirmed after we review your
              transaction volume and scope of work. {pricingSettings.taxNote}
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact?service=custom" className={buttonClass("primary", "lg")}>
              Request Custom Quote
            </Link>
            <a
              href={whatsappHref(
                `Hello Decimerix team, I used the pricing calculator. Tier: ${result.tierName}. Category: ${result.category.label}. Services: ${result.services.map(label).join(", ")}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("secondary", "lg")}
            >
              <Icon name="whatsapp" className="h-5 w-5 text-[#1f8f4e]" /> Discuss on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                startedAt.current = Date.now();
              }}
              className={buttonClass("ghost", "lg")}
            >
              Start a new estimate
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <form onSubmit={onSubmit} noValidate className="relative grid gap-8 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8" aria-label="Pricing enquiry calculator">
        <fieldset className="grid gap-5">
          <legend className="mb-1 flex items-center gap-3 font-display text-lg font-bold text-navy-800">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-navy-800 text-sm text-white">1</span>
            Your business
          </legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField id="businessName" label="Business name" autoComplete="organization" required value={v.businessName} onChange={set("businessName")} error={errors.businessName} />
            <TextField id="name" label="Contact person" autoComplete="name" required value={v.name} onChange={set("name")} error={errors.name} />
            <TextField id="email" label="Email" type="email" inputMode="email" autoComplete="email" required value={v.email} onChange={set("email")} error={errors.email} />
            <TextField id="phone" label="Phone number" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" required value={v.phone} onChange={set("phone")} error={errors.phone} />
          </div>
          <SelectField
            id="businessType"
            label="Business type"
            required
            options={businessTypes.map((b) => ({ value: b, label: b }))}
            value={v.businessType}
            onChange={set("businessType")}
            error={errors.businessType}
          />
        </fieldset>

        <fieldset className="grid gap-5 border-t border-line pt-8">
          <legend className="mb-1 flex items-center gap-3 font-display text-lg font-bold text-navy-800">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-navy-800 text-sm text-white">2</span>
            Volume and complexity
          </legend>
          <SelectField
            id="volume"
            label="Estimated monthly transactions"
            required
            options={volumeBands.map((b) => ({ value: b.value, label: b.label }))}
            value={v.volume}
            onChange={set("volume")}
            error={errors.volume}
            hint="Count sales invoices, purchase bills, expenses, receipts and payments in a typical month."
          />
          <div className="grid gap-5 sm:grid-cols-3">
            <TextField id="bankAccounts" label="Bank accounts" type="number" inputMode="numeric" min={1} max={100} required value={v.bankAccounts} onChange={set("bankAccounts")} error={errors.bankAccounts} />
            <TextField id="gstRegistrations" label="GST registrations" type="number" inputMode="numeric" min={0} max={50} required value={v.gstRegistrations} onChange={set("gstRegistrations")} error={errors.gstRegistrations} />
            <TextField id="branches" label="Branches or locations" type="number" inputMode="numeric" min={1} max={200} required value={v.branches} onChange={set("branches")} error={errors.branches} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField
              id="software"
              label="Accounting software currently used"
              required
              options={softwareOptions.map((s) => ({ value: s, label: s }))}
              value={v.software}
              onChange={set("software")}
              error={errors.software}
            />
            <SelectField
              id="reportingFrequency"
              label="Management reporting needed"
              required
              placeholder="Select frequency"
              options={[
                { value: "monthly", label: "Monthly reports" },
                { value: "quarterly", label: "Quarterly reports" },
                { value: "none", label: "Not required" },
              ]}
              value={v.reportingFrequency}
              onChange={set("reportingFrequency")}
              error={errors.reportingFrequency}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <YesNo id="inventory" label="Inventory accounting required?" hint="Added to your monthly engagement." value={inventory} onChange={setInventory} />
            <YesNo id="payroll" label="Payroll support required?" hint="Added to your monthly engagement." value={payroll} onChange={setPayroll} />
          </div>
        </fieldset>

        <fieldset className="grid gap-5 border-t border-line pt-8">
          <legend className="mb-1 flex items-center gap-3 font-display text-lg font-bold text-navy-800">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-navy-800 text-sm text-white">3</span>
            Services required
          </legend>
          <div id="services" tabIndex={-1} className="grid gap-3 outline-none sm:grid-cols-2" role="group" aria-describedby={errors.services ? "services-error" : undefined}>
            {coreServices.map((s) => {
              const on = selected.includes(s.id);
              return (
                <label
                  key={s.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500 ${
                    on ? "border-brand-500 bg-brand-50" : "border-line bg-white hover:border-[#b3c0cf]"
                  }`}
                >
                  <input type="checkbox" name="services" checked={on} onChange={() => toggle(s.id)} className="mt-1 h-4 w-4 shrink-0 accent-brand-600" />
                  <span>
                    <span className="block font-semibold text-navy-800">{s.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{s.short}</span>
                  </span>
                </label>
              );
            })}
          </div>
          {errors.services && (
            <p id="services-error" className="field-error" role="alert">
              {errors.services}
            </p>
          )}
          <TextArea
            id="notes"
            label="Additional service requirements"
            placeholder="For example: historical cleanup for the last financial year, multiple GSTINs, foreign currency transactions."
            value={v.notes}
            onChange={set("notes")}
            error={errors.notes}
            maxLength={2000}
          />
        </fieldset>

        <div className="grid gap-5 border-t border-line pt-8">
          <Consent checked={consent} onChange={(c) => { setConsent(c); clearError("consent"); }} error={errors.consent} />
          <Honeypot value={honeypot} onChange={setHoneypot} />
          {formError && <FormAlert kind="error">{formError}</FormAlert>}
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={submitting} className={buttonClass("primary", "lg")}>
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                  Calculating
                </>
              ) : (
                <>
                  See my estimate <Icon name="arrow" className="h-4 w-4" />
                </>
              )}
            </button>
            <Link href="/contact?service=custom" className={buttonClass("secondary", "lg")}>
              Request Custom Quote
            </Link>
          </div>
          <p className="text-sm text-muted">
            Submitting shares your details with our team so that we can confirm your fee. We do not share your data with
            third parties for marketing.
          </p>
        </div>
      </form>

      {/* Live summary */}
      <aside aria-live="polite" className="rounded-3xl bg-navy-800 p-6 text-white sm:p-8 lg:sticky lg:top-28">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-400">Live estimate</p>
        <div className="mt-5 space-y-5">
          <div>
            <p className="text-sm text-white/70">Transaction volume tier</p>
            <p className="mt-1 font-display text-3xl font-bold">{tier ? tier.name : "Select volume"}</p>
            {tier && <p className="text-sm text-white/70">{tier.rangeLabel}</p>}
          </div>
          <div className="h-px bg-white/15" />
          <div>
            <p className="text-sm text-white/70">Engagement category</p>
            <p className="mt-1 font-display text-xl font-bold">{category.label}</p>
            <div className="mt-3 flex gap-1.5" aria-label={`Complexity ${category.score}`}>
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className={`h-1.5 flex-1 rounded-full ${i < category.score ? "bg-brand-400" : "bg-white/15"}`} />
              ))}
            </div>
          </div>
          <div className="h-px bg-white/15" />
          <div>
            <p className="text-sm text-white/70">Indicative fee</p>
            <p className="mt-1 font-display text-xl font-bold">{tier ? tierPriceLabel(tier) : "Not yet calculated"}</p>
          </div>
          <div>
            <p className="text-sm text-white/70">Services selected</p>
            <p className="mt-1 text-[0.9375rem]">{selected.length ? selected.map(label).join(", ") : "None selected"}</p>
          </div>
        </div>
        <p className="mt-6 rounded-xl bg-white/10 p-4 text-sm leading-relaxed text-white/85">
          The final monthly fee is confirmed after we review your transaction volume and scope.
        </p>
        <p className="mt-5 text-sm text-white/70">
          Prefer to talk?{" "}
          <a href={site.contact.phoneHref} className="font-semibold text-white underline underline-offset-2">
            Call {site.contact.phoneDisplay}
          </a>
        </p>
      </aside>
    </div>
  );
}

