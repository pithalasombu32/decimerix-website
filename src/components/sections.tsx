import Link from "next/link";
import { services } from "@/config/services";
import { monthlyLabel, packages, plans, setupLabel } from "@/config/pricing";
import { Icon, type AnyIcon } from "./Icon";
import { ButtonLink } from "./ui";

export function ServicesGrid() {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {services.map((s, i) => (
        <Link
          key={s.id}
          href={`/services#${s.id}`}
          data-reveal
          style={{ transitionDelay: `${i * 60}ms` }}
          className="group flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand-400/50 hover:shadow-lift"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
            <Icon name={s.icon} className="h-5 w-5" />
          </span>
          <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
          <p className="mt-1.5 flex-1 text-[0.9375rem] leading-relaxed">{s.short}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
            Details <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export const values: { icon: AnyIcon; title: string; text: string }[] = [
  { icon: "target", title: "Accuracy", text: "Every account reconciled before the month is closed." },
  { icon: "shield", title: "Confidentiality", text: "Your data is accessed only by the people working on it." },
  { icon: "eye", title: "Transparency", text: "Published prices and scope agreed before we start." },
  { icon: "refresh", title: "Consistency", text: "Same process and deadlines every month." },
  { icon: "chat", title: "Proactive communication", text: "We flag missing documents and due dates early." },
];

export function WhyChoose() {
  const points: { icon: AnyIcon; title: string; text: string }[] = [
    { icon: "eye", title: "Published prices", text: "Monthly fees by transaction volume. No surprises." },
    { icon: "target", title: "Reconciled every month", text: "Bank, cash and GST input credit checked before close." },
    { icon: "software", title: "Your software", text: "Zoho Books, Tally or Xero. You keep the licence and the data." },
    { icon: "chat", title: "Fully remote", text: "Based in Chennai, working with businesses across India." },
  ];
  return (
    <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {points.map((p, i) => (
        <div key={p.title} data-reveal style={{ transitionDelay: `${i * 50}ms` }}>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-brand-600 shadow-card">
            <Icon name={p.icon} className="h-5 w-5" />
          </span>
          <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
          <p className="mt-1 leading-relaxed">{p.text}</p>
        </div>
      ))}
    </div>
  );
}

export const processSteps: { icon: AnyIcon; title: string; text: string }[] = [
  { icon: "chat", title: "Understand", text: "Your business and what you need." },
  { icon: "search", title: "Assess", text: "Transaction volume and current books." },
  { icon: "plan", title: "Plan", text: "Package, fee and monthly deliverables." },
  { icon: "play", title: "Execute", text: "Bookkeeping, reconciliation and filings." },
  { icon: "report", title: "Report", text: "Monthly reports with key observations." },
];

export function ProcessSteps() {
  return (
    <ol className="relative mt-12 grid gap-6 md:grid-cols-5 md:gap-5">
      <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent md:block" />
      {processSteps.map((s, i) => (
        <li key={s.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }} className="relative flex gap-4 md:block">
          <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-navy-800 font-display font-bold text-white shadow-card md:mx-auto">
            {i + 1}
          </div>
          <div className="md:mt-4 md:text-center">
            <h3 className="text-lg font-bold">{s.title}</h3>
            <p className="mt-1 leading-relaxed">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * Package cards. Every figure comes from src/config/pricing.ts.
 * `plan` limits the cards to one plan (used on the GST landing page).
 */
export function PackageCards({
  plan,
  ctaHref = "/contact",
  ctaHash = "",
}: {
  plan?: (typeof plans)[number]["id"];
  ctaHref?: string;
  ctaHash?: string;
}) {
  const shown = plan ? plans.filter((p) => p.id === plan) : plans;
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {packages.map((p, i) => (
        <article
          key={p.id}
          data-reveal
          style={{ transitionDelay: `${i * 60}ms` }}
          className={`relative flex flex-col rounded-2xl border p-6 ${
            p.badge ? "border-brand-500 bg-white shadow-lift ring-1 ring-brand-500" : "border-line bg-white shadow-card"
          }`}
        >
          {p.badge && (
            <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
              {p.badge}
            </span>
          )}
          <h3 className="text-xl font-bold">{p.name}</h3>
          <p className="mt-1 text-sm font-medium text-brand-600">{p.volumeLabel} transactions a month</p>
          <dl className="mt-5 flex-1 space-y-3 border-t border-line pt-5">
            {shown.map((pl) => (
              <div key={pl.id} className="flex items-baseline justify-between gap-3">
                <dt className="text-[0.9375rem]">{pl.name}</dt>
                <dd className="font-display text-xl font-bold text-navy-800">
                  {monthlyLabel(p, pl.id)}
                  {p.monthly[pl.id] != null && <span className="text-sm font-medium text-muted"> /mo</span>}
                </dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-line pt-3 text-sm">
              <dt className="text-muted">One-time setup</dt>
              <dd className="font-semibold text-navy-800">{setupLabel(p)}</dd>
            </div>
          </dl>
          <ButtonLink
            href={`${ctaHref}?${plan ? `service=${plan === "books-gst" ? "bookkeeping-gst" : "bookkeeping"}&` : ""}volume=${p.id}${ctaHash}`}
            variant={p.badge ? "primary" : "secondary"}
            className="mt-6 w-full"
          >
            {p.monthly.bookkeeping == null ? "Ask for a quote" : "Get started"}
          </ButtonLink>
        </article>
      ))}
    </div>
  );
}
