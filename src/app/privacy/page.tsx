import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Decimerix Finalutions collects, uses and protects personal data submitted through this website.",
  path: "/privacy",
});

/** Last reviewed date: update whenever the policy text changes. */
const lastUpdated = "28 November 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        intro={`This policy explains how ${site.name} handles personal data submitted through ${site.url.replace("https://", "")}.`}
      />
      <section className="py-16">
        <div className="container-page">
          <article className="mx-auto max-w-3xl space-y-8 text-[1.0625rem] leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
            <p className="text-sm text-muted">Last updated: {lastUpdated}</p>

            <section>
              <h2>1. Data we collect</h2>
              <p className="mt-3">When you submit an enquiry or use the pricing calculator, we collect the details you provide:</p>
              <ul className="mt-3">
                <li>Name, business name, email address and phone number.</li>
                <li>Information about your business, such as business type, transaction volume, bank accounts, GST registrations, locations and software used.</li>
                <li>Any description of your requirements that you choose to share.</li>
              </ul>
              <p className="mt-3">
                We also collect anonymous usage statistics, such as pages visited, to improve the website. These do not
                identify you personally.
              </p>
            </section>

            <section>
              <h2>2. Purpose of use</h2>
              <p className="mt-3">
                We use your data only to respond to your enquiry, assess your requirements, prepare a proposal and
                communicate with you about our services. We process this data on the basis of the consent you give when
                submitting a form, in line with the Digital Personal Data Protection Act, 2023.
              </p>
            </section>

            <section>
              <h2>3. Sharing</h2>
              <p className="mt-3">
                We do not sell your data or share it with third parties for marketing. Enquiries are transmitted through
                service providers that host this website and deliver email on our behalf, solely for that purpose.
              </p>
            </section>

            <section>
              <h2>4. Retention</h2>
              <p className="mt-3">
                We keep enquiry data only for as long as needed to respond to you and, if you become a client, for the
                duration of the engagement and any period required by law.
              </p>
            </section>

            <section>
              <h2>5. Your rights</h2>
              <p className="mt-3">
                You may request access to, correction of or deletion of your personal data, or withdraw your consent, at any
                time by writing to{" "}
                <a href={`mailto:${site.contact.email}`} className="font-semibold text-brand-600 underline underline-offset-2">
                  {site.contact.email}
                </a>
                . We will act on your request within a reasonable time.
              </p>
            </section>

            <section>
              <h2>6. Security</h2>
              <p className="mt-3">
                The website uses encrypted connections (HTTPS). Access to enquiry data is limited to members of our team who
                need it to respond to you.
              </p>
            </section>

            <section>
              <h2>7. Contact</h2>
              <p className="mt-3">
                For any privacy question, contact {site.name} at {site.contact.email} or {site.contact.phoneDisplay}.
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
