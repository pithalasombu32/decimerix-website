/**
 * Central service catalogue. Add, remove or reorder services here;
 * the Services page, home highlights, forms and footer all read from this list.
 */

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
  outcome: string;
  /** Additional services are offered within a monthly engagement, not as a separate package. */
  addOn?: boolean;
};

export const services: Service[] = [
  {
    id: "bookkeeping",
    title: "Bookkeeping and Accounting",
    short: "Accurate books, closed on time every month.",
    description:
      "We record, reconcile and close your books every month so that your ledgers are always current, accurate and ready for review, compliance or fundraising.",
    icon: "ledger",
    items: [
      "Daily transaction recording",
      "Sales and purchase accounting",
      "Ledger maintenance",
      "Bank reconciliation",
      "Accounts payable and receivable",
      "Monthly closing",
      "Financial statement preparation",
    ],
    outcome: "Reconciled books and a clean monthly close.",
  },
  {
    id: "gst",
    title: "GST Compliance",
    short: "Return preparation, reconciliation and filing support.",
    description:
      "We prepare your GST returns from reconciled books, match your input tax credit against GSTR-2B and keep your sales and purchase data consistent with what is reported.",
    icon: "gst",
    items: [
      "GST return preparation and filing support",
      "GSTR-1 and GSTR-3B",
      "GSTR-2B and ITC reconciliation",
      "Sales and purchase reconciliation",
      "Support with GST notices and assessments: documentation, reconciliation and draft replies",
    ],
    outcome: "Returns prepared on time with fully reconciled input tax credit.",
  },
  {
    id: "tds",
    title: "TDS and Taxation",
    short: "Correct deductions, timely returns, clean reconciliations.",
    description:
      "We compute TDS on every applicable payment, prepare quarterly returns and reconcile deductions with Form 26AS and TRACES records.",
    icon: "tds",
    items: [
      "TDS computation",
      "TDS return preparation and filing",
      "TDS reconciliation",
      "Tax documentation and compliance support",
    ],
    outcome: "Accurate deductions and returns without last minute surprises.",
  },
  {
    id: "reporting",
    title: "Financial Reporting and MIS",
    short: "Monthly reports that support better decisions.",
    description:
      "We turn your accounts into clear monthly reports and management dashboards that show performance, cash position and the variances that need your attention.",
    icon: "report",
    items: [
      "Monthly profit and loss statement",
      "Balance sheet",
      "Cash flow statement",
      "Management information system (MIS) reports",
      "Budget versus actual analysis",
      "Variance analysis",
      "Excel reporting and dashboards",
    ],
    outcome: "A monthly report pack with observations, not just numbers.",
  },
  {
    id: "software",
    title: "Accounting Software and Process Support",
    short: "Tally Prime, Zoho Books and Excel, set up properly.",
    description:
      "We set up and improve your accounting system, structure your chart of accounts and clean up historical records so that your books are reliable from the ground up.",
    icon: "software",
    items: [
      "Tally Prime",
      "Zoho Books",
      "Advanced Excel",
      "Accounting system setup",
      "Chart of accounts structuring",
      "Accounting process improvement",
      "Historical accounting cleanup",
    ],
    outcome: "A well structured system that your team can rely on.",
  },
  {
    id: "payroll-inventory",
    title: "Payroll and Inventory Accounting",
    short: "Payroll entries and stock accounting, handled with your books.",
    description:
      "Where your business needs it, we account for payroll and inventory alongside your regular bookkeeping so that costs, stock values and margins are reported correctly.",
    icon: "payroll",
    addOn: true,
    items: [
      "Monthly payroll accounting entries",
      "Salary and statutory deduction reconciliation",
      "Inventory and stock accounting",
      "Stock valuation and cost of goods sold reporting",
    ],
    outcome: "Payroll and stock figures that agree with your books.",
  },
];

/** Services offered as standalone choices (excludes add-ons). */
export const coreServices = services.filter((s) => !s.addOn);

export const serviceOptions = [
  ...services.map((s) => ({ value: s.id, label: s.title })),
  { value: "custom", label: "Custom requirement or not sure yet" },
];

export const softwareOptions = [
  "Tally Prime",
  "Tally ERP 9",
  "Zoho Books",
  "QuickBooks",
  "Excel or spreadsheets",
  "Other software",
  "No accounting software yet",
] as const;

export const businessTypes = [
  "Startup",
  "Private limited company",
  "Limited liability partnership (LLP)",
  "Partnership firm",
  "Proprietorship",
  "Trading or distribution",
  "Manufacturing",
  "Services or agency",
  "E-commerce or D2C",
  "Other",
] as const;
