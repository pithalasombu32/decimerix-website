import type { Metadata } from "next";
import { HeroVisual } from "@/components/HeroVisual";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { ButtonLink, CheckItem, SectionHeading } from "@/components/ui";
import { ProcessSteps, ServicesGrid, WhyChoose } from "@/components/sections";
import { JsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";
import { site, whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Monthly Bookkeeping and GST Filing for Small Businesses",
    description: "Monthly bookkeeping and GST filing for small businesses. Fully remote, based in Chennai, India. Fees based on transaction volume, on Zoho Books, Tally or Xero.",
    path: "/",
  }),
  title: { absolute: site.defaultTitle },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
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
              {site.workMode}, based in {site.location.city}, {site.location.country}. Fees based on your monthly transaction
              volume.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/pricing#quote" size="lg" arrow>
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
              <CheckItem>Fees based on transaction volume</CheckItem>
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Tools strip */}
      <section aria-label="Tools we use" className="border-y border-line bg-surface">
        <div className="container-page flex flex-col items-center gap-4 py-6 sm:flex-row sm:justify-between">
          <p className="text-sm font-semibold text-muted">Tools we use</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <li className="flex items-center gap-3">
              {/* Zoho's dark-background logo, shown unaltered on a navy badge (Decimerix is an authorised Zoho partner). */}
              <span className="inline-flex items-center rounded-lg bg-navy-800 px-2.5 py-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/partners/zoho-logo-darkbg.webp" alt="Zoho" width={279} height={120} className="h-7 w-auto" />
              </span>
              <span className="font-display text-base font-bold text-navy-800/80">Zoho Partner</span>
            </li>
            <li aria-hidden="true" className="hidden h-6 w-px bg-line sm:block" />
            <li className="font-display text-base font-bold text-navy-800/70">Expert in Xero and Tally</li>
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Services" title="What we do." intro="Monthly packages, with add-ons when you need them." />
          <ServicesGrid />
        </div>
      </section>

          {/* Pricing overview */}
      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <SectionHeading
            eyebrow="Pricing"
            title="Pricing based on your transaction volume."
            intro="Your monthly fee depends on how many transactions you have, and whether you need GST filing. Tell us your volume and we will send a quote."
          />
          <div data-reveal className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
            <ul className="grid gap-3">
              <CheckItem>Bookkeeping, or bookkeeping with GST filing</CheckItem>
              <CheckItem>One-time setup for onboarding</CheckItem>
              <CheckItem>TDS, reports and other work quoted separately</CheckItem>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/pricing#quote" arrow>
                Request a quote
              </ButtonLink>
              <ButtonLink href="/pricing" variant="secondary">
                How pricing works
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Why Decimerix" title="Simple, reliable, remote." />
          <WhyChoose />
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading align="center" eyebrow="How it works" title="Five steps to clean books." />
          <ProcessSteps />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
