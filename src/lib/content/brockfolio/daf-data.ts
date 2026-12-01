import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/dafData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * DAF (DONOR-ADVISED FUND) MANAGEMENT DATA
 * 
 * Tax reduction strategies for UHNW family offices through
 * donor-advised fund management, charitable bunching,
 * and appreciated asset donation optimization.
 * 
 * Key Tax Benefits:
 * - Immediate tax deduction up to 60% AGI (cash) / 30% AGI (appreciated assets)
 * - Eliminate capital gains tax on appreciated securities
 * - Charitable bunching to exceed standard deduction threshold
 * - Tax-free growth of contributed assets
 * - Flexible grant timing (decouple tax benefit from charitable distribution)
 */

// ============================================================
// DAF ACCOUNTS
// ============================================================

export interface DAFAccount {
  id: string;
  name: string;
  custodian: string;
  accountNumber: string;
  currentBalance: number;
  totalContributed: number;
  totalGranted: number;
  investmentGrowth: number;
  yearToDateContributions: number;
  yearToDateGrants: number;
  yearToDateGrowth: number;
  status: "active" | "pending" | "closed";
  createdDate: string;
  lastActivity: string;
}

export const dafAccounts: DAFAccount[] = [
  {
    id: "daf-1",
    name: "Pierce Family Charitable Fund",
    custodian: "Fidelity Charitable",
    accountNumber: "****4821",
    currentBalance: 12_450_000,
    totalContributed: 18_500_000,
    totalGranted: 8_200_000,
    investmentGrowth: 2_150_000,
    yearToDateContributions: 3_500_000,
    yearToDateGrants: 1_200_000,
    yearToDateGrowth: 485_000,
    status: "active",
    createdDate: "2019-03-15",
    lastActivity: "2026-02-28",
  },
  {
    id: "daf-2",
    name: "Impact Innovation Fund",
    custodian: "Schwab Charitable",
    accountNumber: "****7293",
    currentBalance: 4_800_000,
    totalContributed: 6_000_000,
    totalGranted: 2_100_000,
    investmentGrowth: 900_000,
    yearToDateContributions: 1_000_000,
    yearToDateGrants: 450_000,
    yearToDateGrowth: 180_000,
    status: "active",
    createdDate: "2021-07-01",
    lastActivity: "2026-03-01",
  },
  {
    id: "daf-3",
    name: "Puerto Rico Community Trust",
    custodian: "Vanguard Charitable",
    accountNumber: "****5610",
    currentBalance: 2_200_000,
    totalContributed: 3_000_000,
    totalGranted: 1_100_000,
    investmentGrowth: 300_000,
    yearToDateContributions: 500_000,
    yearToDateGrants: 250_000,
    yearToDateGrowth: 75_000,
    status: "active",
    createdDate: "2022-01-10",
    lastActivity: "2026-02-15",
  },
];

// ============================================================
// CONTRIBUTION STRATEGIES
// ============================================================

export interface ContributionStrategy {
  id: string;
  name: string;
  description: string;
  assetType: "cash" | "appreciated-securities" | "real-estate" | "crypto" | "private-stock";
  maxAGIDeduction: number; // percentage
  capitalGainsSaved: boolean;
  estimatedTaxSavings: number;
  estimatedContribution: number;
  complexity: "low" | "medium" | "high";
  timeToExecute: string;
  status: "recommended" | "in-progress" | "completed" | "deferred";
  notes: string;
}

