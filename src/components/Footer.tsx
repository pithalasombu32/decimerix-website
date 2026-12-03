import Link from "next/link";
import { navigation, site, whatsappHref, mailtoHref } from "@/config/site";
import { services } from "@/config/services";
import { Logo } from "./Header";
import { Icon } from "./Icon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo className="h-10 w-auto" />
          <p className="mt-5 max-w-sm leading-relaxed">
            Monthly bookkeeping and GST filing for small businesses. {site.workMode}, based in {site.location.city},{" "}
            {site.location.country}.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Decimerix Finalutions on Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy-800 hover:border-brand-400 hover:text-brand-600"
            >
              <Icon name="facebook" className="h-5 w-5" />
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Decimerix Finalutions on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy-800 hover:border-brand-400 hover:text-brand-600"
            >
              <Icon name="linkedin" className="h-5 w-5" />
            </a>
            {site.social.googleBusinessProfile && (
              <a
                href={site.social.googleBusinessProfile}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Decimerix Finalutions on Google: reviews and profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy-800 hover:border-brand-400 hover:text-brand-600"
              >
                <Icon name="google" className="h-5 w-5" />
              </a>
            )}
          </div>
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
            <li>
              <Link href="/gst-filing" className="hover:text-brand-600">
                GST filing for small businesses
              </Link>
            </li>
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
          <p className="flex gap-5">
            <Link href="/terms" className="hover:text-brand-600">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-brand-600">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
