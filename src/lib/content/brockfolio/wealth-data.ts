import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/wealthData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/*
 * WEALTH MANAGEMENT DATA
 * Tax estimates, cash flows, PPLI, staff loans, market conditions, and rebalancing
 */

// Tax Categories
export type TaxCategory = 
  | "Capital Gains (Long-Term)"
  | "Capital Gains (Short-Term)"
  | "Ordinary Income"
  | "K-1 Pass-Through"
  | "Property Tax"
  | "QSBS Exclusion"
  | "Opportunity Zone Deferral"
  | "Conservation Easement"
  | "Charitable Deduction";

export type TaxAdvantageType =
  | "Standard"
  | "QSBS"
  | "Opportunity Zone"
  | "Conservation Easement"
  | "Philanthropy"
  | "PPLI Wrapper"
  | "1031 Exchange"
  | "Installment Sale";

export type TaxStatus = "Estimated" | "Filed" | "Paid" | "Deferred";

export interface TaxEstimate {
  id: string;
  investmentId: string;
  investmentName: string;
  category: TaxCategory;
  taxAdvantage: TaxAdvantageType;
  estimatedTax: number;
  dueDate: string;
  quarter: string;
  year: number;
  basisAmount: number;
  gainAmount: number;
  taxRate: number;
  notes: string;
  status: TaxStatus;
}

export interface CashRequirement {
  id: string;
  description: string;
  amount: number;
  dueDate: string;
  category: "Tax Payment" | "Capital Call" | "Operating Expense" | "Staff Loan" | "PPLI Premium" | "Property Expense" | "Legal/Compliance";
  source: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  status: "Pending" | "Scheduled" | "Paid";
}

export interface IncomeStream {
  id: string;
  source: string;
  investmentId?: string;
  type: "Distribution" | "Dividend" | "Interest" | "Rental Income" | "Management Fee" | "Carried Interest" | "Sale Proceeds";
  amount: number;
  frequency: "One-Time" | "Monthly" | "Quarterly" | "Annual";
  nextPaymentDate: string;
  taxTreatment: TaxCategory;
  reliability: "Guaranteed" | "Expected" | "Projected" | "Uncertain";
}

export interface StaffLoan {
  id: string;
  borrowerName: string;
  principalAmount: number;
  outstandingBalance: number;
  interestRate: number;
  originationDate: string;
  maturityDate: string;
  monthlyPayment: number;
  purpose: string;
  collateral: string;
  status: "Current" | "Delinquent" | "Paid Off" | "Written Off";
}

export interface PPLIPolicy {
  id: string;
  carrier: string;
  policyNumber: string;
  deathBenefit: number;
  cashValue: number;
  annualPremium: number;
  nextPremiumDue: string;
  assetsHeld: string[];
  taxBenefit: string;
  beneficiaries: string[];
}

// Market Condition Types
export type MarketDirection = "up" | "down" | "neutral";
export type MarketSentiment = "Bullish" | "Neutral" | "Bearish";

export interface AssetClassMarket {
  assetClass: string;
  direction: MarketDirection;
  sentiment: MarketSentiment;
  score: number; // -100 to +100
  trend: string;
  keyDrivers: string[];
  outlook6Mo: string;
  lastUpdated: string;
}

export interface InvestmentMarketCondition {
  investmentId: string;
  investmentName: string;
  assetClass: string;
  direction: MarketDirection;
  sentiment: MarketSentiment;
  score: number;
  priceTarget: string;
  catalysts: string[];
  risks: string[];
  recommendation: "Strong Buy" | "Buy" | "Hold" | "Sell" | "Strong Sell";
}

// Rebalance Recommendations
export type RebalanceAction = "Buy" | "Sell" | "Hold" | "Trim" | "Add" | "Exit";

export interface RebalanceRecommendation {
  id: string;
  investmentId: string;
  investmentName: string;
  action: RebalanceAction;
  currentAllocation: number; // percentage
  targetAllocation: number; // percentage
  dollarAmount: number;
  rationale: string;
  urgency: "Immediate" | "This Quarter" | "This Year" | "Opportunistic";
  taxImplication: string;
  completed: boolean;
  approved: boolean | null; // null = pending review
  approvedBy?: string;
  approvedDate?: string;
  completedDate?: string;
  notes?: string;
}

// Asset Class Market Conditions
export const assetClassMarkets: AssetClassMarket[] = [
  {
    assetClass: "Crypto/Web3",
    direction: "up",
    sentiment: "Bullish",
    score: 65,
    trend: "Recovery phase, institutional adoption accelerating",
    keyDrivers: ["ETF approvals", "Halving cycle", "DeFi resurgence", "Regulatory clarity"],
    outlook6Mo: "Continued upward momentum expected through Q2 2026",
    lastUpdated: "2026-01-31",
  },
  {
    assetClass: "Technology",
    direction: "up",
    sentiment: "Bullish",
    score: 55,
    trend: "AI-driven growth, valuations normalizing",
    keyDrivers: ["AI infrastructure spend", "Cloud migration", "Enterprise software demand"],
    outlook6Mo: "Selective opportunities, focus on profitability",
    lastUpdated: "2026-01-31",
  },
  {
    assetClass: "Healthcare",
    direction: "neutral",
    sentiment: "Neutral",
    score: 15,
    trend: "Mixed signals, biotech recovering",
    keyDrivers: ["Drug pricing reform", "M&A activity", "Aging demographics"],
    outlook6Mo: "Sector rotation possible, watch for catalysts",
    lastUpdated: "2026-01-31",
  },
  {
    assetClass: "Real Estate",
    direction: "down",
    sentiment: "Bearish",
    score: -25,
    trend: "Rate sensitivity, office distress continues",
    keyDrivers: ["Interest rates", "Remote work", "Refinancing wall"],
    outlook6Mo: "Selective opportunities in residential, industrial",
    lastUpdated: "2026-01-31",
  },
  {
    assetClass: "Energy",
    direction: "up",
    sentiment: "Bullish",
    score: 70,
    trend: "Clean energy transition accelerating",
    keyDrivers: ["IRA incentives", "Grid modernization", "EV adoption"],
    outlook6Mo: "Strong tailwinds for renewables",
    lastUpdated: "2026-01-31",
  },
  {
    assetClass: "Financial Services",
    direction: "neutral",
    sentiment: "Neutral",
    score: 20,
    trend: "Stabilizing after rate cycle",
    keyDrivers: ["Net interest margins", "Credit quality", "Fintech competition"],
    outlook6Mo: "Watch for M&A, selective growth",
    lastUpdated: "2026-01-31",
  },
  {
    assetClass: "Agriculture",
    direction: "up",
    sentiment: "Bullish",
    score: 45,
    trend: "Regenerative ag gaining traction",
    keyDrivers: ["Carbon markets", "Food security", "Climate adaptation"],
    outlook6Mo: "Steady growth, policy support",
    lastUpdated: "2026-01-31",
  },
];

