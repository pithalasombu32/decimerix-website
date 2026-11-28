import Link from "next/link";
import { services } from "@/config/services";
import { pricingSettings, tierPriceLabel, tiers } from "@/config/pricing";
import { Icon } from "./Icon";
import { ButtonLink, CheckItem, SectionHeading } from "./ui";
import type { AnyIcon as IconName } from "./Icon";

export function ServicesGrid({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <Link
          key={s.id}
          href={`/services#${s.id}`}
          data-reveal
          style={{ transitionDelay: `${i * 60}ms` }}
          className="group flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand-400/50 hover:shadow-lift"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
            <Icon name={s.icon} className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
          <p className="mt-2 flex-1 leading-relaxed">{s.short}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
            Explore service <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "target", title: "Accuracy", text: "Every entry is checked and every account is reconciled before the month is closed." },
  { icon: "shield", title: "Confidentiality", text: "Your financial data is handled on a need to know basis with controlled access." },
  { icon: "eye", title: "Transparency", text: "Clear scope, clear deliverables and a fee agreed in writing before we begin." },
  { icon: "refresh", title: "Consistency", text: "The same team, the same process and the same deadlines every month." },
  { icon: "chat", title: "Proactive communication", text: "We flag issues, missing documents and compliance dates before they become problems." },
];

export function WhyChoose() {
  const points: { icon: IconName; title: string; text: string }[] = [
    { icon: "users", title: "A dedicated team", text: "The same accounting professionals work on your books every month and know your business." },
    { icon: "target", title: "Reconciled, not just recorded", text: "Bank, GST and TDS reconciliations are part of every monthly close, not an afterthought." },
    { icon: "chart", title: "Reports you can act on", text: "Monthly reports that highlight variances and observations, so decisions are based on facts." },
    { icon: "software", title: "Tally Prime and Zoho Books", text: "We work in the software you already use, or help you set up the right one." },
    { icon: "clock", title: "Compliance on schedule", text: "A monthly calendar for GST and TDS work so that deadlines are planned, not chased." },
    { icon: "eye", title: "Volume based pricing", text: "You pay for the work your business actually generates, with no hidden charges." },
  ];
  return (
    <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {points.map((p, i) => (
        <div key={p.title} data-reveal style={{ transitionDelay: `${i * 50}ms` }} className="flex gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-brand-600 shadow-card">
            <Icon name={p.icon} className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-lg font-bold">{p.title}</h3>
            <p className="mt-1.5 leading-relaxed">{p.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export const processSteps: { icon: IconName; title: string; text: string }[] = [
  { icon: "chat", title: "Understand", text: "We understand your business, its transactions and your accounting requirements." },
  { icon: "search", title: "Assess", text: "We review your transaction volume and your existing accounting processes." },
  { icon: "plan", title: "Plan", text: "We finalise the services, the monthly fee and the deliverables with you." },
  { icon: "play", title: "Execute", text: "We manage bookkeeping, reconciliations and compliance activities every month." },
  { icon: "report", title: "Report", text: "We deliver monthly financial reports and highlight important observations." },
];

export function ProcessSteps() {
  return (
    <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-5">
      <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent md:block" />
      {processSteps.map((s, i) => (
        <li key={s.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }} className="relative flex gap-4 md:block">
          <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-navy-800 font-display font-bold text-white shadow-card md:mx-auto">
            {i + 1}
          </div>
          <div className="md:mt-5 md:text-center">
            <h3 className="flex items-center gap-2 text-lg font-bold md:justify-center">
              <Icon name={s.icon} className="h-4 w-4 text-brand-600" />
              {s.title}
            </h3>
            <p className="mt-1.5 leading-relaxed">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function PricingTiers({ compact }: { compact?: boolean }) {
  return (
    <>
      <div className={`mt-12 grid gap-5 sm:grid-cols-2 ${compact ? "lg:grid-cols-5" : "lg:grid-cols-3 xl:grid-cols-5"}`}>
        {tiers.map((t, i) => (
          <article
            key={t.id}
            data-reveal
            style={{ transitionDelay: `${i * 60}ms` }}
            className={`relative flex flex-col rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:shadow-lift ${
              t.highlighted ? "border-brand-500 bg-white shadow-lift ring-1 ring-brand-500" : "border-line bg-white shadow-card"
            }`}
          >
            {t.highlighted && (
              <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                Recommended
              </span>
            )}
            <h3 className="text-xl font-bold">{t.name}</h3>
            <p className="mt-1 text-sm font-medium text-brand-600">{t.rangeLabel}</p>
            <p className={`mt-5 font-display font-bold text-navy-800 ${t.monthlyFrom == null ? "text-lg" : "text-2xl"}`}>
              {tierPriceLabel(t)}
            </p>
            <p className="mt-2 text-sm text-muted">{t.bestFor}</p>
            {!compact && (
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5 text-[0.9375rem]">
                {t.includes.map((inc) => (
                  <CheckItem key={inc}>{inc}</CheckItem>
                ))}
              </ul>
            )}
            <ButtonLink
              href={`/pricing?tier=${t.id}#calculator`}
              variant={t.highlighted ? "primary" : "secondary"}
              className="mt-6 w-full"
            >
              Get a quote
            </ButtonLink>
          </article>
        ))}
      </div>
      <p className="mt-6 flex items-start gap-2 text-sm text-muted">
        <Icon name="doc" className="mt-0.5 h-4 w-4 shrink-0" />
        {pricingSettings.disclaimer}
      </p>
    </>
  );
}

export { SectionHeading };