export const contributionStrategies: ContributionStrategy[] = [
  {
    id: "cs-1",
    name: "Appreciated Securities Transfer",
    description: "Donate long-term appreciated stocks, ETFs, or mutual funds directly to DAF. Eliminates capital gains tax while claiming full fair market value deduction.",
    assetType: "appreciated-securities",
    maxAGIDeduction: 30,
    capitalGainsSaved: true,
    estimatedTaxSavings: 1_850_000,
    estimatedContribution: 5_000_000,
    complexity: "low",
    timeToExecute: "3-5 business days",
    status: "recommended",
    notes: "Current portfolio has $5M+ in unrealized gains from BTC-adjacent positions. Transferring directly avoids 23.8% federal capital gains + 3.8% NIIT.",
  },
  {
    id: "cs-2",
    name: "Charitable Bunching Strategy",
    description: "Consolidate 3-5 years of planned charitable giving into a single tax year to exceed the standard deduction threshold, then distribute grants over time from the DAF.",
    assetType: "cash",
    maxAGIDeduction: 60,
    capitalGainsSaved: false,
    estimatedTaxSavings: 740_000,
    estimatedContribution: 2_000_000,
    complexity: "low",
    timeToExecute: "1-2 business days",
    status: "recommended",
    notes: "Bunching 3 years of $667K annual giving into one $2M contribution maximizes itemized deductions in the contribution year.",
  },
  {
    id: "cs-3",
    name: "Cryptocurrency Donation",
    description: "Donate appreciated cryptocurrency held for 12+ months directly to DAF. Avoids capital gains recognition and provides FMV deduction.",
    assetType: "crypto",
    maxAGIDeduction: 30,
    capitalGainsSaved: true,
    estimatedTaxSavings: 2_400_000,
    estimatedContribution: 8_000_000,
    complexity: "medium",
    timeToExecute: "5-10 business days",
    status: "in-progress",
    notes: "BTC holdings with very low cost basis. Fidelity Charitable and Schwab Charitable both accept crypto. Requires qualified appraisal for donations over $5K.",
  },
  {
    id: "cs-4",
    name: "Real Estate Interest Donation",
    description: "Contribute fractional interest in appreciated real property to DAF. Complex but highly tax-efficient for large unrealized gains in PR real estate.",
    assetType: "real-estate",
    maxAGIDeduction: 30,
    capitalGainsSaved: true,
    estimatedTaxSavings: 950_000,
    estimatedContribution: 3_500_000,
    complexity: "high",
    timeToExecute: "30-60 days",
    status: "deferred",
    notes: "Requires qualified appraisal (IRS Form 8283), potential partial interest complications. Best executed with specialized counsel.",
  },
  {
    id: "cs-5",
    name: "Private Company Stock Donation",
    description: "Donate shares of privately held companies to DAF before a liquidity event. Eliminates capital gains on the donated shares.",
    assetType: "private-stock",
    maxAGIDeduction: 30,
    capitalGainsSaved: true,
    estimatedTaxSavings: 1_200_000,
    estimatedContribution: 4_000_000,
    complexity: "high",
    timeToExecute: "30-90 days",
    status: "deferred",
    notes: "Applicable to portfolio companies approaching exit. Requires 409A valuation and qualified appraisal. Must be completed before any binding sale agreement.",
  },
];

// ============================================================
// TAX REDUCTION CALCULATOR DATA
// ============================================================

export interface TaxScenario {
  label: string;
  estimatedAGI: number;
  standardDeduction: number;
  withoutDAF: {
    taxableIncome: number;
    federalTax: number;
    stateTax: number;
    capitalGainsTax: number;
    niitTax: number;
    totalTax: number;
  };
  withDAF: {
    dafContribution: number;
    taxableIncome: number;
    federalTax: number;
    stateTax: number;
    capitalGainsTax: number;
    niitTax: number;
    totalTax: number;
  };
  savings: number;
  effectiveRateReduction: number;
}

export const taxScenarios: TaxScenario[] = [
  {
    label: "2026 Tax Year (Projected)",
    estimatedAGI: 15_000_000,
    standardDeduction: 30_000,
    withoutDAF: {
      taxableIncome: 14_970_000,
      federalTax: 5_539_000,
      stateTax: 0, // PR Act 60
      capitalGainsTax: 1_190_000,
      niitTax: 570_000,
      totalTax: 7_299_000,
    },
    withDAF: {
      dafContribution: 5_000_000,
      taxableIncome: 9_970_000,
      federalTax: 3_689_000,
      stateTax: 0,
      capitalGainsTax: 0, // appreciated assets donated
      niitTax: 380_000,
      totalTax: 4_069_000,
    },
    savings: 3_230_000,
    effectiveRateReduction: 21.5,
  },
];

// ============================================================
// GRANT HISTORY
// ============================================================

export interface DAFGrant {
  id: string;
  dafAccountId: string;
  recipientName: string;
  recipientEIN: string;
  amount: number;
  date: string;
  category: "education" | "healthcare" | "community" | "environment" | "arts" | "disaster-relief" | "technology";
  status: "completed" | "pending" | "scheduled";
  notes: string;
}

