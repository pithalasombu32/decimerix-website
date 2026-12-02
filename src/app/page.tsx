import type { Metadata } from "next";
import { HeroVisual } from "@/components/HeroVisual";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { ButtonLink, CheckItem, SectionHeading } from "@/components/ui";
import { PackageCards, ProcessSteps, ServicesGrid, WhyChoose } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { site, software, whatsappHref } from "@/config/site";
import { formatINR, lowestMonthly } from "@/config/pricing";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Monthly Bookkeeping and GST Filing for Small Businesses",
    description: `Monthly bookkeeping and GST filing for small businesses. Fully remote, based in Chennai, India. Fees from ${formatINR(lowestMonthly)} a month on Zoho Books, Tally or Xero.`,
    path: "/",
  }),
  title: { absolute: site.defaultTitle },
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_65%)]" />
        <div className="container-page relative grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pb-24 lg:pt-20">
          <div className="animate-fade-up">
            <p className="eyebrow">Reliable accounting. Better business decisions.</p>
            <h1 className="mt-4 text-[2.4rem] font-extrabold leading-[1.08] sm:text-[3.4rem]">
              Monthly bookkeeping and <span className="text-brand-600">GST filing</span> for small businesses.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">
              {site.workMode}, based in {site.location.city}, {site.location.country}. Published fees from{" "}
              {formatINR(lowestMonthly)} a month.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/pricing#estimator" size="lg" arrow>
                Get a Free Quote
              </ButtonLink>
              <ButtonLink href={whatsappHref()} variant="secondary" size="lg">
                <Icon name="whatsapp" className="h-5 w-5 text-[#1f8f4e]" /> Talk to Our Team
              </ButtonLink>
            </div>
            <ul className="mt-9 grid gap-3 text-[0.9375rem] sm:grid-cols-2">
              <CheckItem>Books closed every month</CheckItem>
              <CheckItem>GSTR-1 and GSTR-3B filed on time</CheckItem>
              <CheckItem>Zoho Books, Tally or Xero</CheckItem>
              <CheckItem>Prices published by volume</CheckItem>
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Software strip */}
      <section aria-label="Software we work with" className="border-y border-line bg-surface">
        <div className="container-page flex flex-col items-center gap-4 py-6 sm:flex-row sm:justify-between">
          <p className="text-sm font-semibold text-muted">Books kept in</p>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {[...software, "Excel"].map((t) => (
              <li key={t} className="font-display text-base font-bold text-navy-800/70">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Services" title="What we do." intro="Monthly packages, with add-ons when you need them." />
          <ServicesGrid />
        </div>
      </section>

      {/* Pricing overview */}
      <section className="border-y border-line bg-surface py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Pricing"
              title="Priced by monthly transactions."
              intro="Monthly professional fees. No GST is added: we are not GST registered."
            />
            <ButtonLink href="/pricing" variant="secondary" arrow className="self-start lg:self-auto">
              Full pricing
            </ButtonLink>
          </div>
          <PackageCards />
        </div>
      </section>

      {/* Why */}
      <section className="py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Why Decimerix" title="Simple, reliable, remote." />
          <WhyChoose />
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-line bg-surface py-20">
        <div className="container-page">
          <SectionHeading align="center" eyebrow="How it works" title="Five steps to clean books." />
          <ProcessSteps />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