// Individual Investment Market Conditions
export const investmentMarketConditions: InvestmentMarketCondition[] = [
  {
    investmentId: "inv-001",
    investmentName: "Blockchain Capital Fund III",
    assetClass: "Crypto/Web3",
    direction: "up",
    sentiment: "Bullish",
    score: 72,
    priceTarget: "2.8x from current",
    catalysts: ["Bitcoin halving effect", "Portfolio company exits"],
    risks: ["Regulatory uncertainty", "Market volatility"],
    recommendation: "Hold",
  },
  {
    investmentId: "inv-002",
    investmentName: "TechVenture Alpha",
    assetClass: "Technology",
    direction: "up",
    sentiment: "Bullish",
    score: 68,
    priceTarget: "$6.5M valuation",
    catalysts: ["Series B raise", "Enterprise contract wins"],
    risks: ["Competition", "Execution risk"],
    recommendation: "Buy",
  },
  {
    investmentId: "inv-003",
    investmentName: "Hospital Humacao",
    assetClass: "Healthcare",
    direction: "neutral",
    sentiment: "Neutral",
    score: 10,
    priceTarget: "Stabilization at $18M",
    catalysts: ["Operational turnaround", "PR healthcare demand"],
    risks: ["Cash burn", "Management execution"],
    recommendation: "Hold",
  },
  {
    investmentId: "inv-004",
    investmentName: "GreenEnergy Corp",
    assetClass: "Energy",
    direction: "up",
    sentiment: "Bullish",
    score: 85,
    priceTarget: "$25M+ at IPO",
    catalysts: ["IRA incentives", "Utility contracts", "IPO preparation"],
    risks: ["Policy changes", "Supply chain"],
    recommendation: "Strong Buy",
  },
  {
    investmentId: "inv-005",
    investmentName: "DeFi Protocol X",
    assetClass: "Crypto/Web3",
    direction: "down",
    sentiment: "Bearish",
    score: -45,
    priceTarget: "Write-off risk",
    catalysts: ["Protocol pivot", "Market recovery"],
    risks: ["Team dissolution", "Regulatory action"],
    recommendation: "Sell",
  },
  {
    investmentId: "inv-006",
    investmentName: "FinServ Partners",
    assetClass: "Financial Services",
    direction: "up",
    sentiment: "Bullish",
    score: 55,
    priceTarget: "$8M acquisition value",
    catalysts: ["Strategic acquirer interest", "Revenue growth"],
    risks: ["Rate environment", "Competition"],
    recommendation: "Hold",
  },
  {
    investmentId: "inv-007",
    investmentName: "Puerto Rico Properties",
    assetClass: "Real Estate",
    direction: "neutral",
    sentiment: "Neutral",
    score: 5,
    priceTarget: "Steady appreciation",
    catalysts: ["Act 60 migration", "Tourism recovery"],
    risks: ["Hurricane exposure", "Market softness"],
    recommendation: "Hold",
  },
  {
    investmentId: "inv-008",
    investmentName: "PropTech Innovations",
    assetClass: "Technology",
    direction: "up",
    sentiment: "Bullish",
    score: 48,
    priceTarget: "$3M at Series A",
    catalysts: ["Product launch", "Customer traction"],
    risks: ["Early stage", "Funding environment"],
    recommendation: "Buy",
  },
  {
    investmentId: "inv-009",
    investmentName: "BioMed Research",
    assetClass: "Healthcare",
    direction: "neutral",
    sentiment: "Neutral",
    score: 0,
    priceTarget: "Binary outcome",
    catalysts: ["Phase 2 results", "Partnership"],
    risks: ["Clinical failure", "Funding gap"],
    recommendation: "Hold",
  },
  {
    investmentId: "inv-010",
    investmentName: "CloudScale Systems",
    assetClass: "Technology",
    direction: "up",
    sentiment: "Bullish",
    score: 62,
    priceTarget: "$6M strategic value",
    catalysts: ["Enterprise wins", "Acquisition interest"],
    risks: ["Competition from hyperscalers"],
    recommendation: "Hold",
  },
  {
    investmentId: "inv-011",
    investmentName: "NFT Marketplace",
    assetClass: "Crypto/Web3",
    direction: "down",
    sentiment: "Bearish",
    score: -60,
    priceTarget: "Near zero",
    catalysts: ["Market recovery", "Pivot"],
    risks: ["Category collapse", "Team departure"],
    recommendation: "Strong Sell",
  },
  {
    investmentId: "inv-012",
    investmentName: "HealthTech Solutions",
    assetClass: "Healthcare",
    direction: "up",
    sentiment: "Bullish",
    score: 58,
    priceTarget: "$7M exit value",
    catalysts: ["Series C", "Strategic exit"],
    risks: ["Regulatory", "Competition"],
    recommendation: "Hold",
  },
  {
    investmentId: "inv-013",
    investmentName: "Sustainable Agriculture Fund",
    assetClass: "Agriculture",
    direction: "up",
    sentiment: "Bullish",
    score: 52,
    priceTarget: "2.2x return",
    catalysts: ["Carbon credit sales", "Land appreciation"],
    risks: ["Weather", "Commodity prices"],
    recommendation: "Hold",
  },
  {
    investmentId: "inv-014",
    investmentName: "Media Ventures LLC",
    assetClass: "Technology",
    direction: "down",
    sentiment: "Bearish",
    score: -30,
    priceTarget: "Restructure or exit",
    catalysts: ["Content deal", "Cost cuts"],
    risks: ["Cash burn", "Market shift"],
    recommendation: "Sell",
  },
  {
    investmentId: "inv-015",
    investmentName: "Quantum Computing Labs",
    assetClass: "Technology",
    direction: "up",
    sentiment: "Bullish",
    score: 40,
    priceTarget: "Long-term moonshot",
    catalysts: ["Technical milestones", "Strategic partnership"],
    risks: ["Technology risk", "Long timeline"],
    recommendation: "Hold",
  },
];

// Rebalance Recommendations
export const rebalanceRecommendations: RebalanceRecommendation[] = [
  {
    id: "reb-001",
    investmentId: "inv-004",
    investmentName: "GreenEnergy Corp",
    action: "Add",
    currentAllocation: 8.8,
    targetAllocation: 12.0,
    dollarAmount: 4000000,
    rationale: "Strongest market tailwinds, IPO catalyst, increase exposure before valuation step-up",
    urgency: "This Quarter",
    taxImplication: "New capital, no tax event",
    completed: false,
    approved: true,
    approvedBy: "SIE Principal",
    approvedDate: "2026-01-28",
  },
  {
    id: "reb-002",
    investmentId: "inv-005",
    investmentName: "DeFi Protocol X",
    action: "Exit",
    currentAllocation: 0.6,
    targetAllocation: 0,
    dollarAmount: -800000,
    rationale: "Zombie status, team non-responsive, harvest tax loss before year-end",
    urgency: "Immediate",
    taxImplication: "Capital loss of $1.2M to offset gains",
    completed: false,
    approved: null,
    notes: "Awaiting final team communication attempt",
  },
  {
    id: "reb-003",
    investmentId: "inv-011",
    investmentName: "NFT Marketplace",
    action: "Exit",
    currentAllocation: 1.0,
    targetAllocation: 0,
    dollarAmount: -1200000,
    rationale: "Category headwinds, management issues, tax loss harvesting opportunity",
    urgency: "This Quarter",
    taxImplication: "Capital loss of $1.8M available",
    completed: false,
    approved: true,
    approvedBy: "SIE Principal",
    approvedDate: "2026-01-25",
  },
  {
    id: "reb-004",
    investmentId: "inv-002",
    investmentName: "TechVenture Alpha",
    action: "Add",
    currentAllocation: 3.4,
    targetAllocation: 5.0,
    dollarAmount: 2000000,
    rationale: "Series B participation right, strong momentum, maintain pro-rata",
    urgency: "This Quarter",
    taxImplication: "New capital, no tax event",
    completed: false,
    approved: true,
    approvedBy: "SIE Principal",
    approvedDate: "2026-01-30",
  },
  {
    id: "reb-005",
    investmentId: "inv-014",
    investmentName: "Media Ventures LLC",
    action: "Sell",
    currentAllocation: 2.8,
    targetAllocation: 0,
    dollarAmount: -3500000,
    rationale: "Underperforming, negative market conditions, redeploy capital to winners",
    urgency: "This Year",
    taxImplication: "Capital loss of $1.5M",
    completed: false,
    approved: false,
    approvedBy: "SIE Principal",
    approvedDate: "2026-01-20",
    notes: "Declined - exploring restructure options first",
  },
  {
    id: "reb-006",
    investmentId: "inv-007",
    investmentName: "Puerto Rico Properties",
    action: "Hold",
    currentAllocation: 25.6,
    targetAllocation: 25.0,
    dollarAmount: 0,
    rationale: "Tax-advantaged, steady income, maintain position despite RE headwinds",
    urgency: "Opportunistic",
    taxImplication: "No action, no tax event",
    completed: true,
    approved: true,
    approvedBy: "SIE Principal",
    approvedDate: "2026-01-15",
    completedDate: "2026-01-15",
  },
  {
    id: "reb-007",
    investmentId: "inv-013",
    investmentName: "Sustainable Agriculture Fund",
    action: "Hold",
    currentAllocation: 8.4,
    targetAllocation: 10.0,
    dollarAmount: 2000000,
    rationale: "Strong impact metrics, carbon credit upside, consider adding at next close",
    urgency: "Opportunistic",
    taxImplication: "New capital if added",
    completed: false,
    approved: null,
    notes: "Fund may have capacity constraints",
  },
  {
    id: "reb-008",
    investmentId: "inv-001",
    investmentName: "Blockchain Capital Fund III",
    action: "Trim",
    currentAllocation: 10.0,
    targetAllocation: 8.0,
    dollarAmount: -2500000,
    rationale: "Take profits on crypto rally, redeploy to GreenEnergy",
    urgency: "This Quarter",
    taxImplication: "LTCG of ~$1M, offset with DeFi/NFT losses",
    completed: false,
    approved: null,
  },
];

