import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { ButtonLink, CheckItem, PageHero, SectionHeading } from "@/components/ui";
import { values } from "@/components/sections";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us: A Team of Accounting Professionals",
  description:
    "Decimerix Finalutions is a team of accounting professionals supporting startups and SMEs with accurate bookkeeping, financial reporting, GST and TDS compliance and accounting software support.",
  path: "/about",
});

const support = [
  { title: "Accurate bookkeeping", text: "Complete, reconciled books maintained month after month." },
  { title: "Reliable financial reporting", text: "Profit and loss, balance sheet, cash flow and MIS you can trust." },
  { title: "GST and TDS compliance", text: "Return preparation, reconciliation and filing support on schedule." },
  { title: "Accounting process improvement", text: "Better controls, cleaner workflows and fewer month end surprises." },
  { title: "Accounting software support", text: "Implementation and support for Tally Prime, Zoho Books and Excel." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />
      <PageHero
        eyebrow="About Decimerix"
        title="A dedicated team of accounting professionals."
        intro="We help startups and SMEs keep accurate books, stay compliant and understand their numbers, so that founders and management can focus on running the business."
      >
        <ButtonLink href="/contact" size="lg" arrow>
          Talk to Our Team
        </ButtonLink>
        <ButtonLink href="/services" variant="secondary" size="lg">
          View services
        </ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <SectionHeading eyebrow="Our purpose" title="Good decisions start with accurate accounts." />
          <div data-reveal className="space-y-5 text-lg leading-relaxed">
            <p>
              Growing businesses often find that accounting falls behind: entries pile up, reconciliations are skipped and
              compliance becomes a monthly rush. Hiring and managing an in house team is costly at this stage.
            </p>
            <p>
              Decimerix Finalutions fills that gap. Our team takes ownership of your day to day accounting and compliance
              work and delivers it on a predictable monthly schedule, with reporting that helps you make informed
              decisions.
            </p>
            <p className="rounded-xl border border-line bg-surface p-5 text-base">
              <strong className="text-navy-800">Please note:</strong> Decimerix Finalutions is an accounting services team.
              We are not a firm of Chartered Accountants and do not provide statutory audit or attestation services. Where
              your business requires these, we coordinate with your appointed professional advisers.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="How we support you"
            title="What we do for startups and SMEs."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {support.map((s, i) => (
              <div
                key={s.title}
                data-reveal
                style={{ transitionDelay: `${i * 60}ms` }}
                className="rounded-2xl border border-line bg-white p-6 shadow-card"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 font-display font-bold text-brand-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Our values"
            title="Five principles behind every engagement."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <div
                key={v.title}
                data-reveal
                style={{ transitionDelay: `${i * 60}ms` }}
                className="rounded-2xl border border-line bg-white p-6 text-center shadow-card"
              >
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-800 text-white">
                  <Icon name={v.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Who we work with"
            title="Built for businesses at the growth stage."
            intro="Our engagements are designed for businesses that need dependable accounting without a full in house finance department."
          />
          <ul data-reveal className="grid gap-4 text-lg sm:grid-cols-2">
            <CheckItem>Startups after incorporation</CheckItem>
            <CheckItem>Private limited companies and LLPs</CheckItem>
            <CheckItem>Trading and distribution businesses</CheckItem>
            <CheckItem>Service businesses and agencies</CheckItem>
            <CheckItem>E-commerce and D2C brands</CheckItem>
            <CheckItem>Manufacturing SMEs</CheckItem>
          </ul>
        </div>
      </section>

      <CtaBand title="Ready to bring order to your accounts?" />
    </>
  );
}
