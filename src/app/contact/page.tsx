import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/ui";
import { mailtoHref, site, whatsappHref } from "@/config/site";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Free Consultation for Bookkeeping and GST Support",
  description:
    "Contact Decimerix Finalutions for bookkeeping, accounting, GST and TDS compliance support. Email info@decimerix.com, call or WhatsApp +91 76039 88816, or send an enquiry.",
  path: "/contact",
});

const channels = [
  {
    icon: "whatsapp" as const,
    title: "WhatsApp",
    value: site.contact.phoneDisplay,
    href: whatsappHref(),
    note: "Fastest way to reach our team",
    external: true,
  },
  {
    icon: "phone" as const,
    title: "Call us",
    value: site.contact.phoneDisplay,
    href: site.contact.phoneHref,
    note: "Speak to a member of our team",
  },
  {
    icon: "mail" as const,
    title: "Email",
    value: site.contact.email,
    href: mailtoHref("Accounting services enquiry"),
    note: `We respond ${site.responseTime}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }])} />
      <PageHero
        eyebrow="Contact us"
        title="Let us understand your accounting requirements."
        intro="Tell us about your business and the support you need. A free initial consultation helps us recommend the right scope and fee."
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <h2 className="text-2xl font-bold">{site.name}</h2>
            <p className="mt-1 text-brand-600">{site.tagline}</p>
            <ul className="mt-8 grid gap-4">
              {channels.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-400/50 hover:shadow-lift"
                  >
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-muted">{c.title}</span>
                      <span className="block truncate font-display text-lg font-bold text-navy-800">{c.value}</span>
                      <span className="block text-sm text-muted">{c.note}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-line bg-surface p-5 text-[0.9375rem] leading-relaxed">
              <h3 className="font-bold">What happens next?</h3>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5">
                <li>We review your enquiry and contact you to understand your business.</li>
                <li>We assess your transaction volume and current accounting process.</li>
                <li>We share a proposed scope, deliverables and monthly fee for your approval.</li>
              </ol>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-9">
            <h2 className="text-2xl font-bold">Send us an enquiry</h2>
            <p className="mt-2 text-muted">Fields marked with * are required.</p>
            <div className="mt-7">
              <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-surface" />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
