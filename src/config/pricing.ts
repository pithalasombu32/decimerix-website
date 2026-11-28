/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL PRICING CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 *  Update prices here only. Every price on the website reads from this file.
 *
 *  monthlyFrom: indicative starting monthly fee in INR (a number, e.g. 7500),
 *               or null to show "Quoted after review" instead of a price.
 *
 *  No price shown on the website is a confirmed quotation. The final monthly
 *  fee is always confirmed after Decimerix reviews volume and scope.
 */

export type Tier = {
  id: "starter" | "growth" | "business" | "professional" | "enterprise";
  name: string;
  min: number;
  max: number | null; // null means no upper limit
  rangeLabel: string;
  monthlyFrom: number | null;
  bestFor: string;
  includes: string[];
  highlighted?: boolean;
};

export const pricingSettings = {
  currency: "INR",
  currencySymbol: "₹",
  /** Text shown when monthlyFrom is null */
  onRequestLabel: "Quoted after review",
  /** Shown beside a configured price */
  priceSuffix: "/ month onwards",
  taxNote: "GST is charged additionally where applicable.",
  disclaimer:
    "Fees shown are indicative. The final monthly fee is confirmed in writing after we review your transaction volume and scope of work. GST is charged additionally where applicable.",
};

export const tiers: Tier[] = [
  {
    id: "starter",
    name: "Starter",
    min: 0,
    max: 100,
    rangeLabel: "Up to 100 transactions a month",
    monthlyFrom: null,
    bestFor: "Early stage startups and new businesses",
    includes: [
      "Monthly bookkeeping",
      "Bank reconciliation",
      "GST return preparation support",
      "Monthly summary report",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    min: 101,
    max: 300,
    rangeLabel: "101 to 300 transactions a month",
    monthlyFrom: null,
    bestFor: "Growing startups and small businesses",
    includes: [
      "Everything in Starter",
      "Payables and receivables tracking",
      "GSTR-2B and ITC reconciliation",
      "Monthly profit and loss statement",
    ],
    highlighted: true,
  },
  {
    id: "business",
    name: "Business",
    min: 301,
    max: 600,
    rangeLabel: "301 to 600 transactions a month",
    monthlyFrom: null,
    bestFor: "Established SMEs with regular activity",
    includes: [
      "Everything in Growth",
      "TDS computation and return support",
      "Monthly closing with balance sheet",
      "Basic MIS report",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    min: 601,
    max: 1000,
    rangeLabel: "601 to 1,000 transactions a month",
    monthlyFrom: null,
    bestFor: "High volume businesses and multi location SMEs",
    includes: [
      "Everything in Business",
      "Detailed MIS and variance analysis",
      "Budget versus actual reporting",
      "Priority turnaround",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    min: 1001,
    max: null,
    rangeLabel: "Above 1,000 transactions a month",
    monthlyFrom: null,
    bestFor: "Large volumes, multiple entities or registrations",
    includes: [
      "Dedicated accounting team",
      "Custom reporting and dashboards",
      "Multi entity and multi GSTIN support",
      "Scope designed around your business",
    ],
  },
];

/** Factors that move the fee within or beyond a tier. Shown on the Pricing page. */
export const pricingFactors = [
  { title: "Bank accounts", text: "Each additional bank account adds reconciliation work." },
  { title: "GST registrations", text: "Every GSTIN needs its own returns and reconciliation." },
  { title: "Branches and locations", text: "Multiple locations add tracking and consolidation." },
  { title: "Inventory accounting", text: "Stock records, valuation and cost of goods sold." },
  { title: "Payroll", text: "Monthly payroll entries and statutory deduction reconciliation." },
  { title: "Software entities", text: "Each company or entity maintained in the software." },
  { title: "GST and TDS scope", text: "Which returns and reconciliations we take ownership of." },
  { title: "Reporting needs", text: "Frequency and depth of MIS and management reports." },
  { title: "Transaction complexity", text: "Foreign currency, multi level approvals or unusual entries." },
];

export const formatINR = (n: number) =>
  `${pricingSettings.currencySymbol}${n.toLocaleString("en-IN")}`;

export const tierPriceLabel = (tier: Tier) =>
  tier.monthlyFrom == null ? pricingSettings.onRequestLabel : `${formatINR(tier.monthlyFrom)} ${pricingSettings.priceSuffix}`;

/* ───────────── Calculator logic ───────────── */

export const volumeBands = [
  { value: "0-50", label: "Up to 50", estimate: 50 },
  { value: "51-100", label: "51 to 100", estimate: 100 },
  { value: "101-200", label: "101 to 200", estimate: 200 },
  { value: "201-300", label: "201 to 300", estimate: 300 },
  { value: "301-450", label: "301 to 450", estimate: 450 },
  { value: "451-600", label: "451 to 600", estimate: 600 },
  { value: "601-800", label: "601 to 800", estimate: 800 },
  { value: "801-1000", label: "801 to 1,000", estimate: 1000 },
  { value: "1001+", label: "Above 1,000", estimate: 1001 },
] as const;

export type VolumeBand = (typeof volumeBands)[number]["value"];

export const tierForVolume = (count: number): Tier =>
  tiers.find((t) => count >= t.min && (t.max === null || count <= t.max)) ?? tiers[tiers.length - 1];

export const tierForBand = (band: string): Tier => {
  const b = volumeBands.find((v) => v.value === band);
  return tierForVolume(b ? b.estimate : 0);
};

export type ScopeInput = {
  bankAccounts: number;
  gstRegistrations: number;
  branches: number;
  inventory: boolean;
  payroll: boolean;
  services: string[];
  reportingFrequency: "monthly" | "quarterly" | "none";
};

export type EngagementCategory = {
  id: "standard" | "extended" | "complex";
  label: string;
  description: string;
  score: number;
};

/**
 * Complexity scoring. Adjust weights and thresholds here if Decimerix
 * changes how it classifies engagements.
 */
export const complexityRules = {
  bankAccounts: [
    { above: 2, points: 1 },
    { above: 5, points: 2 },
  ],
  gstRegistrations: [
    { above: 1, points: 1 },
    { above: 3, points: 2 },
  ],
  branches: [
    { above: 1, points: 1 },
    { above: 4, points: 2 },
  ],
  inventory: 1,
  payroll: 1,
  monthlyReporting: 1,
  servicesAbove: { count: 3, points: 1 },
  thresholds: { extended: 2, complex: 5 },
};

const stepPoints = (value: number, steps: { above: number; points: number }[]) =>
  steps.reduce((acc, s) => (value > s.above ? Math.max(acc, s.points) : acc), 0);

export const engagementCategory = (input: ScopeInput): EngagementCategory => {
  const r = complexityRules;
  let score = 0;
  score += stepPoints(input.bankAccounts, r.bankAccounts);
  score += stepPoints(input.gstRegistrations, r.gstRegistrations);
  score += stepPoints(input.branches, r.branches);
  if (input.inventory) score += r.inventory;
  if (input.payroll) score += r.payroll;
  if (input.reportingFrequency === "monthly") score += r.monthlyReporting;
  if (input.services.length > r.servicesAbove.count) score += r.servicesAbove.points;

  if (score >= r.thresholds.complex)
    return {
      id: "complex",
      label: "Comprehensive engagement",
      description:
        "Your scope covers several registrations, accounts or functions. We will design a dedicated engagement and confirm the fee after a detailed review.",
      score,
    };
  if (score >= r.thresholds.extended)
    return {
      id: "extended",
      label: "Extended scope engagement",
      description:
        "Your requirements go beyond core bookkeeping. The fee will reflect the additional reconciliations and reporting involved.",
      score,
    };
  return {
    id: "standard",
    label: "Standard engagement",
    description: "Your requirements fit a standard monthly engagement within the selected tier.",
    score,
  };
};