// Sample Tax Estimates by Investment
export const taxEstimates: TaxEstimate[] = [
  // Q1 2026 Taxes
  {
    id: "tax-001",
    investmentId: "inv-001",
    investmentName: "Blockchain Capital Fund III",
    category: "K-1 Pass-Through",
    taxAdvantage: "Standard",
    estimatedTax: 485000,
    dueDate: "2026-04-15",
    quarter: "Q1",
    year: 2026,
    basisAmount: 5000000,
    gainAmount: 1850000,
    taxRate: 0.262,
    notes: "K-1 income from fund distributions, mixed short/long-term",
    status: "Estimated",
  },
  {
    id: "tax-002",
    investmentId: "inv-007",
    investmentName: "Puerto Rico Properties",
    category: "Property Tax",
    taxAdvantage: "Opportunity Zone",
    estimatedTax: 127000,
    dueDate: "2026-02-01",
    quarter: "Q1",
    year: 2026,
    basisAmount: 25000000,
    gainAmount: 0,
    taxRate: 0.0051,
    notes: "Annual PR property tax - Act 60 benefits apply",
    status: "Estimated",
  },
  {
    id: "tax-003",
    investmentId: "inv-004",
    investmentName: "GreenEnergy Corp",
    category: "Capital Gains (Long-Term)",
    taxAdvantage: "QSBS",
    estimatedTax: 0,
    dueDate: "2026-04-15",
    quarter: "Q1",
    year: 2026,
    basisAmount: 8000000,
    gainAmount: 3000000,
    taxRate: 0,
    notes: "QSBS exclusion - 100% of gain excluded (Section 1202)",
    status: "Estimated",
  },
  {
    id: "tax-004",
    investmentId: "inv-006",
    investmentName: "FinServ Partners",
    category: "K-1 Pass-Through",
    taxAdvantage: "Standard",
    estimatedTax: 156000,
    dueDate: "2026-04-15",
    quarter: "Q1",
    year: 2026,
    basisAmount: 4000000,
    gainAmount: 620000,
    taxRate: 0.252,
    notes: "Ordinary income from operations pass-through",
    status: "Estimated",
  },
  {
    id: "tax-005",
    investmentId: "inv-003",
    investmentName: "Hospital Humacao",
    category: "Ordinary Income",
    taxAdvantage: "Opportunity Zone",
    estimatedTax: 0,
    dueDate: "2026-04-15",
    quarter: "Q1",
    year: 2026,
    basisAmount: 15000000,
    gainAmount: 3000000,
    taxRate: 0,
    notes: "OZ deferral - gain deferred until 2026 exit or earlier",
    status: "Deferred",
  },
  // Q2 2026 Taxes
  {
    id: "tax-006",
    investmentId: "inv-002",
    investmentName: "TechVenture Alpha",
    category: "Capital Gains (Long-Term)",
    taxAdvantage: "QSBS",
    estimatedTax: 0,
    dueDate: "2026-06-15",
    quarter: "Q2",
    year: 2026,
    basisAmount: 3000000,
    gainAmount: 1200000,
    taxRate: 0,
    notes: "Potential QSBS if held 5+ years - monitoring",
    status: "Estimated",
  },
  {
    id: "tax-007",
    investmentId: "inv-013",
    investmentName: "Sustainable Agriculture Fund",
    category: "K-1 Pass-Through",
    taxAdvantage: "Conservation Easement",
    estimatedTax: 42000,
    dueDate: "2026-06-15",
    quarter: "Q2",
    year: 2026,
    basisAmount: 10000000,
    gainAmount: 500000,
    taxRate: 0.084,
    notes: "Reduced rate due to conservation easement deductions",
    status: "Estimated",
  },
  // Q3 2026 Taxes
  {
    id: "tax-008",
    investmentId: "inv-010",
    investmentName: "CloudScale Systems",
    category: "Capital Gains (Long-Term)",
    taxAdvantage: "Standard",
    estimatedTax: 298000,
    dueDate: "2026-09-15",
    quarter: "Q3",
    year: 2026,
    basisAmount: 2500000,
    gainAmount: 1500000,
    taxRate: 0.199,
    notes: "Estimated Q3 distribution - LTCG treatment",
    status: "Estimated",
  },
  // Q4 2026 Taxes
  {
    id: "tax-009",
    investmentId: "inv-012",
    investmentName: "HealthTech Solutions",
    category: "Capital Gains (Long-Term)",
    taxAdvantage: "Standard",
    estimatedTax: 238000,
    dueDate: "2026-12-15",
    quarter: "Q4",
    year: 2026,
    basisAmount: 4000000,
    gainAmount: 1200000,
    taxRate: 0.199,
    notes: "Projected exit in Q4 - LTCG",
    status: "Estimated",
  },
  {
    id: "tax-010",
    investmentId: "inv-005",
    investmentName: "DeFi Protocol X",
    category: "Capital Gains (Short-Term)",
    taxAdvantage: "Standard",
    estimatedTax: 0,
    dueDate: "2026-12-15",
    quarter: "Q4",
    year: 2026,
    basisAmount: 2000000,
    gainAmount: -1200000,
    taxRate: 0,
    notes: "Capital loss - can offset gains elsewhere",
    status: "Estimated",
  },
];

// Cash Requirements Timeline
export const cashRequirements: CashRequirement[] = [
  {
    id: "cash-001",
    description: "PR Property Tax Payment",
    amount: 127000,
    dueDate: "2026-02-01",
    category: "Tax Payment",
    source: "Puerto Rico Properties",
    priority: "Critical",
    status: "Pending",
  },
  {
    id: "cash-002",
    description: "Hospital Humacao Payroll Funding",
    amount: 850000,
    dueDate: "2026-02-05",
    category: "Operating Expense",
    source: "Hospital Humacao",
    priority: "Critical",
    status: "Pending",
  },
  {
    id: "cash-003",
    description: "PPLI Annual Premium",
    amount: 2500000,
    dueDate: "2026-03-01",
    category: "PPLI Premium",
    source: "Dynasty Trust PPLI",
    priority: "High",
    status: "Scheduled",
  },
  {
    id: "cash-004",
    description: "Q1 Estimated Tax Payment",
    amount: 641000,
    dueDate: "2026-04-15",
    category: "Tax Payment",
    source: "Multiple Investments",
    priority: "Critical",
    status: "Pending",
  },
  {
    id: "cash-005",
    description: "GreenEnergy Corp Capital Call",
    amount: 2000000,
    dueDate: "2026-04-30",
    category: "Capital Call",
    source: "GreenEnergy Corp",
    priority: "High",
    status: "Scheduled",
  },
  {
    id: "cash-006",
    description: "Legal & Compliance Retainer",
    amount: 175000,
    dueDate: "2026-05-01",
    category: "Legal/Compliance",
    source: "Family Office Operations",
    priority: "Medium",
    status: "Scheduled",
  },
  {
    id: "cash-007",
    description: "Q2 Estimated Tax Payment",
    amount: 42000,
    dueDate: "2026-06-15",
    category: "Tax Payment",
    source: "Multiple Investments",
    priority: "Critical",
    status: "Pending",
  },
  {
    id: "cash-008",
    description: "PropTech Innovations Follow-On",
    amount: 500000,
    dueDate: "2026-07-01",
    category: "Capital Call",
    source: "PropTech Innovations",
    priority: "Medium",
    status: "Scheduled",
  },
  {
    id: "cash-009",
    description: "BioMed Research Bridge",
    amount: 1500000,
    dueDate: "2026-08-15",
    category: "Capital Call",
    source: "BioMed Research",
    priority: "High",
    status: "Pending",
  },
  {
    id: "cash-010",
    description: "Q3 Estimated Tax Payment",
    amount: 298000,
    dueDate: "2026-09-15",
    category: "Tax Payment",
    source: "CloudScale Systems",
    priority: "Critical",
    status: "Pending",
  },
  {
    id: "cash-011",
    description: "Staff Loan - Dave Martinez",
    amount: 150000,
    dueDate: "2026-10-01",
    category: "Staff Loan",
    source: "Staff Loan Program",
    priority: "Low",
    status: "Scheduled",
  },
  {
    id: "cash-012",
    description: "Q4 Estimated Tax Payment",
    amount: 238000,
    dueDate: "2026-12-15",
    category: "Tax Payment",
    source: "HealthTech Solutions",
    priority: "Critical",
    status: "Pending",
  },
];

