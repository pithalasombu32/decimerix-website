import type { Metadata } from "next";
import { HeroVisual } from "@/components/HeroVisual";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { ButtonLink, CheckItem, SectionHeading } from "@/components/ui";
import { PricingTiers, ProcessSteps, ServicesGrid, WhyChoose } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Bookkeeping, Accounting and GST Services for Startups and SMEs",
    description:
      "Decimerix Finalutions provides outsourced bookkeeping, monthly accounting, GST and TDS compliance support and MIS reporting for startups and SMEs in India. Get a free quote.",
    path: "/",
  }),
  title: { absolute: "Bookkeeping, Accounting and GST Services for Startups and SMEs | Decimerix Finalutions" },
};

const tools = ["Tally Prime", "Zoho Books", "Advanced Excel", "GST portal", "TRACES"];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_65%)]" />
        <div className="container-page relative grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pb-28 lg:pt-20">
          <div className="animate-fade-up">
            <p className="eyebrow">A Team of Accounting Professionals</p>
            <h1 className="mt-4 text-[2.5rem] font-extrabold leading-[1.06] sm:text-6xl">
              Reliable Accounting.{" "}
              <span className="relative whitespace-nowrap text-brand-600">
                Better Business
                <svg className="absolute -bottom-2 left-0 h-3 w-full text-brand-400/50" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 9C50 3 150 3 198 9" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>{" "}
              Decisions.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">
              Professional bookkeeping, accounting and tax compliance support for startups and growing businesses. Let our
              team manage your accounts while you focus on growing your business.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/pricing#calculator" size="lg" arrow>
                Get a Free Quote
              </ButtonLink>
              <ButtonLink href={whatsappHref()} variant="secondary" size="lg">
                <Icon name="whatsapp" className="h-5 w-5 text-[#1f8f4e]" /> Talk to Our Team
              </ButtonLink>
            </div>
            <ul className="mt-10 grid gap-3 text-[0.9375rem] sm:grid-cols-2">
              <CheckItem>Monthly bookkeeping and closing</CheckItem>
              <CheckItem>GST and TDS compliance support</CheckItem>
              <CheckItem>MIS and financial reports</CheckItem>
              <CheckItem>Pricing based on transaction volume</CheckItem>
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Tools strip */}
      <section aria-label="Software we work with" className="border-y border-line bg-surface">
        <div className="container-page flex flex-col items-center gap-4 py-6 sm:flex-row sm:justify-between">
          <p className="text-sm font-semibold text-muted">We work with</p>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {tools.map((t) => (
              <li key={t} className="font-display text-base font-bold text-navy-800/70">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Who we are"
            title="Your accounting team, without the overhead of building one."
          />
          <div data-reveal className="space-y-5 text-lg leading-relaxed">
            <p>
              Decimerix Finalutions is a team of accounting professionals supporting startups and small and medium
              enterprises with bookkeeping, financial reporting and GST and TDS compliance.
            </p>
            <p>
              We take ownership of your monthly accounting cycle: recording transactions, reconciling accounts, preparing
              compliance data and delivering reports that tell you how your business is performing.
            </p>
            <ButtonLink href="/about" variant="ghost" arrow className="!px-0">
              More about our approach
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Services"
            title="Everything your books need, every month."
            intro="From daily entries to monthly MIS, we cover the complete accounting and compliance cycle for growing businesses."
          />
          <ServicesGrid />
        </div>
      </section>

      {/* Why choose */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why Decimerix"
            title="Accounting you can rely on, from a team that stays accountable."
            intro="Accuracy, confidentiality and timely communication are built into how we work."
          />
          <WhyChoose />
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="A clear five step engagement."
            intro="We start by understanding your business, so that the scope and the fee reflect what you actually need."
          />
          <ProcessSteps />
        </div>
      </section>

      {/* Pricing overview */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Pricing"
              title="Priced on your monthly transaction volume."
              intro="Choose the tier that matches your activity. The final fee also reflects bank accounts, GST registrations, payroll, inventory and reporting needs."
            />
            <ButtonLink href="/pricing" variant="secondary" arrow className="self-start lg:self-auto">
              View pricing details
            </ButtonLink>
          </div>
          <PricingTiers compact />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
