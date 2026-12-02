import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { ButtonLink, CheckItem, PageHero, SectionHeading } from "@/components/ui";
import { services } from "@/config/services";
import { software } from "@/config/site";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "Services: Bookkeeping, GST Filing, TDS and More",
  description:
    "Monthly bookkeeping and GST filing packages for small businesses, plus TDS, GST registration, GSTR-9, ERP implementation and backlog clean-up on request. Zoho Books, Tally or Xero.",
  path: "/services",
});

export default function ServicesPage() {
  const serviceLd = services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    areaServed: { "@type": "Country", name: "India" },
    provider: { "@id": `${site.url}/#organization` },
    url: `${site.url}/services#${s.id}`,
  }));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      {serviceLd.map((d) => (
        <JsonLd key={d.name} data={d} />
      ))}
      <PageHero
        eyebrow="Services"
        title="Bookkeeping and GST, done monthly."
        intro="Pick a monthly package. Add TDS or one-off work when you need it."
      >
        <ButtonLink href="/pricing" size="lg" arrow>
          See prices
        </ButtonLink>
      </PageHero>

      <div className="py-10">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-24 py-8" aria-labelledby={`${s.id}-title`}>
            <div className="container-page">
              <div
                data-reveal
                className={`grid gap-8 rounded-3xl border border-line p-6 sm:p-9 lg:grid-cols-[1fr_1.1fr] lg:gap-12 ${
                  i % 2 ? "bg-surface" : "bg-white shadow-card"
                }`}
              >
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-800 text-white">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h2 id={`${s.id}-title`} className="mt-5 text-3xl font-bold">
                    {s.title}
                  </h2>
                  <p className="mt-3 text-lg leading-relaxed">{s.description}</p>
                  <p className="mt-5 inline-flex items-start gap-2.5 rounded-xl bg-brand-50 px-4 py-3 text-[0.9375rem] font-medium text-navy-800">
                    <Icon name="doc" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {s.pricing}
                  </p>
                </div>
                <div>
                  <ul className="grid gap-3 text-[1.0625rem]">
                    {s.items.map((it) => (
                      <CheckItem key={it}>{it}</CheckItem>
                    ))}
                  </ul>
                  <ButtonLink href={`/contact?service=${s.enquiry}`} arrow className="mt-7">
                    Enquire
                  </ButtonLink>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="border-y border-line bg-surface py-16">
        <div className="container-page grid gap-8 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow="Software" title="Your books, your licence." />
          <div data-reveal>
            <ul className="flex flex-wrap gap-3">
              {software.map((s) => (
                <li key={s} className="rounded-full border border-line bg-white px-4 py-2 font-display font-bold text-navy-800">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed">
              You pay the software licence to the vendor. We work in your account, so the data stays yours.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container-page">
          <p className="rounded-xl border border-line bg-surface p-5 text-sm leading-relaxed text-muted">
            We prepare returns and file them with access you authorise. Notice support covers documents, reconciliations and
            draft replies. Representation before tax authorities and statutory audit are handled by your appointed advisers.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
