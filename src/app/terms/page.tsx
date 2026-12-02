import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { site, softwareList } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "Plain-English service terms for Decimerix Finalutions bookkeeping and GST filing engagements.",
  path: "/terms",
});

/** Last reviewed date: update whenever the terms change. */
const lastUpdated = "2 December 2026";

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        intro={`The basic terms on which ${site.name} provides accounting support. Your engagement letter sets out the specifics.`}
      />
      <section className="py-16">
        <div className="container-page">
          <article className="mx-auto max-w-3xl space-y-8 text-[1.0625rem] leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
            <p className="text-sm text-muted">Last updated: {lastUpdated}</p>

            <section>
              <h2>1. What we do</h2>
              <p className="mt-3">
                We provide bookkeeping, GST and TDS compliance support and related accounting services, as agreed in your
                engagement letter.
              </p>
              <p className="mt-3">
                We are an accounting services team, not a firm of Chartered Accountants. We do not provide statutory audit or
                attestation services.
              </p>
            </section>

            <section>
              <h2>2. Fees</h2>
              <p className="mt-3">
                Fees and payment terms are as agreed in your engagement letter. Prices on this website are indicative until
                confirmed there. There is no annual prepayment discount.
              </p>
            </section>

            <section>
              <h2>3. Your responsibilities</h2>
              <ul className="mt-3">
                <li>Supply complete and accurate records, and tell us about anything that affects your books.</li>
                <li>Pay the licence for your accounting software ({softwareList}) directly to the vendor.</li>
                <li>Pay GST, TDS and other tax deposits directly, at actuals.</li>
              </ul>
              <p className="mt-3">Our work relies on the records you provide. Incomplete or late records can affect it.</p>
            </section>

            <section>
              <h2>4. Confidentiality and data</h2>
              <p className="mt-3">
                We keep your information confidential and use it only to provide our services. See our{" "}
                <Link href="/privacy" className="font-semibold text-brand-600 underline underline-offset-2">
                  privacy policy
                </Link>
                .
              </p>
            </section>

            <section>
              <h2>5. Contact</h2>
              <p className="mt-3">
                Questions about these terms: {site.contact.email} or {site.contact.phoneDisplay}.
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
