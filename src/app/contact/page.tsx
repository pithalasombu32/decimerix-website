import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/ui";
import { mailtoHref, site, whatsappHref } from "@/config/site";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Bookkeeping and GST Filing Enquiries",
  description:
    "Contact Decimerix Finalutions for monthly bookkeeping and GST filing. Email info@decimerix.com, call or WhatsApp +91 76039 88816. Fully remote, based in Chennai.",
  path: "/contact",
});

const channels = [
  { icon: "whatsapp" as const, title: "WhatsApp", value: site.contact.phoneDisplay, href: whatsappHref(), external: true },
  { icon: "phone" as const, title: "Call", value: site.contact.phoneDisplay, href: site.contact.phoneHref },
  { icon: "mail" as const, title: "Email", value: site.contact.email, href: mailtoHref("Accounting enquiry") },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }])} />
      <PageHero
        eyebrow="Contact us"
        title="Tell us what you need."
        intro={`We reply ${site.responseTime}. ${site.workMode}, based in ${site.location.city}.`}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <h2 className="text-2xl font-bold">{site.name}</h2>
            <p className="mt-1 text-brand-600">{site.tagline}</p>
            <ul className="mt-7 grid gap-4">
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
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <ol className="mt-8 list-decimal space-y-1.5 rounded-2xl border border-line bg-surface p-5 pl-10 text-[0.9375rem] leading-relaxed">
              <li>We review your enquiry and call you.</li>
              <li>We check your volume and current books.</li>
              <li>You get the package, fee and deliverables in writing.</li>
            </ol>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-9">
            <h2 className="text-2xl font-bold">Send an enquiry</h2>
            <p className="mt-1 text-muted">Fields marked * are required.</p>
            <div className="mt-6">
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
