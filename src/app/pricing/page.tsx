import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { ButtonLink, CheckItem, PageHero, SectionHeading } from "@/components/ui";
import { PackageCards } from "@/components/sections";
import { PriceEstimator } from "@/components/forms/PriceEstimator";
import {
  additionalServices,
  backlogNote,
  bookkeepingIncludes,
  countedOnce,
  feeNotes,
  formatINR,
  gstIncludes,
  lowestMonthly,
  notCounted,
  setupNote,
  tdsAddOn,
  transactionDefinition,
} from "@/config/pricing";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing: Monthly Bookkeeping and GST Filing Packages",
  description: `Published monthly fees for bookkeeping and GST filing, from ${formatINR(lowestMonthly)} a month, set by transaction volume. One-time setup fee. TDS and other services on request.`,
  path: "/pricing",
});

const faqs = [
  { q: "What counts as a transaction?", a: transactionDefinition },
  {
    q: "Is GST added to the fee?",
    a: "No. Decimerix is not GST registered, so the fee shown is what you pay. If registration becomes required later, you will be told in advance.",
  },
  { q: "Is TDS included?", a: `No. ${tdsAddOn.title} is ${tdsAddOn.pricing.charAt(0).toLowerCase()}${tdsAddOn.pricing.slice(1)}` },
  { q: "Do you handle backlog?", a: backlogNote },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        eyebrow="Pricing"
        title="Published monthly fees."
        intro="Set by how many transactions you have each month. Pick bookkeeping alone, or add GST filing."
      >
        <ButtonLink href="#estimator" size="lg" arrow>
          Estimate my fee
        </ButtonLink>
      </PageHero>

      {/* Packages */}
      <section className="py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Packages" title="Three packages by volume." />
          <PackageCards />
          <ul className="mt-8 grid gap-2.5 text-[0.9375rem] md:grid-cols-2">
            {feeNotes.map((n) => (
              <CheckItem key={n}>{n}</CheckItem>
            ))}
          </ul>
        </div>
      </section>

      {/* What is included */}
      <section className="border-y border-line bg-surface py-16">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div data-reveal className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Bookkeeping includes</h2>
            <ul className="mt-5 grid gap-3">
              {bookkeepingIncludes.map((i) => (
                <CheckItem key={i}>{i}</CheckItem>
              ))}
            </ul>
          </div>
          <div data-reveal className="rounded-2xl border border-brand-400/50 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Books + GST filing adds</h2>
            <ul className="mt-5 grid gap-3">
              {gstIncludes.map((i) => (
                <CheckItem key={i}>{i}</CheckItem>
              ))}
            </ul>
          </div>
          <div data-reveal className="rounded-2xl border border-line bg-white p-6 text-[0.9375rem] leading-relaxed sm:p-8 md:col-span-2">
            <h2 className="text-xl font-bold">Setup and backlog</h2>
            <p className="mt-3">{setupNote}</p>
            <p className="mt-2">{backlogNote}</p>
          </div>
        </div>
      </section>

      {/* TDS and additional services */}
      <section className="py-16">
        <div className="container-page grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div data-reveal className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
            <p className="eyebrow">Add-on</p>
            <h2 className="mt-2 text-2xl font-bold">{tdsAddOn.title}</h2>
            <p className="mt-2 text-[0.9375rem]">
              {tdsAddOn.note} {tdsAddOn.pricing}
            </p>
            <ul className="mt-5 grid gap-3">
              {tdsAddOn.includes.map((i) => (
                <CheckItem key={i}>{i}</CheckItem>
              ))}
            </ul>
            <ButtonLink href="/contact?service=tds" variant="secondary" className="mt-6">
              Ask about TDS
            </ButtonLink>
          </div>
          <div data-reveal className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <p className="eyebrow">Priced on request</p>
            <h2 className="mt-2 text-2xl font-bold">Additional services</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {additionalServices.map((s) => (
                <div key={s.title}>
                  <dt className="font-bold text-navy-800">{s.title}</dt>
                  <dd className="mt-0.5 text-[0.9375rem] leading-relaxed">{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Transactions */}
      <section id="transactions" className="scroll-mt-24 border-y border-line bg-surface py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Definitions" title="What counts as a transaction?" intro={transactionDefinition} />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div data-reveal className="rounded-2xl border border-line bg-white p-6">
              <h3 className="text-lg font-bold">Counted once each</h3>
              <ul className="mt-4 grid gap-2.5 text-[0.9375rem]">
                {countedOnce.map((i) => (
                  <CheckItem key={i}>{i}</CheckItem>
                ))}
              </ul>
            </div>
            <div data-reveal className="rounded-2xl border border-line bg-white p-6">
              <h3 className="text-lg font-bold">Not counted</h3>
              <ul className="mt-4 grid gap-2.5 text-[0.9375rem]">
                {notCounted.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-line text-muted">
                      <Icon name="close" className="h-3 w-3" />
                    </span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Estimator */}
      <section id="estimator" className="scroll-mt-20 py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Estimator" title="Estimate your monthly fee." intro="Indicative only. Your fee is confirmed in the engagement letter." />
          <div className="mt-8">
            <PriceEstimator />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-line bg-surface py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Questions" title="Pricing questions." />
          <div className="divide-y divide-line rounded-2xl border border-line bg-white" data-reveal>
            {faqs.map((f) => (
              <details key={f.q} className="group p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-navy-800 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-brand-600 transition-transform group-open:rotate-45">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Above 500 transactions a month?" text="Tell us your volume and records. We will quote the Medium package." />
    </>
  );
}
