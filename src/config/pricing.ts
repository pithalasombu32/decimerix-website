/**
 * ─────────────────────────────────────────────────────────────
 *  PRICING CONTENT
 * ─────────────────────────────────────────────────────────────
 *  Prices are NOT published on the website for now. Fees are quoted after an
 *  enquiry, based on monthly transaction volume and scope.
 *
 *  Do not add fee figures to this file unless they are meant to be public:
 *  anything here can end up in the page HTML or browser bundle.
 *  The earlier price list is in git history (commit 6a42055, src/config/pricing.ts).
 */

/** How fees are set, shown on the pricing page. No figures. */
export const pricingBasis = [
  {
    title: "Transaction volume",
    text: "Your monthly fee is set by how many transactions you have each month.",
  },
  {
    title: "Bookkeeping, with or without GST",
    text: "Choose bookkeeping alone, or bookkeeping with GST filing.",
  },
  {
    title: "One-time setup",
    text: "A setup fee covers onboarding. Add-ons and one-off work are quoted separately.",
  },
];

export const quoteNote = "Tell us your approximate monthly transactions and what you need. We will send you a quote.";

export const bookkeepingIncludes = [
  "Recording of sales, purchases, expenses, receipts, payments and journals",
  "Bank and cash reconciliation",
  "Monthly profit and loss, balance sheet and trial balance",
];

export const gstIncludes = [
  "GSTR-1 and GSTR-3B (monthly or QRMP)",
  "ITC reconciliation with GSTR-2B",
  "GST payment computation",
];

/* ───────────── Setup and backlog ───────────── */

export const setupNote =
  "The one-time setup fee covers standard onboarding: chart of accounts, opening balances and basic configuration. A fuller or messy migration is quoted as ERP implementation.";

export const backlogNote =
  "Backlog clean-up is a separate one-time fee, quoted from transaction count and the condition of the records. It is not part of the monthly package or the setup fee.";

/* ───────────── Add-ons and additional services ───────────── */

export type AddOn = { id: string; title: string; pricing: string; includes: string[]; enquiry: string };

/** Separate add-ons. Not included in the monthly fee. */
export const addOns: AddOn[] = [
  {
    id: "tds",
    title: "TDS",
    pricing: "Quoted on volume: deductees, challans and returns per quarter.",
    includes: [
      "TDS computation",
      "Challan 281 support",
      "Quarterly 24Q and 26Q returns",
      "Form 16 and Form 16A",
    ],
    enquiry: "tds",
  },
  {
    id: "mis",
    title: "Custom reports and MIS dashboards",
    pricing: "Quoted on scope and frequency.",
    includes: ["Customised reports in your format", "MIS dashboards"],
    enquiry: "mis",
  },
];

export const tdsAddOn = addOns[0];

export const additionalServices = [
  { title: "GST registration", text: "New registration, amendments and cancellation." },
  { title: "GSTR-9", text: "Annual return reconciliation and filing." },
  {
    title: "Accounting process evaluation",
    text: "Practical recommendations on documentation and month-end close.",
  },
  {
    title: "ERP implementation",
    text: "Setup or migration in Zoho Books, Tally or Xero: chart of accounts, masters, opening balances and training as needed. Separate from the package setup fee.",
  },
  { title: "Backlog clean-up", text: "Catch-up of past periods, quoted from transaction count and record condition." },
  { title: "ITR and payroll", text: "Quoted on request." },
];

/* ───────────── What counts as a transaction ───────────── */

export const transactionDefinition =
  "A transaction is one accounting document or entry posted to the books, whatever the rupee amount. A multi-line invoice or bill is still one. An invoice and its later payment are two transactions.";

export const countedOnce = [
  "Sales invoice",
  "Purchase bill",
  "Expense",
  "Credit or debit note",
  "Receipt",
  "Payment",
  "Bank or cash entry that needs recording, including bank fees, interest and charges",
  "Journal, including payroll journals",
  "Inventory voucher",
  "Contra or transfer between your own accounts, counted once, not once per account",
];
