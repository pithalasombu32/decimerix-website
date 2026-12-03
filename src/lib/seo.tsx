import type { Metadata } from "next";
import { profiles, site, software } from "@/config/site";
import { services } from "@/config/services";

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    keywords: [...keywords, ...site.keywords],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title,
      description,
      locale: site.locale,
      images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: `${site.name} logo` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/brand/og-image.png"] },
  };
}

/** Organisation schema for local and service SEO. No street address is published. */
export function organisationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#organization`,
    name: site.name,
    slogan: site.tagline,
    url: site.url,
    logo: `${site.url}/brand/decimerix-logo.webp`,
    image: `${site.url}/brand/og-image.png`,
    email: site.contact.email,
    telephone: site.contact.phoneDisplay.replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.countryCode,
    },
    areaServed: { "@type": "Country", name: site.country },
    ...(profiles.length ? { sameAs: profiles } : {}),
    knowsAbout: ["Bookkeeping", "GST filing", "TDS", ...software],
    knowsLanguage: ["en"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: site.contact.phoneDisplay.replace(/\s/g, ""),
        email: site.contact.email,
        areaServed: "IN",
        availableLanguage: ["English"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Accounting and compliance services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.description, url: `${site.url}/services#${s.id}` },
      })),
    },
  };
}

/**
 * WebSite schema for the home page. Google uses `name` (and `alternateName`)
 * to choose the site name shown above search results instead of the domain.
 */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: [site.shortName, "decimerix.com"],
    url: `${site.url}/`,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped is safe to inline
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
