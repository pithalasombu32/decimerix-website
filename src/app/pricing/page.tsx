import type { Metadata } from "next";
import { Suspense } from "react";
import { Icon } from "@/components/Icon";
import { ButtonLink, CheckItem, PageHero, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  addOns,
  additionalServices,
  backlogNote,
  bookkeepingIncludes,
  countedOnce,
  gstIncludes,
  pricingBasis,
  quoteNote,
  setupNote,
  transactionDefinition,
} from "@/config/pricing";
import { site } from "@/config/site";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing: Fees Based on Transaction Volume",
  description:
    "Monthly bookkeeping and GST filing fees based on your transaction volume. Tell us your volume and needs, and we will send you a quote.",
  path: "/pricing",
});

const faqs = [
  { q: "How is my fee set?", a: "By your monthly transaction volume and whether you need GST filing. We quote after a short call." },
  { q: "What counts as a transaction?", a: transactionDefinition },
  { q: "Is TDS included?", a: "No. TDS is a separate add-on, quoted on your volume." },
  { q: "Do you handle backlog?", a: backlogNote },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        eyebrow="Pricing"
        title="Pricing based on your transaction volume."
        intro="Your monthly fee depends on how many transactions you have and what you need. Ask us for a quote."
      >
        <ButtonLink href="#quote" size="lg" arrow>
          Request a quote
        </ButtonLink>
      </PageHero>

      {/* How fees are set */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="How it works" title="How we set your fee." />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {pricingBasis.map((b, i) => (
              <div key={b.title} data-reveal style={{ transitionDelay: `${i * 60}ms` }} className="rounded-2xl border border-line bg-white p-6 shadow-card">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 font-display font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
                <p className="mt-1.5 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is included */}
      <section className="border-y border-line bg-surface py-16 sm:py-20">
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

      {/* Add-ons and additional services */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Add-ons" title="Separate add-ons." intro="Not included in the monthly fee. Quoted for your business." />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {addOns.map((a) => (
              <div key={a.id} id={`addon-${a.id}`} data-reveal className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
                <h3 className="text-2xl font-bold">{a.title}</h3>
                <p className="mt-2 text-[0.9375rem]">{a.pricing}</p>
                <ul className="mt-5 grid flex-1 content-start gap-3">
                  {a.includes.map((i) => (
                    <CheckItem key={i}>{i}</CheckItem>
                  ))}
                </ul>
                <ButtonLink href={`/contact?service=${a.enquiry}`} variant="secondary" className="mt-6 self-start">
                  Ask for a quote
                </ButtonLink>
              </div>
            ))}
          </div>
          <div data-reveal className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
            <p className="eyebrow">Priced on request</p>
            <h2 className="mt-2 text-2xl font-bold">Additional services</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
      <section id="transactions" className="scroll-mt-24 border-y border-line bg-surface py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Definitions" title="What counts as a transaction?" intro={transactionDefinition} />
          <div data-reveal className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold">Counted once each</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-[0.9375rem] md:grid-cols-2">
              {countedOnce.map((i) => (
                <CheckItem key={i}>{i}</CheckItem>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 sm:py-20">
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

      {/* Quote request */}
      <section id="quote" className="scroll-mt-20 border-t border-line bg-surface py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="Get a quote" title="Request your quote." intro={quoteNote} />
            <ul className="mt-6 grid gap-3 text-[0.9375rem]">
              <li className="flex items-center gap-3">
                <Icon name="clock" className="h-5 w-5 text-brand-600" /> We reply {site.responseTime}.
              </li>
              <li className="flex items-center gap-3">
                <Icon name="phone" className="h-5 w-5 text-brand-600" />
                <a href={site.contact.phoneHref} className="font-semibold text-navy-800 hover:text-brand-600">
                  Prefer to call? {site.contact.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-9">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-surface" />}>
              <ContactForm defaultService="bookkeeping-gst" source="pricing" />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
