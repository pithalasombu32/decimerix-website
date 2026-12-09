/**
 * Central business and SEO configuration.
 * Update contact details, navigation and default SEO text here.
 */

const phoneDigits = "917603988816";

export const site = {
  name: "Decimerix Finalutions",
  shortName: "Decimerix",
  tagline: "A Team of Accounting and Tax Professionals",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.decimerix.com").replace(/\/$/, ""),
  locale: "en_IN",
  country: "India",
  /** City only. No street address is published. */
  location: { city: "Chennai", region: "Tamil Nadu", country: "India", countryCode: "IN" },
  workMode: "Fully remote",
  contact: {
    email: "info@decimerix.com",
    phoneDisplay: "+91 76039 88816",
    phoneHref: `tel:+${phoneDigits}`,
    whatsappNumber: phoneDigits,
    whatsappMessage: "Hello Decimerix team, I would like to discuss accounting support for my business.",
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61596846190841",
    linkedin: "https://www.linkedin.com/company/decimerix/",
    /** Google Business Profile share link (verified profile). */
    googleBusinessProfile: "https://share.google/gdTr8fY2RL6YGWVUq",
  },
  /** Response commitment shown on the site. Confirm or edit before launch. */
  responseTime: "within one business day",
  defaultTitle: "Monthly Bookkeeping and GST Filing for Small Businesses | Decimerix Finalutions",
  defaultDescription:
    "Monthly bookkeeping and GST filing for small businesses. Fully remote, based in Chennai, India. Fees based on transaction volume. Zoho Books, Tally or Xero.",
  keywords: [
    "bookkeeping services",
    "monthly bookkeeping services",
    "GST filing for small business",
    "GST return filing Chennai",
    "outsourced bookkeeping India",
    "accounting services for startups",
    "accounting services for SMEs",
    "Zoho Books accounting services",
    "Tally accounting services",
    "TDS return filing",
  ],
} as const;

/** Public profile URLs used for schema.org sameAs. Empty entries are skipped. */
export const profiles: string[] = [site.social.facebook, site.social.linkedin, site.social.googleBusinessProfile].filter(Boolean);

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

/** Accounting software we keep books in, in the approved display order. */
export const software = ["Zoho Books", "Tally", "Xero"] as const;
export const softwareList = "Zoho Books, Tally or Xero";