// Income Streams
export const incomeStreams: IncomeStream[] = [
  {
    id: "income-001",
    source: "Puerto Rico Properties",
    investmentId: "inv-007",
    type: "Rental Income",
    amount: 185000,
    frequency: "Monthly",
    nextPaymentDate: "2026-02-01",
    taxTreatment: "Ordinary Income",
    reliability: "Guaranteed",
  },
  {
    id: "income-002",
    source: "Blockchain Capital Fund III",
    investmentId: "inv-001",
    type: "Distribution",
    amount: 1250000,
    frequency: "Quarterly",
    nextPaymentDate: "2026-03-31",
    taxTreatment: "K-1 Pass-Through",
    reliability: "Expected",
  },
  {
    id: "income-003",
    source: "FinServ Partners",
    investmentId: "inv-006",
    type: "Dividend",
    amount: 325000,
    frequency: "Quarterly",
    nextPaymentDate: "2026-03-15",
    taxTreatment: "Capital Gains (Long-Term)",
    reliability: "Expected",
  },
  {
    id: "income-004",
    source: "Staff Loan Interest",
    type: "Interest",
    amount: 8500,
    frequency: "Monthly",
    nextPaymentDate: "2026-02-01",
    taxTreatment: "Ordinary Income",
    reliability: "Guaranteed",
  },
  {
    id: "income-005",
    source: "CloudScale Systems",
    investmentId: "inv-010",
    type: "Distribution",
    amount: 400000,
    frequency: "Annual",
    nextPaymentDate: "2026-06-30",
    taxTreatment: "Capital Gains (Long-Term)",
    reliability: "Projected",
  },
  {
    id: "income-006",
    source: "Sustainable Agriculture Fund",
    investmentId: "inv-013",
    type: "Distribution",
    amount: 210000,
    frequency: "Quarterly",
    nextPaymentDate: "2026-03-31",
    taxTreatment: "K-1 Pass-Through",
    reliability: "Expected",
  },
  {
    id: "income-007",
    source: "HealthTech Solutions Exit",
    investmentId: "inv-012",
    type: "Sale Proceeds",
    amount: 5200000,
    frequency: "One-Time",
    nextPaymentDate: "2026-11-30",
    taxTreatment: "Capital Gains (Long-Term)",
    reliability: "Projected",
  },
];

// Staff Loans
export const staffLoans: StaffLoan[] = [
  {
    id: "loan-001",
    borrowerName: "Dave Martinez",
    principalAmount: 250000,
    outstandingBalance: 187500,
    interestRate: 4.5,
    originationDate: "2024-06-01",
    maturityDate: "2029-06-01",
    monthlyPayment: 4650,
    purpose: "Home purchase down payment",
    collateral: "Promissory note, employment agreement",
    status: "Current",
  },
  {
    id: "loan-002",
    borrowerName: "Sarah Chen (TechVenture)",
    principalAmount: 500000,
    outstandingBalance: 425000,
    interestRate: 3.75,
    originationDate: "2023-09-15",
    maturityDate: "2028-09-15",
    monthlyPayment: 9125,
    purpose: "Exercise stock options",
    collateral: "TechVenture Alpha shares",
    status: "Current",
  },
  {
    id: "loan-003",
    borrowerName: "Michael Torres (FinServ)",
    principalAmount: 750000,
    outstandingBalance: 650000,
    interestRate: 4.0,
    originationDate: "2024-01-10",
    maturityDate: "2029-01-10",
    monthlyPayment: 13825,
    purpose: "Co-investment in FinServ expansion",
    collateral: "FinServ Partners equity",
    status: "Current",
  },
  {
    id: "loan-004",
    borrowerName: "James Thornton (GreenEnergy)",
    principalAmount: 1000000,
    outstandingBalance: 920000,
    interestRate: 3.5,
    originationDate: "2024-04-01",
    maturityDate: "2030-04-01",
    monthlyPayment: 15250,
    purpose: "Exercise founder shares",
    collateral: "GreenEnergy Corp shares",
    status: "Current",
  },
];

// PPLI Policies
export const ppliPolicies: PPLIPolicy[] = [
  {
    id: "ppli-001",
    carrier: "Lombard International",
    policyNumber: "LI-2024-BP-001",
    deathBenefit: 50000000,
    cashValue: 28500000,
    annualPremium: 2500000,
    nextPremiumDue: "2026-03-01",
    assetsHeld: [
      "Blockchain Capital Fund III (partial)",
      "GreenEnergy Corp",
      "Hedge Fund Allocation",
    ],
    taxBenefit: "Tax-free growth, estate tax efficient transfer",
    beneficiaries: ["Dynasty Trust", "SIE Foundation"],
  },
];

// Calculated Summaries
export const calculateTaxSummary = () => {
  const byQuarter: Record<string, number> = {};
  const byCategory: Record<string, number> = {};
  const byAdvantage: Record<string, number> = {};
  
  taxEstimates.forEach(tax => {
    const qKey = `${tax.year} ${tax.quarter}`;
    byQuarter[qKey] = (byQuarter[qKey] || 0) + tax.estimatedTax;
    byCategory[tax.category] = (byCategory[tax.category] || 0) + tax.estimatedTax;
    byAdvantage[tax.taxAdvantage] = (byAdvantage[tax.taxAdvantage] || 0) + tax.estimatedTax;
  });
  
  const totalTax = taxEstimates.reduce((sum, t) => sum + t.estimatedTax, 0);
  const totalDeferred = taxEstimates.filter(t => t.status === "Deferred").reduce((sum, t) => sum + t.estimatedTax, 0);
  const taxSaved = taxEstimates.filter(t => t.taxAdvantage !== "Standard").reduce((sum, t) => {
    const standardRate = t.category.includes("Long-Term") ? 0.238 : 0.37;
    return sum + (t.gainAmount * standardRate - t.estimatedTax);
  }, 0);
  
  return { byQuarter, byCategory, byAdvantage, totalTax, totalDeferred, taxSaved };
};

export const calculateCashFlowSummary = () => {
  const totalCashOut = cashRequirements.reduce((sum, c) => sum + c.amount, 0);
  const cashOutByCategory: Record<string, number> = {};
  const cashOutByMonth: Record<string, number> = {};
  
  cashRequirements.forEach(req => {
    cashOutByCategory[req.category] = (cashOutByCategory[req.category] || 0) + req.amount;
    const month = req.dueDate.substring(0, 7);
    cashOutByMonth[month] = (cashOutByMonth[month] || 0) + req.amount;
  });
  
  const annualizedIncome = incomeStreams.reduce((sum, inc) => {
    const multiplier = inc.frequency === "Monthly" ? 12 : 
                       inc.frequency === "Quarterly" ? 4 : 
                       inc.frequency === "Annual" ? 1 : 1;
    return sum + (inc.amount * multiplier);
  }, 0);
  
  const guaranteedIncome = incomeStreams
    .filter(i => i.reliability === "Guaranteed")
    .reduce((sum, inc) => {
      const multiplier = inc.frequency === "Monthly" ? 12 : 
                         inc.frequency === "Quarterly" ? 4 : 
                         inc.frequency === "Annual" ? 1 : 1;
      return sum + (inc.amount * multiplier);
    }, 0);
  
  const totalLoansOutstanding = staffLoans.reduce((sum, l) => sum + l.outstandingBalance, 0);
  const monthlyLoanPayments = staffLoans.reduce((sum, l) => sum + l.monthlyPayment, 0);
  
  const totalPPLICashValue = ppliPolicies.reduce((sum, p) => sum + p.cashValue, 0);
  const totalPPLIPremiums = ppliPolicies.reduce((sum, p) => sum + p.annualPremium, 0);
  
  return {
    totalCashOut,
    cashOutByCategory,
    cashOutByMonth,
    annualizedIncome,
    guaranteedIncome,
    netCashFlow: annualizedIncome - totalCashOut,
    totalLoansOutstanding,
    monthlyLoanPayments,
    totalPPLICashValue,
    totalPPLIPremiums,
  };
};

