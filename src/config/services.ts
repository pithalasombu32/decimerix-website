/**
 * Central service catalogue. The Services page, home highlights, footer and
 * enquiry form all read from this file. Prices come from ./pricing.
 */

import { formatINR, packages } from "./pricing";

const fromPrice = (plan: "bookkeeping" | "books-gst") =>
  formatINR(Math.min(...packages.map((p) => p.monthly[plan]).filter((v): v is number => v != null)));

export type IconName =
  | "ledger"
  | "gst"
  | "tds"
  | "report"
  | "software"
  | "payroll"
  | "shield"
  | "target"
  | "clock"
  | "chat"
  | "check"
  | "search"
  | "plan"
  | "play"
  | "chart";

export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  icon: IconName;
  items: string[];
  /** One line on how the service is priced. */
  pricing: string;
  /** Enquiry form service to preselect from this section. */
  enquiry: EnquiryServiceId;
};

export const services: Service[] = [
  {
    id: "bookkeeping",
    title: "Monthly bookkeeping",
    short: "Your books recorded, reconciled and closed every month.",
    description: "We keep your books current in Zoho Books, Tally or Xero and close them every month.",
    icon: "ledger",
    items: [
      "Sales, purchases, expenses, receipts, payments and journals",
      "Bank and cash reconciliation",
      "Monthly profit and loss, balance sheet and trial balance",
    ],
    pricing: `From ${fromPrice("bookkeeping")} a month. See packages on the Pricing page.`,
    enquiry: "bookkeeping",
  },
  {
    id: "gst",
    title: "GST filing",
    short: "Monthly or QRMP returns from reconciled books.",
    description: "Add GST filing to your bookkeeping package. Returns are prepared from reconciled books.",
    icon: "gst",
    items: ["GSTR-1 and GSTR-3B (monthly or QRMP)", "ITC reconciliation with GSTR-2B", "GST payment computation"],
    pricing: `From ${fromPrice("books-gst")} a month with bookkeeping.`,
    enquiry: "bookkeeping-gst",
  },
  {
    id: "tds",
    title: "TDS",
    short: "Computation, challans, quarterly returns and Form 16.",
    description: "A separate add-on, not part of any package. Priced on your volume.",
    icon: "tds",
    items: [
      "TDS computation",
      "Challan 281 support (you pay the tax)",
      "Quarterly 24Q and 26Q returns",
      "Form 16 and Form 16A",
    ],
    pricing: "Quoted on deductees, challans and returns per quarter.",
    enquiry: "tds",
  },
  {
    id: "mis",
    title: "Custom reports and MIS dashboards",
    short: "Reports in your format and MIS dashboards.",
    description: "A separate add-on, not part of any package. Built around the numbers you track.",
    icon: "report",
    items: ["Customised reports in your format", "MIS dashboards"],
    pricing: "Quoted on scope and frequency.",
    enquiry: "mis",
  },
  {
    id: "additional",
    title: "Additional services",
    short: "GST registration, GSTR-9, ERP setup and clean-up.",
    description: "One-off and occasional work, priced on request.",
    icon: "software",
    items: [
      "GST registration, amendments and cancellation",
      "GSTR-9 reconciliation and filing",
      "Accounting process evaluation: documentation and month-end close",
      "ERP implementation in Zoho Books, Tally or Xero",
      "Backlog clean-up",
      "ITR and payroll",
    ],
    pricing: "Priced on request.",
    enquiry: "other",
  },
];

/** Services offered in the enquiry form. Keep these ids stable: they appear in links and emails. */
export const enquiryServices = [
  { value: "bookkeeping", label: "Bookkeeping" },
  { value: "bookkeeping-gst", label: "Bookkeeping + GST" },
  { value: "gst-registration", label: "GST registration" },
  { value: "tds", label: "TDS" },
  { value: "mis", label: "Custom reports and MIS dashboards" },
  { value: "erp", label: "ERP implementation" },
  { value: "backlog", label: "Backlog clean-up" },
  { value: "other", label: "Other" },
] as const;

export type EnquiryServiceId = (typeof enquiryServices)[number]["value"];

export const serviceLabel = (id: string) => enquiryServices.find((s) => s.value === id)?.label ?? id;
