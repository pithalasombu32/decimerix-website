/**
 * Central business and SEO configuration.
 * Update contact details, navigation and default SEO text here.
 */

const phoneDigits = "917603988816";

export const site = {
  name: "Decimerix Finalutions",
  shortName: "Decimerix",
  tagline: "A Team of Accounting Professionals",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.decimerix.com").replace(/\/$/, ""),
  locale: "en_IN",
  country: "India",
  contact: {
    email: "info@decimerix.com",
    phoneDisplay: "+91 76039 88816",
    phoneHref: `tel:+${phoneDigits}`,
    whatsappNumber: phoneDigits,
    whatsappMessage:
      "Hello Decimerix team, I would like to discuss accounting support for my business.",
  },
  /**
   * Public profile URLs used for SEO (schema.org sameAs).
   * Add the Google Business Profile link here once verification completes,
   * plus LinkedIn or other official profiles.
   */
  profiles: [] as string[],
  /** Response commitment shown on the site. Confirm or edit before launch. */
  responseTime: "within one business day",
  defaultTitle: "Bookkeeping, Accounting and GST Services for Startups and SMEs | Decimerix Finalutions",
  defaultDescription:
    "Outsourced bookkeeping, monthly accounting, GST reconciliation and filing support, TDS compliance and MIS reporting for startups and SMEs across India. Tally Prime and Zoho Books specialists.",
  keywords: [
    "bookkeeping services",
    "accounting services for startups",
    "accounting services for SMEs",
    "outsourced bookkeeping India",
    "monthly accounting services",
    "GST filing support",
    "GST reconciliation",
    "TDS computation and filing",
    "Tally accounting services",
    "Zoho Books accounting services",
  ],
} as const;

export const whatsappHref = (message: string = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const mailtoHref = (subject = "Accounting enquiry") =>
  `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
] as const;