export const calculateRebalanceSummary = () => {
  const pending = rebalanceRecommendations.filter(r => r.approved === null);
  const approved = rebalanceRecommendations.filter(r => r.approved === true && !r.completed);
  const declined = rebalanceRecommendations.filter(r => r.approved === false);
  const completed = rebalanceRecommendations.filter(r => r.completed);
  
  const totalBuyAmount = rebalanceRecommendations
    .filter(r => r.approved === true && (r.action === "Buy" || r.action === "Add"))
    .reduce((sum, r) => sum + r.dollarAmount, 0);
  
  const totalSellAmount = rebalanceRecommendations
    .filter(r => r.approved === true && (r.action === "Sell" || r.action === "Exit" || r.action === "Trim"))
    .reduce((sum, r) => sum + Math.abs(r.dollarAmount), 0);
  
  return {
    pending: pending.length,
    approved: approved.length,
    declined: declined.length,
    completed: completed.length,
    totalBuyAmount,
    totalSellAmount,
    netCapitalFlow: totalBuyAmount - totalSellAmount,
  };
};

// Net Worth Summary
export const netWorthSummary = {
  cashOnHand: 4500000,
  publicSecurities: 8200000,
  cryptoLiquid: 3100000,
  privateEquity: 45700000,
  realEstate: 50000000,
  fundInvestments: 23000000,
  ppliCashValue: 28500000,
  trustAssets: 15000000,
  mortgages: 12000000,
  staffLoansReceivable: 2182500,
  otherLiabilities: 850000,
  
  get totalAssets() {
    return this.cashOnHand + this.publicSecurities + this.cryptoLiquid +
           this.privateEquity + this.realEstate + this.fundInvestments +
           this.ppliCashValue + this.trustAssets + this.staffLoansReceivable;
  },
  get totalLiabilities() {
    return this.mortgages + this.otherLiabilities;
  },
  get netWorth() {
    return this.totalAssets - this.totalLiabilities;
  },
};


// ============================================
// VALUE IMPACT DASHBOARD DATA
// Savings tracking, baseline comparisons, and Ramprate attribution
// ============================================

export interface PortfolioSnapshot {
  date: string;
  month: string;
  quarter: string;
  year: number;
  totalValue: number;
  liquidValue: number;
  illiquidValue: number;
  monthOverMonthChange: number;
  monthOverMonthPercent: number;
  quarterOverQuarterChange: number;
  quarterOverQuarterPercent: number;
  yearOverYearChange: number;
  yearOverYearPercent: number;
}

export interface SavingsRecord {
  id: string;
  date: string;
  category: "Tax Optimization" | "Contract Termination" | "Fee Reduction" | "Vendor Renegotiation" | "Process Efficiency" | "Compliance Avoidance" | "Insurance Optimization";
  description: string;
  baselineAmount: number; // What would have been spent
  actualAmount: number; // What was actually spent
  savingsAmount: number; // Difference
  savingsPercent: number;
  proofPoint: string; // Evidence/documentation
  attributedTo: "Ramprate" | "Internal" | "External Advisor" | "Market Conditions";
  ramprateFeePercent: number; // Ramprate's share of savings
  ramprateFeeDollars: number;
  netSavingsToSIE: number;
  realizationDate: string; // When savings materialize
  recurring: boolean;
  annualizedSavings: number;
  status: "Projected" | "Realized" | "Verified";
}

export interface ContractTermination {
  id: string;
  vendorName: string;
  contractType: string;
  originalAnnualCost: number;
  terminationDate: string;
  terminationFee: number;
  replacementCost: number;
  annualSavings: number;
  savingsStartDate: string;
  cumulativeSavings: number;
  proofPoint: string;
  status: "Terminated" | "In Negotiation" | "Pending";
}

export interface MonthlyPerformance {
  month: string;
  year: number;
  portfolioValue: number;
  savingsRealized: number;
  savingsProjected: number;
  ramprateAllocation: number;
  netToSIE: number;
  cumulativeSavings: number;
  baselineSpend: number;
  actualSpend: number;
}

// 24-Month Portfolio Snapshots
export const portfolioSnapshots: PortfolioSnapshot[] = [
  { date: "2024-02-01", month: "Feb 2024", quarter: "Q1 2024", year: 2024, totalValue: 426645000, liquidValue: 33532800, illiquidValue: 393112200, monthOverMonthChange: 3592800, monthOverMonthPercent: 0.85, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-03-01", month: "Mar 2024", quarter: "Q1 2024", year: 2024, totalValue: 433531200, liquidValue: 35329200, illiquidValue: 398202000, monthOverMonthChange: 6886200, monthOverMonthPercent: 1.61, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-04-01", month: "Apr 2024", quarter: "Q2 2024", year: 2024, totalValue: 428740800, liquidValue: 31437000, illiquidValue: 397303800, monthOverMonthChange: -4790400, monthOverMonthPercent: -1.10, quarterOverQuarterChange: 2095800, quarterOverQuarterPercent: 0.49, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-05-01", month: "May 2024", quarter: "Q2 2024", year: 2024, totalValue: 438621000, liquidValue: 36227400, illiquidValue: 402393600, monthOverMonthChange: 9880200, monthOverMonthPercent: 2.30, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-06-01", month: "Jun 2024", quarter: "Q2 2024", year: 2024, totalValue: 445806600, liquidValue: 38323200, illiquidValue: 407483400, monthOverMonthChange: 7185600, monthOverMonthPercent: 1.64, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-07-01", month: "Jul 2024", quarter: "Q3 2024", year: 2024, totalValue: 452692800, liquidValue: 40419000, illiquidValue: 412273800, monthOverMonthChange: 6886200, monthOverMonthPercent: 1.54, quarterOverQuarterChange: 23952000, quarterOverQuarterPercent: 5.59, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-08-01", month: "Aug 2024", quarter: "Q3 2024", year: 2024, totalValue: 448501200, liquidValue: 36526800, illiquidValue: 411974400, monthOverMonthChange: -4191600, monthOverMonthPercent: -0.93, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-09-01", month: "Sep 2024", quarter: "Q3 2024", year: 2024, totalValue: 456285600, liquidValue: 39221400, illiquidValue: 417064200, monthOverMonthChange: 7784400, monthOverMonthPercent: 1.74, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-10-01", month: "Oct 2024", quarter: "Q4 2024", year: 2024, totalValue: 464369400, liquidValue: 42514800, illiquidValue: 421854600, monthOverMonthChange: 8083800, monthOverMonthPercent: 1.77, quarterOverQuarterChange: 11676600, quarterOverQuarterPercent: 2.56, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-11-01", month: "Nov 2024", quarter: "Q4 2024", year: 2024, totalValue: 472453200, liquidValue: 44311200, illiquidValue: 428142000, monthOverMonthChange: 8083800, monthOverMonthPercent: 1.74, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2024-12-01", month: "Dec 2024", quarter: "Q4 2024", year: 2024, totalValue: 477543000, liquidValue: 45508800, illiquidValue: 432034200, monthOverMonthChange: 5089800, monthOverMonthPercent: 1.08, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 0, yearOverYearPercent: 0 },
  { date: "2025-01-01", month: "Jan 2025", quarter: "Q1 2025", year: 2025, totalValue: 482632800, liquidValue: 47305200, illiquidValue: 435327600, monthOverMonthChange: 5089800, monthOverMonthPercent: 1.07, quarterOverQuarterChange: 18263400, quarterOverQuarterPercent: 3.93, yearOverYearChange: 55987800, yearOverYearPercent: 13.12 },
  { date: "2025-02-01", month: "Feb 2025", quarter: "Q1 2025", year: 2025, totalValue: 475746600, liquidValue: 43413000, illiquidValue: 432333600, monthOverMonthChange: -6886200, monthOverMonthPercent: -1.43, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 49101600, yearOverYearPercent: 11.51 },
  { date: "2025-03-01", month: "Mar 2025", quarter: "Q1 2025", year: 2025, totalValue: 485327400, liquidValue: 45209400, illiquidValue: 440118000, monthOverMonthChange: 9580800, monthOverMonthPercent: 2.01, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 51796200, yearOverYearPercent: 11.95 },
  { date: "2025-04-01", month: "Apr 2025", quarter: "Q2 2025", year: 2025, totalValue: 480537000, liquidValue: 42514800, illiquidValue: 438022200, monthOverMonthChange: -4790400, monthOverMonthPercent: -0.99, quarterOverQuarterChange: -2095800, quarterOverQuarterPercent: -0.43, yearOverYearChange: 51796200, yearOverYearPercent: 12.08 },
  { date: "2025-05-01", month: "May 2025", quarter: "Q2 2025", year: 2025, totalValue: 488620800, liquidValue: 44311200, illiquidValue: 444309600, monthOverMonthChange: 8083800, monthOverMonthPercent: 1.68, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 49999800, yearOverYearPercent: 11.40 },
  { date: "2025-06-01", month: "Jun 2025", quarter: "Q2 2025", year: 2025, totalValue: 493411200, liquidValue: 45508800, illiquidValue: 447902400, monthOverMonthChange: 4790400, monthOverMonthPercent: 0.98, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 47604600, yearOverYearPercent: 10.68 },
  { date: "2025-07-01", month: "Jul 2025", quarter: "Q3 2025", year: 2025, totalValue: 498501000, liquidValue: 47305200, illiquidValue: 451195800, monthOverMonthChange: 5089800, monthOverMonthPercent: 1.03, quarterOverQuarterChange: 12874200, quarterOverQuarterPercent: 2.68, yearOverYearChange: 45808200, yearOverYearPercent: 10.12 },
  { date: "2025-08-01", month: "Aug 2025", quarter: "Q3 2025", year: 2025, totalValue: 491614800, liquidValue: 43413000, illiquidValue: 448201800, monthOverMonthChange: -6886200, monthOverMonthPercent: -1.38, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 43113600, yearOverYearPercent: 9.61 },
  { date: "2025-09-01", month: "Sep 2025", quarter: "Q3 2025", year: 2025, totalValue: 496405200, liquidValue: 45209400, illiquidValue: 451195800, monthOverMonthChange: 4790400, monthOverMonthPercent: 0.97, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 40119600, yearOverYearPercent: 8.79 },
  { date: "2025-10-01", month: "Oct 2025", quarter: "Q4 2025", year: 2025, totalValue: 500596800, liquidValue: 46407000, illiquidValue: 454189800, monthOverMonthChange: 4191600, monthOverMonthPercent: 0.84, quarterOverQuarterChange: 2095800, quarterOverQuarterPercent: 0.42, yearOverYearChange: 36227400, yearOverYearPercent: 7.80 },
  { date: "2025-11-01", month: "Nov 2025", quarter: "Q4 2025", year: 2025, totalValue: 497303400, liquidValue: 44311200, illiquidValue: 452992200, monthOverMonthChange: -3293400, monthOverMonthPercent: -0.66, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 24850200, yearOverYearPercent: 5.26 },
  { date: "2025-12-01", month: "Dec 2025", quarter: "Q4 2025", year: 2025, totalValue: 504189600, liquidValue: 46706400, illiquidValue: 457483200, monthOverMonthChange: 6886200, monthOverMonthPercent: 1.38, quarterOverQuarterChange: 0, quarterOverQuarterPercent: 0, yearOverYearChange: 26646600, yearOverYearPercent: 5.58 },
  { date: "2026-01-01", month: "Jan 2026", quarter: "Q1 2026", year: 2026, totalValue: 500896200, liquidValue: 47305200, illiquidValue: 453591000, monthOverMonthChange: -3293400, monthOverMonthPercent: -0.65, quarterOverQuarterChange: -3293400, quarterOverQuarterPercent: -0.65, yearOverYearChange: 18263400, yearOverYearPercent: 3.78 },
];

