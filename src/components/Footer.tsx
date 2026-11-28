import Link from "next/link";
import { navigation, site, whatsappHref, mailtoHref } from "@/config/site";
import { services } from "@/config/services";
import { Logo } from "./Header";
import { Icon } from "./Icon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page grid gap-12 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo className="h-10 w-auto" />
          <p className="mt-5 max-w-sm leading-relaxed">
            {site.tagline}. Bookkeeping, accounting, GST and TDS compliance and MIS reporting for startups and SMEs across
            India.
          </p>
        </div>

        <nav aria-label="Footer pages" className="md:col-span-2">
          <h2 className="text-sm font-bold uppercase tracking-wider">Company</h2>
          <ul className="mt-4 space-y-2.5">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-brand-600">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="hover:text-brand-600">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer services" className="md:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-wider">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="hover:text-brand-600">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-wider">Contact</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={mailtoHref()} className="inline-flex items-center gap-2.5 hover:text-brand-600">
                <Icon name="mail" className="h-4 w-4 text-brand-600" />
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={site.contact.phoneHref} className="inline-flex items-center gap-2.5 hover:text-brand-600">
                <Icon name="phone" className="h-4 w-4 text-brand-600" />
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-brand-600"
              >
                <Icon name="whatsapp" className="h-4 w-4 text-brand-600" />
                WhatsApp us
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-muted">
              <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              We respond {site.responseTime}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Serving startups and SMEs across India.</p>
        </div>
      </div>
    </footer>
  );
}
