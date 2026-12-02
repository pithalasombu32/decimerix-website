/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL PRICING CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 *  Every price on the website reads from this file. Change figures here only.
 *
 *  A price of null renders as "Custom quote".
 *  Fees are monthly professional fees in INR. Decimerix is not GST registered,
 *  so no GST is added to these figures.
 */

export type PlanId = "bookkeeping" | "books-gst";

export type Package = {
  id: "micro" | "small" | "medium";
  name: string;
  /** Display label, shown exactly as approved. */
  volumeLabel: string;
  /** Numeric range used by code. Small is 101 to 500 inclusive; Medium is 501 and above. */
  min: number;
  max: number | null;
  badge?: string;
  monthly: Record<PlanId, number | null>;
  setup: { amount: number; from?: boolean };
};

export const packages: Package[] = [
  {
    id: "micro",
    name: "Micro",
    volumeLabel: "Up to 100",
    min: 0,
    max: 100,
    monthly: { bookkeeping: 3000, "books-gst": 4000 },
    setup: { amount: 3000 },
  },
  {
    id: "small",
    name: "Small",
    volumeLabel: "101–500",
    min: 101,
    max: 500,
    badge: "Most popular",
    monthly: { bookkeeping: 6000, "books-gst": 7000 },
    setup: { amount: 5000 },
  },
  {
    id: "medium",
    name: "Medium",
    volumeLabel: "500+",
    min: 501,
    max: null,
    monthly: { bookkeeping: null, "books-gst": null },
    setup: { amount: 8000, from: true },
  },
];

export const plans: { id: PlanId; name: string; short: string }[] = [
  { id: "bookkeeping", name: "Bookkeeping", short: "Bookkeeping" },
  { id: "books-gst", name: "Books + GST filing", short: "Books + GST" },
];

export const customQuoteLabel = "Custom quote";

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const monthlyLabel = (p: Package, plan: PlanId) => {
  const v = p.monthly[plan];
  return v == null ? customQuoteLabel : formatINR(v);
};

export const setupLabel = (p: Package) => `${p.setup.from ? "From " : ""}${formatINR(p.setup.amount)}`;

/** Lowest published monthly fee, used in short "from" copy. */
export const lowestMonthly = Math.min(
  ...packages.flatMap((p) => Object.values(p.monthly).filter((v): v is number => v != null)),
);

/** Volume bands used by the estimator and the enquiry form, one per package. */
export const volumeOptions = packages.map((p) => ({ value: p.id, label: `${p.volumeLabel} transactions a month` }));

export const packageById = (id: string) => packages.find((p) => p.id === id);

/* ───────────── What each plan includes ───────────── */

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

/* ───────────── Fee notes ───────────── */

export const feeNotes = [
  "Fees are monthly professional fees: the amount you pay today.",
  "Decimerix is not GST registered, so no GST is added. If registration becomes required (service turnover over ₹20 lakh in a financial year), GST will apply on top of the fee and you will be told in advance.",
  "Fully remote. Books are kept in Zoho Books, Tally or Xero. You pay the software licence to the vendor.",
  "You pay GST, TDS and other tax deposits at actuals.",
  "No annual prepayment discount.",
];

export const setupNote =
  "The one-time setup fee covers standard onboarding: chart of accounts, opening balances and basic configuration. A fuller or messy migration is quoted as ERP implementation.";

export const backlogNote =
  "Backlog clean-up is a separate one-time fee, quoted from transaction count and the condition of the records. It is not part of the monthly package or the setup fee.";

/* ───────────── Add-ons and additional services ───────────── */

export const tdsAddOn = {
  title: "TDS add-on",
  pricing: "Quoted on volume: deductees, challans and returns per quarter.",
  note: "Not included in any package.",
  includes: [
    "TDS computation",
    "Challan 281 support (you pay the tax)",
    "Quarterly 24Q and 26Q returns",
    "Form 16 and Form 16A",
  ],
};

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
  "Contra or transfer between your own accounts, counted once, not once per account",
];

export const notCounted = [
  "Opening balances set during setup",
  "Auto-generated system entries, such as tax lines on an invoice already counted, or automatic rounding",
  "A bank-feed match that only clears a receipt or payment already counted",
  "Quotes, purchase orders, proformas, delivery challans and other non-ledger documents",
  "Duplicate imports",
  "Statement opening or closing balance rows and summary totals",
];
