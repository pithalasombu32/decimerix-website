import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Icon } from "@/components/Icon";
import { CheckItem, SectionHeading, buttonClass } from "@/components/ui";
import { bookkeepingIncludes, gstIncludes } from "@/config/pricing";
import { site, softwareList, whatsappHref } from "@/config/site";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "GST Filing for Small Businesses",
  description: "GST filing with monthly bookkeeping for small businesses. GSTR-1, GSTR-3B and ITC reconciliation. Fees based on transaction volume. Fully remote, based in Chennai.",
  path: "/gst-filing",
  keywords: ["GST filing services", "GSTR-1 and GSTR-3B filing", "GST return filing for small business"],
});

const faqs = [
  { q: "Monthly or quarterly returns?", a: "Either. We file GSTR-1 and GSTR-3B monthly or under QRMP, whichever applies to you." },
  { q: "Can you register my business for GST?", a: "Yes. GST registration, amendments and cancellation are priced on request." },
  { q: "Do I need bookkeeping too?", a: "Yes. GST filing comes with bookkeeping, so returns are prepared from reconciled books." },
];

export default function GstFilingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "GST filing", path: "/gst-filing" }])} />
      <JsonLd data={faqJsonLd(faqs)} />

      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
        <div className="container-page relative py-14 sm:py-18">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow">
              {site.workMode} · {site.location.city}, {site.location.country}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.1] sm:text-5xl">GST filing for small businesses.</h1>
            <p className="mt-5 text-lg leading-relaxed sm:text-xl">
              Returns filed from reconciled books, with monthly bookkeeping. Fees based on your transaction volume.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#enquire" className={buttonClass("primary", "lg")}>
                Get started <Icon name="arrow" className="h-4 w-4" />
              </a>
              <a href={whatsappHref("Hello Decimerix team, I would like help with GST filing.")} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "lg")}>
                <Icon name="whatsapp" className="h-5 w-5 text-[#1f8f4e]" /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div data-reveal className="rounded-2xl border border-brand-400/50 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-2xl font-bold">GST filing</h2>
            <ul className="mt-5 grid gap-3">
              {gstIncludes.map((i) => (
                <CheckItem key={i}>{i}</CheckItem>
              ))}
            </ul>
          </div>
          <div data-reveal className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Plus bookkeeping</h2>
            <ul className="mt-5 grid gap-3">
              {bookkeepingIncludes.map((i) => (
                <CheckItem key={i}>{i}</CheckItem>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">Books kept in {softwareList}.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <div className="container-page grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <SectionHeading
            eyebrow="Pricing"
            title="Priced on your transaction volume."
            intro="Your monthly fee depends on how many transactions you have each month. Tell us your volume and we will send a quote."
          />
          <div data-reveal className="flex flex-wrap gap-3 lg:justify-end">
            <a href="#enquire" className={buttonClass("primary", "lg")}>
              Request a quote <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="Questions" title="GST filing FAQs." />
            <dl className="mt-6 grid gap-5" data-reveal>
              {faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-bold text-navy-800">{f.q}</dt>
                  <dd className="mt-1 leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div id="enquire" className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-9">
            <h2 className="text-2xl font-bold">Request a quote</h2>
            <p className="mt-1 text-muted">We reply {site.responseTime}.</p>
            <div className="mt-6">
              <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-surface" />}>
                <ContactForm defaultService="bookkeeping-gst" source="gst-filing" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
