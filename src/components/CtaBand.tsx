import { site, whatsappHref } from "@/config/site";
import { Icon } from "./Icon";
import { ButtonLink } from "./ui";

export function CtaBand({
  title = "Let our team manage your accounts while you grow your business.",
  text = `Share your requirements and we will recommend the right scope and send you an indicative quote ${site.responseTime}.`,
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <div
          data-reveal
          className="relative overflow-hidden rounded-3xl bg-navy-800 px-6 py-12 text-white sm:px-12 sm:py-14"
        >
          <svg
            className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-brand-400/20"
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="2" />
            <circle cx="100" cy="100" r="66" stroke="currentColor" strokeWidth="2" />
            <circle cx="100" cy="100" r="34" stroke="currentColor" strokeWidth="2" />
          </svg>
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-xl text-lg text-white/80">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href="/pricing#calculator" size="lg" arrow>
                Get a Free Quote
              </ButtonLink>
              <ButtonLink href={whatsappHref()} variant="light" size="lg">
                <Icon name="whatsapp" className="h-5 w-5 text-[#1f8f4e]" /> Talk to Our Team
              </ButtonLink>
            </div>
          </div>
          <p className="relative mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            <a href={site.contact.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
              <Icon name="phone" className="h-4 w-4" /> {site.contact.phoneDisplay}
            </a>
            <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <Icon name="mail" className="h-4 w-4" /> {site.contact.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