// Savings Records with Baseline Proof Points
export const savingsRecords: SavingsRecord[] = [
  {
    id: "sav-001",
    date: "2024-03-15",
    category: "Tax Optimization",
    description: "QSBS election on GreenEnergy Corp - $3M gain excluded",
    baselineAmount: 714000, // 23.8% LTCG on $3M
    actualAmount: 0,
    savingsAmount: 714000,
    savingsPercent: 100,
    proofPoint: "IRS Form 8949 filed with QSBS exclusion. Original purchase 2019, held >5 years. CPA verification letter on file.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 15,
    ramprateFeeDollars: 107100,
    netSavingsToSIE: 606900,
    realizationDate: "2024-04-15",
    recurring: false,
    annualizedSavings: 0,
    status: "Verified",
  },
  {
    id: "sav-002",
    date: "2024-05-01",
    category: "Contract Termination",
    description: "Legacy fund admin services - Citco replaced with in-house",
    baselineAmount: 485000, // Annual cost
    actualAmount: 125000, // New internal cost
    savingsAmount: 360000,
    savingsPercent: 74.2,
    proofPoint: "Citco termination letter dated 4/15/24. New internal hire at $125K/yr. 3-year contract comparison attached.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 20,
    ramprateFeeDollars: 72000,
    netSavingsToSIE: 288000,
    realizationDate: "2024-06-01",
    recurring: true,
    annualizedSavings: 360000,
    status: "Verified",
  },
  {
    id: "sav-003",
    date: "2024-07-20",
    category: "Fee Reduction",
    description: "Blockchain Capital Fund III - Management fee renegotiation",
    baselineAmount: 100000, // 2% on $5M
    actualAmount: 62500, // 1.25% negotiated
    savingsAmount: 37500,
    savingsPercent: 37.5,
    proofPoint: "Amended LPA Section 4.2 reducing management fee from 2.0% to 1.25%. GP acknowledgment letter attached.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 25,
    ramprateFeeDollars: 9375,
    netSavingsToSIE: 28125,
    realizationDate: "2024-08-01",
    recurring: true,
    annualizedSavings: 37500,
    status: "Verified",
  },
  {
    id: "sav-004",
    date: "2024-09-10",
    category: "Vendor Renegotiation",
    description: "Insurance portfolio consolidation - D&O, E&O, Cyber bundled",
    baselineAmount: 892000, // Previous separate policies
    actualAmount: 645000, // Bundled rate
    savingsAmount: 247000,
    savingsPercent: 27.7,
    proofPoint: "Marsh broker comparison showing 3 separate policies vs consolidated. New policy declarations attached.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 15,
    ramprateFeeDollars: 37050,
    netSavingsToSIE: 209950,
    realizationDate: "2024-10-01",
    recurring: true,
    annualizedSavings: 247000,
    status: "Verified",
  },
  {
    id: "sav-005",
    date: "2024-11-15",
    category: "Tax Optimization",
    description: "Opportunity Zone deferral on Hospital Humacao gains",
    baselineAmount: 1110000, // 37% on $3M ordinary income
    actualAmount: 0, // Deferred
    savingsAmount: 1110000,
    savingsPercent: 100,
    proofPoint: "Form 8997 filed. QOF certification from Treasury. 10-year hold commitment documented.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 10,
    ramprateFeeDollars: 111000,
    netSavingsToSIE: 999000,
    realizationDate: "2034-11-15",
    recurring: false,
    annualizedSavings: 0,
    status: "Verified",
  },
  {
    id: "sav-006",
    date: "2025-01-20",
    category: "Process Efficiency",
    description: "Automated reporting system - reduced external accounting",
    baselineAmount: 180000, // Annual external accounting
    actualAmount: 45000, // Software + minimal oversight
    savingsAmount: 135000,
    savingsPercent: 75,
    proofPoint: "Previous Marcum LLP engagement letter vs new Carta subscription. Time tracking showing 80% reduction in manual work.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 20,
    ramprateFeeDollars: 27000,
    netSavingsToSIE: 108000,
    realizationDate: "2025-02-01",
    recurring: true,
    annualizedSavings: 135000,
    status: "Verified",
  },
  {
    id: "sav-007",
    date: "2025-03-01",
    category: "Compliance Avoidance",
    description: "409A valuation compliance - avoided IRS penalties on 3 companies",
    baselineAmount: 450000, // Estimated penalties + interest
    actualAmount: 45000, // Valuation costs
    savingsAmount: 405000,
    savingsPercent: 90,
    proofPoint: "IRS Notice 2008-113 penalty schedule. Current 409A reports for TechVenture, CloudScale, HealthTech attached.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 15,
    ramprateFeeDollars: 60750,
    netSavingsToSIE: 344250,
    realizationDate: "2025-04-15",
    recurring: false,
    annualizedSavings: 0,
    status: "Verified",
  },
  {
    id: "sav-008",
    date: "2025-06-15",
    category: "Fee Reduction",
    description: "FinServ Partners carry reduction negotiation",
    baselineAmount: 310000, // 20% carry on $1.55M gains
    actualAmount: 232500, // 15% negotiated
    savingsAmount: 77500,
    savingsPercent: 25,
    proofPoint: "Side letter amendment reducing carried interest from 20% to 15% for investments >$3M. GP signature attached.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 25,
    ramprateFeeDollars: 19375,
    netSavingsToSIE: 58125,
    realizationDate: "2025-07-01",
    recurring: true,
    annualizedSavings: 77500,
    status: "Verified",
  },
  {
    id: "sav-009",
    date: "2025-09-01",
    category: "Insurance Optimization",
    description: "PPLI restructure - moved $5M additional assets into wrapper",
    baselineAmount: 238000, // Annual tax on gains outside PPLI
    actualAmount: 85000, // PPLI premium increase
    savingsAmount: 153000,
    savingsPercent: 64.3,
    proofPoint: "Lombard policy amendment. Tax projection showing deferred gains. Estate planning memo from counsel.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 15,
    ramprateFeeDollars: 22950,
    netSavingsToSIE: 130050,
    realizationDate: "2025-10-01",
    recurring: true,
    annualizedSavings: 153000,
    status: "Verified",
  },
  {
    id: "sav-010",
    date: "2025-11-15",
    category: "Contract Termination",
    description: "Terminated underperforming hedge fund allocation",
    baselineAmount: 125000, // Annual management fees
    actualAmount: 15000, // Redemption costs
    savingsAmount: 110000,
    savingsPercent: 88,
    proofPoint: "Redemption confirmation. 3-year performance comparison showing -12% vs benchmark +18%. Fee analysis attached.",
    attributedTo: "Internal",
    ramprateFeePercent: 0,
    ramprateFeeDollars: 0,
    netSavingsToSIE: 110000,
    realizationDate: "2025-12-31",
    recurring: true,
    annualizedSavings: 110000,
    status: "Verified",
  },
  {
    id: "sav-011",
    date: "2026-01-10",
    category: "Tax Optimization",
    description: "Conservation easement on Montana property",
    baselineAmount: 0,
    actualAmount: -420000, // Tax deduction value
    savingsAmount: 420000,
    savingsPercent: 100,
    proofPoint: "Qualified appraisal from ASA-certified appraiser. IRS Form 8283 filed. Land trust acceptance letter.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 12,
    ramprateFeeDollars: 50400,
    netSavingsToSIE: 369600,
    realizationDate: "2026-04-15",
    recurring: false,
    annualizedSavings: 0,
    status: "Projected",
  },
  {
    id: "sav-012",
    date: "2026-01-25",
    category: "Vendor Renegotiation",
    description: "Legal services RFP - reduced hourly rates across 3 firms",
    baselineAmount: 520000, // Historical annual legal spend
    actualAmount: 385000, // New negotiated rates
    savingsAmount: 135000,
    savingsPercent: 26,
    proofPoint: "Engagement letter comparisons. RFP responses from 5 firms. New rate cards from Cooley, Fenwick, Wilson Sonsini.",
    attributedTo: "Ramprate",
    ramprateFeePercent: 20,
    ramprateFeeDollars: 27000,
    netSavingsToSIE: 108000,
    realizationDate: "2026-02-01",
    recurring: true,
    annualizedSavings: 135000,
    status: "Realized",
  },
];

