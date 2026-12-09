import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { ButtonLink, CheckItem, PageHero, SectionHeading } from "@/components/ui";
import { values } from "@/components/sections";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, softwareList } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us: A Team of Accounting and Tax Professionals",
  description:
    "Decimerix Finalutions is a fully remote team of accounting and tax professionals in Chennai, India, providing monthly bookkeeping and GST filing to small businesses.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />
      <PageHero
        eyebrow="About Decimerix"
        title="A team of accounting and tax professionals."
        intro={`We keep small businesses' books accurate and their GST filings on time. ${site.workMode}, based in ${site.location.city}, ${site.location.country}.`}
      >
        <ButtonLink href="/contact" size="lg" arrow>
          Talk to Our Team
        </ButtonLink>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading eyebrow="What we do" title="Accurate books, every month." />
          <div data-reveal className="space-y-5 text-lg leading-relaxed">
            <ul className="grid gap-3">
              <CheckItem>Monthly bookkeeping and reconciliation</CheckItem>
              <CheckItem>GST and TDS compliance support</CheckItem>
              <CheckItem>Monthly profit and loss, balance sheet and trial balance</CheckItem>
              <CheckItem>Setup and support in {softwareList}</CheckItem>
              <CheckItem>Practical improvements to your accounting process</CheckItem>
            </ul>
            <p className="rounded-xl border border-line bg-surface p-5 text-base">
              <strong className="text-navy-800">Please note:</strong> we are an accounting services team, not a firm of
              Chartered Accountants. We do not provide statutory audit or attestation.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading align="center" eyebrow="Our values" title="How we work." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <div
                key={v.title}
                data-reveal
                style={{ transitionDelay: `${i * 60}ms` }}
                className="rounded-2xl border border-line bg-white p-6 shadow-card md:text-center"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-800 text-white md:mx-auto">
                  <Icon name={v.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading eyebrow="Who we work with" title="Small businesses across India." />
          <ul data-reveal className="grid gap-3 text-lg sm:grid-cols-2">
            <CheckItem>Startups</CheckItem>
            <CheckItem>Private limited companies and LLPs</CheckItem>
            <CheckItem>Traders and distributors</CheckItem>
            <CheckItem>Service businesses and agencies</CheckItem>
            <CheckItem>E-commerce and D2C brands</CheckItem>
            <CheckItem>Small manufacturers</CheckItem>
          </ul>
        </div>
      </section>

      <CtaBand title="Ready to bring order to your accounts?" />
    </>
  );
}
