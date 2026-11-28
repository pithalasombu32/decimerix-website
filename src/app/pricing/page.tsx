import type { Metadata } from "next";
import { Suspense } from "react";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { ButtonLink, PageHero, SectionHeading } from "@/components/ui";
import { PricingTiers } from "@/components/sections";
import { PricingCalculator } from "@/components/forms/PricingCalculator";
import { pricingFactors } from "@/config/pricing";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing: Monthly Accounting Fees Based on Transaction Volume",
  description:
    "Transparent, volume based pricing for outsourced bookkeeping and monthly accounting services. Use our calculator to find your tier and request a free quote for your business.",
  path: "/pricing",
  keywords: ["bookkeeping fees", "monthly accounting packages", "accounting pricing for startups"],
});

const faqs = [
  {
    q: "What counts as a transaction?",
    a: "Any entry recorded in your books: sales invoices, purchase bills, expenses, receipts, payments, journal entries and bank transactions that are not already covered by another entry.",
  },
  {
    q: "Why is pricing based on transaction volume?",
    a: "Volume is the most reliable indicator of the work involved each month. It ensures that a business with a few transactions does not pay the same as one with thousands.",
  },
  {
    q: "Is the calculator result a final quotation?",
    a: "No. The calculator gives an indicative tier and engagement category. We confirm the final monthly fee in writing after reviewing your transaction volume, registrations and scope of work.",
  },
  {
    q: "What happens if my volume changes?",
    a: "We review volumes periodically. If your business moves into a different tier for a sustained period, we discuss the change with you before revising the fee.",
  },
  {
    q: "Do you handle backlog or historical cleanup?",
    a: "Yes. Historical accounting cleanup is quoted separately as a one time engagement, based on the period and the condition of existing records.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        eyebrow="Pricing"
        title="Pay for the accounting work your business actually generates."
        intro="Our monthly fee is based primarily on your transaction volume, then adjusted for bank accounts, GST registrations, locations, payroll, inventory and reporting needs."
      >
        <ButtonLink href="#calculator" size="lg" arrow>
          Calculate my tier
        </ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Transaction volume tiers"
            title="Five tiers, one transparent approach."
            intro="Find the tier that matches your typical month. Each tier includes the services listed, and the final scope is agreed with you."
          />
          <PricingTiers />
        </div>
      </section>

      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="What affects your fee"
            title="Beyond volume: the factors we consider."
            intro="Two businesses with the same number of transactions can need very different levels of work. These factors help us price fairly."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pricingFactors.map((f, i) => (
              <div key={f.title} data-reveal style={{ transitionDelay: `${i * 40}ms` }} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="calculator" className="scroll-mt-20 py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Pricing enquiry calculator"
            title="Find your tier and request a quote."
            intro="Answer a few questions about your business. You will see your indicative tier and engagement category, and our team will confirm the final fee."
          />
          <div className="mt-12">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-surface" />}>
              <PricingCalculator />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Questions" title="Pricing questions, answered." />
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

      <CtaBand title="Need a tailored engagement?" text="Multiple entities, a large backlog or a specific reporting requirement? Tell us and we will design a custom scope." />
    </>
  );
}
