"use client";

import Link from "next/link";
import { useState } from "react";
import { monthlyLabel, packages, plans, setupLabel, type PlanId } from "@/config/pricing";
import { Icon } from "../Icon";
import { buttonClass } from "../ui";

/**
 * Simple indicative estimator: volume band + plan → published package price.
 * No submission; it hands off to the enquiry form with the choice prefilled.
 */
export function PriceEstimator() {
  const [volume, setVolume] = useState(packages[1].id);
  const [plan, setPlan] = useState<PlanId>("books-gst");
  const pkg = packages.find((p) => p.id === volume)!;
  const custom = pkg.monthly[plan] == null;
  const service = plan === "books-gst" ? "bookkeeping-gst" : "bookkeeping";

  const choice = (active: boolean) =>
    `flex cursor-pointer items-center justify-center rounded-[0.625rem] border px-3 py-2.5 text-center text-[0.9375rem] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500 ${
      active ? "border-brand-500 bg-brand-50 text-brand-700" : "border-[#cfd8e3] bg-white text-body hover:border-[#b3c0cf]"
    }`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-stretch">
      <div className="grid gap-6 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
        <fieldset>
          <legend className="field-label">1. Transactions a month</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {packages.map((p) => (
              <label key={p.id} className={choice(volume === p.id)}>
                <input type="radio" name="volume" value={p.id} checked={volume === p.id} onChange={() => setVolume(p.id)} className="sr-only" />
                {p.volumeLabel}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="field-label">2. What you need</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {plans.map((p) => (
              <label key={p.id} className={choice(plan === p.id)}>
                <input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} className="sr-only" />
                {p.name}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="text-sm text-muted">
          Need TDS, custom reports or another service? These are quoted separately.{" "}
          <Link href="/contact?service=tds" className="font-semibold text-brand-600 underline underline-offset-2">
            TDS
          </Link>
          ,{" "}
          <Link href="/contact?service=mis" className="font-semibold text-brand-600 underline underline-offset-2">
            custom reports and MIS
          </Link>{" "}
          or{" "}
          <Link href="/contact?service=other" className="font-semibold text-brand-600 underline underline-offset-2">
            other services
          </Link>
          .
        </p>
      </div>

      <div aria-live="polite" className="flex flex-col rounded-3xl bg-navy-800 p-6 text-white sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-400">Indicative estimate</p>
        <p className="mt-4 text-sm text-white/70">
          {pkg.name} package, {plans.find((p) => p.id === plan)!.name}
        </p>
        <p className="mt-1 font-display text-4xl font-bold">
          {monthlyLabel(pkg, plan)}
          {!custom && <span className="text-lg font-medium text-white/70"> / month</span>}
        </p>
        <p className="mt-3 text-white/85">
          One-time setup: <strong className="text-white">{setupLabel(pkg)}</strong>
        </p>
        <p className="mt-5 rounded-xl bg-white/10 p-4 text-sm leading-relaxed text-white/85">
          {custom
            ? "Above 500 transactions a month we quote after reviewing your volume and records."
            : "Indicative, not a quotation. We confirm the fee in your engagement letter."}
        </p>
        <div className="mt-auto pt-6">
          <Link href={`/contact?service=${service}&volume=${pkg.id}&plan=${plan}`} className={buttonClass("primary", "lg", "w-full")}>
            {custom ? "Request a quote" : "Send enquiry"} <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