// Contract Terminations Detail
export const contractTerminations: ContractTermination[] = [
  {
    id: "term-001",
    vendorName: "Citco Fund Services",
    contractType: "Fund Administration",
    originalAnnualCost: 485000,
    terminationDate: "2024-05-01",
    terminationFee: 48500,
    replacementCost: 125000,
    annualSavings: 360000,
    savingsStartDate: "2024-06-01",
    cumulativeSavings: 720000, // 20 months
    proofPoint: "Termination letter, new hire offer letter, cost comparison spreadsheet",
    status: "Terminated",
  },
  {
    id: "term-002",
    vendorName: "Apex Clearing",
    contractType: "Custody Services",
    originalAnnualCost: 156000,
    terminationDate: "2024-08-15",
    terminationFee: 0,
    replacementCost: 89000,
    annualSavings: 67000,
    savingsStartDate: "2024-09-01",
    cumulativeSavings: 111667, // 17 months
    proofPoint: "Service agreement comparison, fee schedule analysis",
    status: "Terminated",
  },
  {
    id: "term-003",
    vendorName: "Marcum LLP",
    contractType: "External Accounting",
    originalAnnualCost: 180000,
    terminationDate: "2025-01-15",
    terminationFee: 15000,
    replacementCost: 45000,
    annualSavings: 135000,
    savingsStartDate: "2025-02-01",
    cumulativeSavings: 135000, // 12 months
    proofPoint: "Engagement letter termination, Carta subscription agreement",
    status: "Terminated",
  },
  {
    id: "term-004",
    vendorName: "BlueCrest Capital",
    contractType: "Hedge Fund Allocation",
    originalAnnualCost: 125000,
    terminationDate: "2025-11-15",
    terminationFee: 15000,
    replacementCost: 0,
    annualSavings: 110000,
    savingsStartDate: "2025-12-31",
    cumulativeSavings: 9167, // 1 month
    proofPoint: "Redemption confirmation, performance analysis",
    status: "Terminated",
  },
  {
    id: "term-005",
    vendorName: "Legacy Tax Advisors",
    contractType: "Tax Preparation",
    originalAnnualCost: 95000,
    terminationDate: "2026-03-01",
    terminationFee: 0,
    replacementCost: 65000,
    annualSavings: 30000,
    savingsStartDate: "2026-04-01",
    cumulativeSavings: 0,
    proofPoint: "RFP comparison, new engagement letter pending",
    status: "In Negotiation",
  },
];