export const grantHistory: DAFGrant[] = [
  {
    id: "g-1",
    dafAccountId: "daf-1",
    recipientName: "Bitcoin Foundation",
    recipientEIN: "46-1234567",
    amount: 500_000,
    date: "2026-01-15",
    category: "technology",
    status: "completed",
    notes: "Annual support for open-source Bitcoin development",
  },
  {
    id: "g-2",
    dafAccountId: "daf-3",
    recipientName: "Puerto Rico Community Foundation",
    recipientEIN: "66-0987654",
    amount: 250_000,
    date: "2026-02-01",
    category: "community",
    status: "completed",
    notes: "Hurricane recovery and community resilience programs",
  },
  {
    id: "g-3",
    dafAccountId: "daf-1",
    recipientName: "Integrative Medicine Research Institute",
    recipientEIN: "13-5678901",
    amount: 350_000,
    date: "2026-02-15",
    category: "healthcare",
    status: "completed",
    notes: "Psychedelic therapy research and clinical trials",
  },
  {
    id: "g-4",
    dafAccountId: "daf-2",
    recipientName: "Code.org",
    recipientEIN: "46-0858543",
    amount: 200_000,
    date: "2026-03-01",
    category: "education",
    status: "pending",
    notes: "Computer science education in underserved communities",
  },
  {
    id: "g-5",
    dafAccountId: "daf-1",
    recipientName: "Rainforest Foundation",
    recipientEIN: "13-3500536",
    amount: 150_000,
    date: "2026-03-15",
    category: "environment",
    status: "scheduled",
    notes: "Amazon rainforest preservation and indigenous rights",
  },
  {
    id: "g-6",
    dafAccountId: "daf-3",
    recipientName: "Museo de Arte de Puerto Rico",
    recipientEIN: "66-1234567",
    amount: 100_000,
    date: "2026-04-01",
    category: "arts",
    status: "scheduled",
    notes: "Youth arts education and exhibition programs",
  },
];

// ============================================================
// MONTHLY BALANCE HISTORY (for charts)
// ============================================================

export interface MonthlyBalance {
  month: string;
  totalBalance: number;
  contributions: number;
  grants: number;
  growth: number;
}

export const monthlyBalances: MonthlyBalance[] = [
  { month: "2025-07", totalBalance: 15_200_000, contributions: 500_000, grants: 300_000, growth: 180_000 },
  { month: "2025-08", totalBalance: 15_580_000, contributions: 0, grants: 200_000, growth: 380_000 },
  { month: "2025-09", totalBalance: 15_900_000, contributions: 1_000_000, grants: 500_000, growth: -180_000 },
  { month: "2025-10", totalBalance: 16_400_000, contributions: 800_000, grants: 200_000, growth: -100_000 },
  { month: "2025-11", totalBalance: 17_100_000, contributions: 500_000, grants: 150_000, growth: 350_000 },
  { month: "2025-12", totalBalance: 18_200_000, contributions: 2_000_000, grants: 800_000, growth: -100_000 },
  { month: "2026-01", totalBalance: 18_700_000, contributions: 1_500_000, grants: 850_000, growth: -150_000 },
  { month: "2026-02", totalBalance: 19_200_000, contributions: 1_000_000, grants: 500_000, growth: 0 },
  { month: "2026-03", totalBalance: 19_450_000, contributions: 500_000, grants: 350_000, growth: 100_000 },
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

export const formatCurrency = (amount: number): string => {
  if (amount >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`;
  return `$${amount.toLocaleString()}`;
};

export const getTotalDAFBalance = (): number =>
  dafAccounts.reduce((sum, a) => sum + a.currentBalance, 0);

export const getTotalYTDContributions = (): number =>
  dafAccounts.reduce((sum, a) => sum + a.yearToDateContributions, 0);

export const getTotalYTDGrants = (): number =>
  dafAccounts.reduce((sum, a) => sum + a.yearToDateGrants, 0);

export const getTotalEstimatedSavings = (): number =>
  contributionStrategies.reduce((sum, s) => sum + s.estimatedTaxSavings, 0);

export const getGrantsByCategory = (): Record<string, number> => {
  const cats: Record<string, number> = {};
  grantHistory.forEach((g) => {
    cats[g.category] = (cats[g.category] || 0) + g.amount;
  });
  return cats;
};

export const grantCategoryColors: Record<string, string> = {
  education: "#3B82F6",
  healthcare: "#EF4444",
  community: "#10B981",
  environment: "#22C55E",
  arts: "#A855F7",
  "disaster-relief": "#F59E0B",
  technology: "#06B6D4",
};

export const grantCategoryLabels: Record<string, string> = {
  education: "Education",
  healthcare: "Healthcare",
  community: "Community Development",
  environment: "Environment",
  arts: "Arts & Culture",
  "disaster-relief": "Disaster Relief",
  technology: "Technology",
};
