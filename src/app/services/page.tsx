import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { ButtonLink, CheckItem, PageHero } from "@/components/ui";
import { services } from "@/config/services";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "Services: Bookkeeping, GST, TDS, MIS and Tally or Zoho Books Support",
  description:
    "Outsourced bookkeeping and accounting, GST return and reconciliation support, TDS computation and filing, MIS reporting and Tally Prime or Zoho Books accounting services for startups and SMEs.",
  path: "/services",
  keywords: ["GSTR-2B reconciliation", "monthly MIS reports", "historical accounting cleanup", "chart of accounts setup"],
});

export default function ServicesPage() {
  const serviceLd = services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    serviceType: s.title,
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
        eyebrow="Our services"
        title="Accounting, compliance and reporting for growing businesses."
        intro="Choose one service or combine them into a complete monthly engagement. Every service is scoped around your transaction volume and requirements."
      >
        <ButtonLink href="/pricing#calculator" size="lg" arrow>
          Get a Free Quote
        </ButtonLink>
      </PageHero>

      {/* Jump navigation */}
      <nav aria-label="Service sections" className="sticky top-[4.5rem] z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="container-page">
          <ul className="-mx-1 flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
            {services.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="inline-flex rounded-full px-3.5 py-1.5 text-sm font-medium text-body hover:bg-brand-50 hover:text-brand-600"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="py-8 sm:py-12">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-36 py-12 sm:py-16" aria-labelledby={`${s.id}-title`}>
            <div className="container-page">
              <div
                data-reveal
                className={`grid gap-10 rounded-3xl border border-line p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14 ${
                  i % 2 ? "bg-surface" : "bg-white shadow-card"
                }`}
              >
                <div>
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-800 text-white">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand-600">
                    {s.addOn ? "Additional service" : `Service ${String(i + 1).padStart(2, "0")}`}
                  </p>
                  <h2 id={`${s.id}-title`} className="mt-2 text-3xl font-bold sm:text-[2.25rem] sm:leading-tight">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed">{s.description}</p>
                  {s.addOn && (
                    <p className="mt-4 inline-flex rounded-full border border-brand-400/40 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-700">
                      Included within your monthly engagement, not sold as a separate package
                    </p>
                  )}
                  <p className="mt-6 flex items-start gap-3 rounded-xl bg-brand-50 p-4 text-[0.9375rem] text-navy-800">
                    <Icon name="target" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <span>
                      <strong>Outcome:</strong> {s.outcome}
                    </span>
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted">What is included</h3>
                  <ul className="mt-5 grid gap-3.5 text-[1.0625rem]">
                    {s.items.map((it) => (
                      <CheckItem key={it}>{it}</CheckItem>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href={`/contact?service=${s.id}`} arrow>
                      Enquire about this service
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="pb-4">
        <div className="container-page">
          <p className="rounded-xl border border-line bg-surface p-5 text-sm leading-relaxed text-muted">
            Filing support means we prepare returns and reconciliations and file them using credentials you authorise, or
            hand them over for filing by you. Notice and assessment support covers documentation, reconciliations and draft
            replies. Representation before tax authorities and statutory audit are handled by your appointed professional
            advisers.
          </p>
        </div>
      </section>

      <CtaBand title="Not sure which services you need?" text="Tell us about your business and we will recommend the right combination of services and an indicative fee." />
    </>
  );
}