// 24-Month Performance with Savings
export const monthlyPerformance: MonthlyPerformance[] = [
  { month: "Feb", year: 2024, portfolioValue: 142500000, savingsRealized: 0, savingsProjected: 0, ramprateAllocation: 0, netToSIE: 0, cumulativeSavings: 0, baselineSpend: 185000, actualSpend: 185000 },
  { month: "Mar", year: 2024, portfolioValue: 144800000, savingsRealized: 714000, savingsProjected: 0, ramprateAllocation: 107100, netToSIE: 606900, cumulativeSavings: 606900, baselineSpend: 185000, actualSpend: 185000 },
  { month: "Apr", year: 2024, portfolioValue: 143200000, savingsRealized: 0, savingsProjected: 360000, ramprateAllocation: 0, netToSIE: 0, cumulativeSavings: 606900, baselineSpend: 185000, actualSpend: 185000 },
  { month: "May", year: 2024, portfolioValue: 146500000, savingsRealized: 360000, savingsProjected: 0, ramprateAllocation: 72000, netToSIE: 288000, cumulativeSavings: 894900, baselineSpend: 225000, actualSpend: 135000 },
  { month: "Jun", year: 2024, portfolioValue: 148900000, savingsRealized: 30000, savingsProjected: 0, ramprateAllocation: 6000, netToSIE: 24000, cumulativeSavings: 918900, baselineSpend: 185000, actualSpend: 155000 },
  { month: "Jul", year: 2024, portfolioValue: 151200000, savingsRealized: 37500, savingsProjected: 0, ramprateAllocation: 9375, netToSIE: 28125, cumulativeSavings: 947025, baselineSpend: 195000, actualSpend: 157500 },
  { month: "Aug", year: 2024, portfolioValue: 149800000, savingsRealized: 30000, savingsProjected: 0, ramprateAllocation: 6000, netToSIE: 24000, cumulativeSavings: 971025, baselineSpend: 185000, actualSpend: 155000 },
  { month: "Sep", year: 2024, portfolioValue: 152400000, savingsRealized: 277000, savingsProjected: 0, ramprateAllocation: 43050, netToSIE: 233950, cumulativeSavings: 1204975, baselineSpend: 285000, actualSpend: 165000 },
  { month: "Oct", year: 2024, portfolioValue: 155100000, savingsRealized: 50583, savingsProjected: 0, ramprateAllocation: 9337, netToSIE: 41246, cumulativeSavings: 1246221, baselineSpend: 195000, actualSpend: 144417 },
  { month: "Nov", year: 2024, portfolioValue: 157800000, savingsRealized: 1160583, savingsProjected: 0, ramprateAllocation: 120337, netToSIE: 1040246, cumulativeSavings: 2286467, baselineSpend: 195000, actualSpend: 144417 },
  { month: "Dec", year: 2024, portfolioValue: 159500000, savingsRealized: 50583, savingsProjected: 0, ramprateAllocation: 9337, netToSIE: 41246, cumulativeSavings: 2327713, baselineSpend: 195000, actualSpend: 144417 },
  { month: "Jan", year: 2025, portfolioValue: 161200000, savingsRealized: 185583, savingsProjected: 0, ramprateAllocation: 36337, netToSIE: 149246, cumulativeSavings: 2476959, baselineSpend: 210000, actualSpend: 134417 },
  { month: "Feb", year: 2025, portfolioValue: 158900000, savingsRealized: 50583, savingsProjected: 0, ramprateAllocation: 9337, netToSIE: 41246, cumulativeSavings: 2518205, baselineSpend: 195000, actualSpend: 144417 },
  { month: "Mar", year: 2025, portfolioValue: 162100000, savingsRealized: 455583, savingsProjected: 0, ramprateAllocation: 70087, netToSIE: 385496, cumulativeSavings: 2903701, baselineSpend: 245000, actualSpend: 144417 },
  { month: "Apr", year: 2025, portfolioValue: 160500000, savingsRealized: 50583, savingsProjected: 0, ramprateAllocation: 9337, netToSIE: 41246, cumulativeSavings: 2944947, baselineSpend: 195000, actualSpend: 144417 },
  { month: "May", year: 2025, portfolioValue: 163200000, savingsRealized: 50583, savingsProjected: 0, ramprateAllocation: 9337, netToSIE: 41246, cumulativeSavings: 2986193, baselineSpend: 195000, actualSpend: 144417 },
  { month: "Jun", year: 2025, portfolioValue: 164800000, savingsRealized: 128083, savingsProjected: 0, ramprateAllocation: 28712, netToSIE: 99371, cumulativeSavings: 3085564, baselineSpend: 225000, actualSpend: 144417 },
  { month: "Jul", year: 2025, portfolioValue: 166500000, savingsRealized: 50583, savingsProjected: 0, ramprateAllocation: 9337, netToSIE: 41246, cumulativeSavings: 3126810, baselineSpend: 195000, actualSpend: 144417 },
  { month: "Aug", year: 2025, portfolioValue: 164200000, savingsRealized: 50583, savingsProjected: 0, ramprateAllocation: 9337, netToSIE: 41246, cumulativeSavings: 3168056, baselineSpend: 195000, actualSpend: 144417 },
  { month: "Sep", year: 2025, portfolioValue: 165800000, savingsRealized: 203583, savingsProjected: 0, ramprateAllocation: 32287, netToSIE: 171296, cumulativeSavings: 3339352, baselineSpend: 245000, actualSpend: 144417 },
  { month: "Oct", year: 2025, portfolioValue: 167200000, savingsRealized: 63083, savingsProjected: 0, ramprateAllocation: 11837, netToSIE: 51246, cumulativeSavings: 3390598, baselineSpend: 205000, actualSpend: 141917 },
  { month: "Nov", year: 2025, portfolioValue: 166100000, savingsRealized: 173083, savingsProjected: 0, ramprateAllocation: 11837, netToSIE: 161246, cumulativeSavings: 3551844, baselineSpend: 205000, actualSpend: 141917 },
  { month: "Dec", year: 2025, portfolioValue: 168400000, savingsRealized: 63083, savingsProjected: 0, ramprateAllocation: 11837, netToSIE: 51246, cumulativeSavings: 3603090, baselineSpend: 205000, actualSpend: 141917 },
  { month: "Jan", year: 2026, portfolioValue: 167300000, savingsRealized: 198083, savingsProjected: 420000, ramprateAllocation: 38837, netToSIE: 159246, cumulativeSavings: 3762336, baselineSpend: 220000, actualSpend: 141917 },
];

// Value Impact Summary Calculations
export const calculateValueImpactSummary = () => {
  const totalSavingsRealized = savingsRecords
    .filter(s => s.status === "Verified" || s.status === "Realized")
    .reduce((sum, s) => sum + s.savingsAmount, 0);
  
  const totalSavingsProjected = savingsRecords
    .filter(s => s.status === "Projected")
    .reduce((sum, s) => sum + s.savingsAmount, 0);
  
  const totalRamprateAllocation = savingsRecords
    .reduce((sum, s) => sum + s.ramprateFeeDollars, 0);
  
  const netSavingsToSIE = savingsRecords
    .reduce((sum, s) => sum + s.netSavingsToSIE, 0);
  
  const annualizedRecurringSavings = savingsRecords
    .filter(s => s.recurring)
    .reduce((sum, s) => sum + s.annualizedSavings, 0);
  
  const totalBaselineSpend = savingsRecords
    .reduce((sum, s) => sum + s.baselineAmount, 0);
  
  const totalActualSpend = savingsRecords
    .reduce((sum, s) => sum + s.actualAmount, 0);
  
  const overallSavingsPercent = totalBaselineSpend > 0 
    ? ((totalBaselineSpend - totalActualSpend) / totalBaselineSpend) * 100 
    : 0;
  
  const savingsByCategory: Record<string, number> = {};
  const savingsByAttribution: Record<string, number> = {};
  
  savingsRecords.forEach(s => {
    savingsByCategory[s.category] = (savingsByCategory[s.category] || 0) + s.savingsAmount;
    savingsByAttribution[s.attributedTo] = (savingsByAttribution[s.attributedTo] || 0) + s.savingsAmount;
  });
  
  const ramprateAttributedSavings = savingsRecords
    .filter(s => s.attributedTo === "Ramprate")
    .reduce((sum, s) => sum + s.savingsAmount, 0);
  
  const ramprateROI = totalRamprateAllocation > 0 
    ? ramprateAttributedSavings / totalRamprateAllocation 
    : 0;
  
  // Latest month performance
  const latestMonth = monthlyPerformance[monthlyPerformance.length - 1];
  const previousMonth = monthlyPerformance[monthlyPerformance.length - 2];
  const yearAgoMonth = monthlyPerformance.find(m => 
    m.month === latestMonth.month && m.year === latestMonth.year - 1
  );
  
  const monthOverMonthChange = latestMonth.portfolioValue - previousMonth.portfolioValue;
  const monthOverMonthPercent = (monthOverMonthChange / previousMonth.portfolioValue) * 100;
  
  const yearOverYearChange = yearAgoMonth 
    ? latestMonth.portfolioValue - yearAgoMonth.portfolioValue 
    : 0;
  const yearOverYearPercent = yearAgoMonth 
    ? (yearOverYearChange / yearAgoMonth.portfolioValue) * 100 
    : 0;
  
  return {
    totalSavingsRealized,
    totalSavingsProjected,
    totalRamprateAllocation,
    netSavingsToSIE,
    annualizedRecurringSavings,
    totalBaselineSpend,
    totalActualSpend,
    overallSavingsPercent,
    savingsByCategory,
    savingsByAttribution,
    ramprateAttributedSavings,
    ramprateROI,
    monthOverMonthChange,
    monthOverMonthPercent,
    yearOverYearChange,
    yearOverYearPercent,
    cumulativeSavings: latestMonth.cumulativeSavings,
  };
};

// Contract Termination Summary
export const calculateTerminationSummary = () => {
  const totalAnnualSavings = contractTerminations
    .filter(c => c.status === "Terminated")
    .reduce((sum, c) => sum + c.annualSavings, 0);
  
  const totalCumulativeSavings = contractTerminations
    .reduce((sum, c) => sum + c.cumulativeSavings, 0);
  
  const totalTerminationFees = contractTerminations
    .reduce((sum, c) => sum + c.terminationFee, 0);
  
  const netSavings = totalCumulativeSavings - totalTerminationFees;
  
  const pendingAnnualSavings = contractTerminations
    .filter(c => c.status === "In Negotiation" || c.status === "Pending")
    .reduce((sum, c) => sum + c.annualSavings, 0);
  
  return {
    totalAnnualSavings,
    totalCumulativeSavings,
    totalTerminationFees,
    netSavings,
    pendingAnnualSavings,
    terminatedCount: contractTerminations.filter(c => c.status === "Terminated").length,
    pendingCount: contractTerminations.filter(c => c.status !== "Terminated").length,
  };
};
