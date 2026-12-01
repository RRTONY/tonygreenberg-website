import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/taxManagement.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * TAX MANAGEMENT & RELIEF OPTIONS
 * Comprehensive tax strategies, AGI reduction techniques, and document polling
 * 
 * © 2025 SIE Portfolio Intelligence™. All Rights Reserved.
 */

// ============================================
// TAX RELIEF STRATEGIES
// ============================================

export interface TaxStrategy {
  id: string;
  name: string;
  category: TaxCategory;
  description: string;
  agiReduction: boolean;
  estimatedSavings: string;
  requirements: string[];
  applicableTo: string[]; // Investment types
  complexity: "Low" | "Medium" | "High";
  timeToImplement: string;
  annualLimit?: string;
  notes: string;
}

export type TaxCategory = 
  | "Deferral"
  | "Deduction"
  | "Credit"
  | "Exclusion"
  | "Conversion"
  | "Charitable"
  | "Real Estate"
  | "Retirement"
  | "Business"
  | "International";

export const taxStrategies: TaxStrategy[] = [
  // ============================================
  // DEFERRAL STRATEGIES
  // ============================================
  {
    id: "qoz",
    name: "Qualified Opportunity Zone (QOZ)",
    category: "Deferral",
    description: "Defer and potentially eliminate capital gains by investing in designated opportunity zones. Puerto Rico investments qualify.",
    agiReduction: true,
    estimatedSavings: "15-100% of capital gains",
    requirements: [
      "Investment in QOZ Fund within 180 days of gain",
      "Hold for 5 years for 10% basis step-up",
      "Hold for 7 years for 15% basis step-up",
      "Hold for 10 years for 100% exclusion on new gains"
    ],
    applicableTo: ["Real Estate", "Equity", "Fund"],
    complexity: "High",
    timeToImplement: "30-90 days",
    annualLimit: "No limit",
    notes: "Puerto Rico properties and Hospital Humacao qualify. Significant tax benefit for long-term holds."
  },
  {
    id: "1031",
    name: "1031 Like-Kind Exchange",
    category: "Deferral",
    description: "Defer capital gains on real estate by exchanging into similar property within strict timelines.",
    agiReduction: true,
    estimatedSavings: "100% deferral of gains",
    requirements: [
      "Identify replacement property within 45 days",
      "Close within 180 days",
      "Use qualified intermediary",
      "Like-kind property (real estate for real estate)"
    ],
    applicableTo: ["Real Estate"],
    complexity: "Medium",
    timeToImplement: "45-180 days",
    annualLimit: "No limit",
    notes: "Applicable to Puerto Rico Properties and W Hotel. Can chain indefinitely."
  },
  {
    id: "installment-sale",
    name: "Installment Sale",
    category: "Deferral",
    description: "Spread capital gains recognition over multiple years by receiving payments over time.",
    agiReduction: true,
    estimatedSavings: "Varies by bracket management",
    requirements: [
      "Structured sale agreement",
      "At least one payment after tax year of sale",
      "Interest charged on deferred amounts"
    ],
    applicableTo: ["Real Estate", "Equity", "Crypto/Token"],
    complexity: "Medium",
    timeToImplement: "30-60 days",
    notes: "Useful for managing AGI in high-income years. Consider for large exits."
  },
  
  // ============================================
  // CHARITABLE STRATEGIES
  // ============================================
  {
    id: "crt",
    name: "Charitable Remainder Trust (CRT)",
    category: "Charitable",
    description: "Transfer appreciated assets to trust, receive income stream, charity gets remainder. Avoid capital gains.",
    agiReduction: true,
    estimatedSavings: "Up to 30% AGI deduction + capital gains avoidance",
    requirements: [
      "Irrevocable trust",
      "Minimum 10% remainder to charity",
      "Income stream for life or term of years",
      "Qualified appraisal for non-cash assets"
    ],
    applicableTo: ["Real Estate", "Equity", "Crypto/Token"],
    complexity: "High",
    timeToImplement: "60-90 days",
    annualLimit: "30% of AGI (60% for cash)",
    notes: "Excellent for highly appreciated crypto positions. Brock Pierce Foundation could be remainder beneficiary."
  },
  {
    id: "daf",
    name: "Donor Advised Fund (DAF)",
    category: "Charitable",
    description: "Contribute appreciated assets, get immediate deduction, recommend grants over time.",
    agiReduction: true,
    estimatedSavings: "Up to 30% AGI deduction",
    requirements: [
      "Contribution to qualified DAF sponsor",
      "Irrevocable gift",
      "Advisory privileges only (not control)"
    ],
    applicableTo: ["Equity", "Crypto/Token", "Fund"],
    complexity: "Low",
    timeToImplement: "1-7 days",
    annualLimit: "30% of AGI for appreciated assets",
    notes: "Quick way to bunch deductions. Fidelity Charitable accepts crypto directly."
  },
  {
    id: "qcd",
    name: "Qualified Charitable Distribution (QCD)",
    category: "Charitable",
    description: "Direct IRA distributions to charity, satisfies RMD without increasing AGI.",
    agiReduction: true,
    estimatedSavings: "Excludes up to $100K from AGI",
    requirements: [
      "Age 70½ or older",
      "Direct transfer from IRA to charity",
      "501(c)(3) organization"
    ],
    applicableTo: ["Retirement accounts"],
    complexity: "Low",
    timeToImplement: "7-14 days",
    annualLimit: "$100,000 per year",
    notes: "Reduces AGI which can lower Medicare premiums and Social Security taxation."
  },
  {
    id: "conservation-easement",
    name: "Conservation Easement",
    category: "Charitable",
    description: "Donate development rights on land, receive deduction for reduction in property value.",
    agiReduction: true,
    estimatedSavings: "Up to 50% AGI deduction (100% for farmers)",
    requirements: [
      "Qualified appraisal",
      "Perpetual restriction",
      "Conservation purpose",
      "Qualified organization recipient"
    ],
    applicableTo: ["Real Estate"],
    complexity: "High",
    timeToImplement: "90-180 days",
    annualLimit: "50% of AGI, 15-year carryforward",
    notes: "IRS scrutiny has increased. Ensure qualified appraisal and legitimate conservation purpose."
  },
  
  // ============================================
  // REAL ESTATE STRATEGIES
  // ============================================
  {
    id: "cost-segregation",
    name: "Cost Segregation Study",
    category: "Real Estate",
    description: "Accelerate depreciation by reclassifying building components to shorter recovery periods.",
    agiReduction: true,
    estimatedSavings: "20-40% of building cost in Year 1",
    requirements: [
      "Engineering-based study",
      "Property placed in service",
      "Commercial or residential rental property"
    ],
    applicableTo: ["Real Estate"],
    complexity: "Medium",
    timeToImplement: "30-60 days",
    notes: "W Hotel and Puerto Rico Properties are prime candidates. Combine with bonus depreciation."
  },
  {
    id: "reps",
    name: "Real Estate Professional Status (REPS)",
    category: "Real Estate",
    description: "Qualify as real estate professional to use rental losses against ordinary income.",
    agiReduction: true,
    estimatedSavings: "Unlimited loss deduction against ordinary income",
    requirements: [
      "750+ hours in real estate activities",
      "More than 50% of personal services in real estate",
      "Material participation in each rental activity"
    ],
    applicableTo: ["Real Estate"],
    complexity: "High",
    timeToImplement: "Ongoing",
    notes: "Requires significant time commitment. Consider grouping election for multiple properties."
  },
  {
    id: "bonus-depreciation",
    name: "Bonus Depreciation (100%)",
    category: "Real Estate",
    description: "Immediately deduct 100% of qualified property cost in year placed in service.",
    agiReduction: true,
    estimatedSavings: "100% of qualified property cost",
    requirements: [
      "New or used property (post-TCJA)",
      "Qualified improvement property",
      "Placed in service before phase-out"
    ],
    applicableTo: ["Real Estate", "Equipment"],
    complexity: "Low",
    timeToImplement: "Immediate",
    annualLimit: "No limit",
    notes: "Phasing down: 80% in 2023, 60% in 2024, 40% in 2025, 20% in 2026, 0% in 2027."
  },
  
  // ============================================
  // RETIREMENT & DEFERRAL
  // ============================================
  {
    id: "mega-backdoor-roth",
    name: "Mega Backdoor Roth",
    category: "Retirement",
    description: "Contribute after-tax dollars to 401(k) and convert to Roth for tax-free growth.",
    agiReduction: false,
    estimatedSavings: "Tax-free growth on up to $46K additional",
    requirements: [
      "401(k) plan allows after-tax contributions",
      "Plan allows in-service distributions or conversions",
      "Total 401(k) limit: $69,000 (2024)"
    ],
    applicableTo: ["Retirement accounts"],
    complexity: "Medium",
    timeToImplement: "30 days",
    annualLimit: "$69,000 total 401(k) limit",
    notes: "Check if any portfolio company 401(k) plans allow this strategy."
  },
  {
    id: "defined-benefit",
    name: "Defined Benefit Plan",
    category: "Retirement",
    description: "Contribute up to $275K+ annually to pension plan, fully deductible.",
    agiReduction: true,
    estimatedSavings: "Up to $275K+ deduction annually",
    requirements: [
      "Business income or self-employment",
      "Actuarial calculations required",
      "Ongoing funding commitment"
    ],
    applicableTo: ["Business income"],
    complexity: "High",
    timeToImplement: "60-90 days",
    annualLimit: "Based on actuarial calculation",
    notes: "Excellent for high-income years. Can be combined with 401(k)."
  },
  
  // ============================================
  // BUSINESS & ENTITY STRATEGIES
  // ============================================
  {
    id: "qsbs",
    name: "Qualified Small Business Stock (QSBS)",
    category: "Exclusion",
    description: "Exclude up to 100% of gain (up to $10M or 10x basis) on qualified small business stock.",
    agiReduction: true,
    estimatedSavings: "100% exclusion up to $10M per issuer",
    requirements: [
      "C-corporation with <$50M assets at issuance",
      "Active business (not services, finance, etc.)",
      "Hold for 5+ years",
      "Original issuance stock"
    ],
    applicableTo: ["Equity"],
    complexity: "Medium",
    timeToImplement: "At investment",
    annualLimit: "Greater of $10M or 10x basis per issuer",
    notes: "Review TechVenture Alpha, CloudScale Systems, HealthTech Solutions for QSBS eligibility."
  },
  {
    id: "section-199a",
    name: "Section 199A Pass-Through Deduction",
    category: "Deduction",
    description: "Deduct up to 20% of qualified business income from pass-through entities.",
    agiReduction: true,
    estimatedSavings: "20% of QBI",
    requirements: [
      "Pass-through entity income",
      "Below income thresholds or meet W-2/property tests",
      "Not specified service trade or business (above thresholds)"
    ],
    applicableTo: ["Fund", "Real Estate", "Equity (pass-through)"],
    complexity: "Medium",
    timeToImplement: "Annual",
    annualLimit: "20% of QBI, subject to limitations",
    notes: "Real estate and fund investments likely qualify. Review K-1s for QBI."
  },
  {
    id: "captive-insurance",
    name: "Captive Insurance Company",
    category: "Business",
    description: "Create insurance company to insure business risks, deduct premiums, accumulate reserves.",
    agiReduction: true,
    estimatedSavings: "Up to $2.65M in premium deductions",
    requirements: [
      "Legitimate business risks",
      "Arm's length premiums",
      "Proper insurance company structure",
      "Risk distribution requirements"
    ],
    applicableTo: ["Business income", "Real Estate"],
    complexity: "High",
    timeToImplement: "90-180 days",
    annualLimit: "$2.65M (831(b) election)",
    notes: "IRS scrutiny has increased. Ensure legitimate risks and proper structure."
  },
  
  // ============================================
  // INTERNATIONAL & SPECIAL
  // ============================================
  {
    id: "act-60",
    name: "Puerto Rico Act 60 (Export Services)",
    category: "International",
    description: "4% corporate tax rate on export services income for Puerto Rico residents.",
    agiReduction: true,
    estimatedSavings: "Reduce effective rate from 37% to 4%",
    requirements: [
      "Bona fide Puerto Rico resident",
      "Export services to non-PR clients",
      "Decree application and approval",
      "Employment requirements"
    ],
    applicableTo: ["Business income", "Services"],
    complexity: "High",
    timeToImplement: "90-180 days",
    notes: "Currently active. Monastery HQ and PR residency enable this benefit."
  },
  {
    id: "act-60-investor",
    name: "Puerto Rico Act 60 (Individual Investor)",
    category: "International",
    description: "0% tax on capital gains and dividends for Puerto Rico residents.",
    agiReduction: true,
    estimatedSavings: "0% on PR-sourced gains (vs 23.8%)",
    requirements: [
      "Bona fide Puerto Rico resident",
      "183+ days presence",
      "Closer connection to PR",
      "Tax home in PR"
    ],
    applicableTo: ["All investments"],
    complexity: "High",
    timeToImplement: "Ongoing residency",
    notes: "Gains on assets acquired after becoming PR resident qualify for 0% rate."
  },
  {
    id: "ppli",
    name: "Private Placement Life Insurance (PPLI)",
    category: "Deferral",
    description: "Wrap investments in life insurance policy for tax-deferred growth and tax-free death benefit.",
    agiReduction: false,
    estimatedSavings: "Tax-free growth + estate planning benefits",
    requirements: [
      "Qualified purchaser status",
      "Minimum premium (~$1M+)",
      "Diversification requirements",
      "Investor control limitations"
    ],
    applicableTo: ["All investments"],
    complexity: "High",
    timeToImplement: "60-90 days",
    notes: "Excellent for crypto holdings. Tax-free growth and estate planning in one vehicle."
  },
  {
    id: "charitable-llc",
    name: "Charitable LLC Structure",
    category: "Charitable",
    description: "Use LLC to hold charitable assets with flexibility beyond traditional foundations.",
    agiReduction: false,
    estimatedSavings: "Flexibility + potential deductions",
    requirements: [
      "LLC operating agreement",
      "Charitable purpose",
      "No immediate tax deduction (unlike foundation)"
    ],
    applicableTo: ["All investments"],
    complexity: "Medium",
    timeToImplement: "30-60 days",
    notes: "Brock Pierce Foundation could utilize this structure for flexibility."
  }
];

// ============================================
// AGI REDUCTION TECHNIQUES
// ============================================

export interface AGIReductionTechnique {
  id: string;
  name: string;
  maxReduction: string;
  applicability: string;
  timing: "Year-End" | "Ongoing" | "Event-Driven";
  description: string;
}

export const agiReductionTechniques: AGIReductionTechnique[] = [
  {
    id: "harvest-losses",
    name: "Tax Loss Harvesting",
    maxReduction: "$3,000 against ordinary income + unlimited against gains",
    applicability: "Crypto, public equities",
    timing: "Year-End",
    description: "Sell losing positions to offset gains. Crypto has no wash sale rule (currently)."
  },
  {
    id: "bunch-deductions",
    name: "Deduction Bunching",
    maxReduction: "Varies",
    applicability: "Charitable, medical, SALT",
    timing: "Year-End",
    description: "Concentrate deductions in alternating years to exceed standard deduction."
  },
  {
    id: "defer-income",
    name: "Income Deferral",
    maxReduction: "Unlimited",
    applicability: "Business income, bonuses",
    timing: "Year-End",
    description: "Delay invoicing or bonus payments to next tax year."
  },
  {
    id: "accelerate-deductions",
    name: "Accelerate Deductions",
    maxReduction: "Varies",
    applicability: "Business expenses, property taxes",
    timing: "Year-End",
    description: "Prepay deductible expenses before year-end."
  },
  {
    id: "retirement-contributions",
    name: "Maximize Retirement Contributions",
    maxReduction: "$69,000+ (401k + DB plan)",
    applicability: "Earned income",
    timing: "Ongoing",
    description: "Max out 401(k), SEP-IRA, or defined benefit plan contributions."
  },
  {
    id: "hsa-contributions",
    name: "HSA Contributions",
    maxReduction: "$8,300 (family)",
    applicability: "High-deductible health plan",
    timing: "Ongoing",
    description: "Triple tax advantage: deductible, tax-free growth, tax-free withdrawals."
  },
  {
    id: "real-estate-losses",
    name: "Real Estate Professional Losses",
    maxReduction: "Unlimited",
    applicability: "Rental real estate",
    timing: "Ongoing",
    description: "Use rental losses against ordinary income with REPS status."
  },
  {
    id: "oil-gas-deductions",
    name: "Oil & Gas Intangible Drilling Costs",
    maxReduction: "Up to 100% of investment",
    applicability: "Oil & gas investments",
    timing: "Event-Driven",
    description: "Deduct intangible drilling costs in year incurred."
  }
];

// ============================================
// DOCUMENT POLLING SYSTEM
// ============================================

export interface DocumentRequest {
  id: string;
  investmentId: string;
  investmentName: string;
  documentType: string;
  status: "Pending" | "Requested" | "Received" | "Overdue" | "N/A";
  requestDate?: string;
  dueDate?: string;
  receivedDate?: string;
  contactEmail: string;
  remindersSent: number;
  lastReminderDate?: string;
  nextReminderDate?: string;
  notes: string;
}

export interface InvestmentDocumentStatus {
  investmentId: string;
  investmentName: string;
  totalRequired: number;
  totalReceived: number;
  completionPercent: number;
  lastPolled: string;
  nextPollDate: string;
  overdueDocs: number;
  documents: DocumentRequest[];
}

export const documentTypes = [
  "Operating Agreement / Bylaws",
  "409A Valuation",
  "K-1 Tax Form",
  "Cap Table",
  "Audited Financials",
  "Quarterly Financials",
  "Insurance Certificate",
  "Board Minutes",
  "Stock Certificate",
  "Subscription Agreement",
  "Side Letter",
  "Annual Report"
];

// Sample document polling data for Brock Pierce investments
export const documentPollingData: InvestmentDocumentStatus[] = [
  {
    investmentId: "tether",
    investmentName: "Tether (USDT)",
    totalRequired: 8,
    totalReceived: 7,
    completionPercent: 88,
    lastPolled: "2025-01-28",
    nextPollDate: "2025-02-04",
    overdueDocs: 0,
    documents: [
      { id: "tether-1", investmentId: "tether", investmentName: "Tether (USDT)", documentType: "Operating Agreement / Bylaws", status: "Received", receivedDate: "2024-03-15", contactEmail: "legal@tether.to", remindersSent: 0, notes: "Current version on file" },
      { id: "tether-2", investmentId: "tether", investmentName: "Tether (USDT)", documentType: "K-1 Tax Form", status: "Received", receivedDate: "2025-01-15", contactEmail: "tax@tether.to", remindersSent: 0, notes: "2024 K-1 received" },
      { id: "tether-3", investmentId: "tether", investmentName: "Tether (USDT)", documentType: "Cap Table", status: "Received", receivedDate: "2024-06-01", contactEmail: "legal@tether.to", remindersSent: 0, notes: "Updated Q2 2024" },
      { id: "tether-4", investmentId: "tether", investmentName: "Tether (USDT)", documentType: "Audited Financials", status: "Received", receivedDate: "2024-09-30", contactEmail: "finance@tether.to", remindersSent: 0, notes: "BDO audit complete" },
      { id: "tether-5", investmentId: "tether", investmentName: "Tether (USDT)", documentType: "Insurance Certificate", status: "Received", receivedDate: "2024-12-01", contactEmail: "ops@tether.to", remindersSent: 0, notes: "D&O current" },
      { id: "tether-6", investmentId: "tether", investmentName: "Tether (USDT)", documentType: "Board Minutes", status: "Received", receivedDate: "2025-01-20", contactEmail: "legal@tether.to", remindersSent: 0, notes: "Q4 2024 minutes" },
      { id: "tether-7", investmentId: "tether", investmentName: "Tether (USDT)", documentType: "Quarterly Financials", status: "Received", receivedDate: "2025-01-25", contactEmail: "finance@tether.to", remindersSent: 0, notes: "Q4 2024 financials" },
      { id: "tether-8", investmentId: "tether", investmentName: "Tether (USDT)", documentType: "409A Valuation", status: "Requested", requestDate: "2025-01-20", dueDate: "2025-02-15", contactEmail: "finance@tether.to", remindersSent: 1, lastReminderDate: "2025-01-28", nextReminderDate: "2025-02-05", notes: "Requested updated 409A" }
    ]
  },
  {
    investmentId: "block-one",
    investmentName: "Block.one (EOS)",
    totalRequired: 8,
    totalReceived: 5,
    completionPercent: 63,
    lastPolled: "2025-01-25",
    nextPollDate: "2025-02-01",
    overdueDocs: 1,
    documents: [
      { id: "eos-1", investmentId: "block-one", investmentName: "Block.one (EOS)", documentType: "Operating Agreement / Bylaws", status: "Received", receivedDate: "2023-06-15", contactEmail: "legal@block.one", remindersSent: 0, notes: "On file" },
      { id: "eos-2", investmentId: "block-one", investmentName: "Block.one (EOS)", documentType: "K-1 Tax Form", status: "Received", receivedDate: "2025-01-10", contactEmail: "tax@block.one", remindersSent: 0, notes: "2024 K-1 received" },
      { id: "eos-3", investmentId: "block-one", investmentName: "Block.one (EOS)", documentType: "Cap Table", status: "Received", receivedDate: "2024-03-01", contactEmail: "legal@block.one", remindersSent: 0, notes: "Last update March 2024" },
      { id: "eos-4", investmentId: "block-one", investmentName: "Block.one (EOS)", documentType: "Audited Financials", status: "Overdue", requestDate: "2024-12-01", dueDate: "2025-01-15", contactEmail: "finance@block.one", remindersSent: 3, lastReminderDate: "2025-01-28", nextReminderDate: "2025-02-01", notes: "ESCALATE: 2 weeks overdue" },
      { id: "eos-5", investmentId: "block-one", investmentName: "Block.one (EOS)", documentType: "Insurance Certificate", status: "Received", receivedDate: "2024-11-15", contactEmail: "ops@block.one", remindersSent: 0, notes: "Current" },
      { id: "eos-6", investmentId: "block-one", investmentName: "Block.one (EOS)", documentType: "Board Minutes", status: "Requested", requestDate: "2025-01-15", dueDate: "2025-02-01", contactEmail: "legal@block.one", remindersSent: 2, lastReminderDate: "2025-01-25", nextReminderDate: "2025-02-01", notes: "Awaiting Q4 minutes" },
      { id: "eos-7", investmentId: "block-one", investmentName: "Block.one (EOS)", documentType: "Quarterly Financials", status: "Requested", requestDate: "2025-01-20", dueDate: "2025-02-10", contactEmail: "finance@block.one", remindersSent: 1, lastReminderDate: "2025-01-28", nextReminderDate: "2025-02-05", notes: "Q4 2024 requested" },
      { id: "eos-8", investmentId: "block-one", investmentName: "Block.one (EOS)", documentType: "409A Valuation", status: "Received", receivedDate: "2024-09-01", contactEmail: "finance@block.one", remindersSent: 0, notes: "Valid through March 2025" }
    ]
  },
  {
    investmentId: "blockchain-capital",
    investmentName: "Blockchain Capital",
    totalRequired: 10,
    totalReceived: 10,
    completionPercent: 100,
    lastPolled: "2025-01-30",
    nextPollDate: "2025-02-28",
    overdueDocs: 0,
    documents: [
      { id: "bc-1", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "Operating Agreement / Bylaws", status: "Received", receivedDate: "2023-01-15", contactEmail: "ir@blockchaincapital.com", remindersSent: 0, notes: "LPA on file" },
      { id: "bc-2", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "K-1 Tax Form", status: "Received", receivedDate: "2025-01-20", contactEmail: "tax@blockchaincapital.com", remindersSent: 0, notes: "2024 K-1 received early" },
      { id: "bc-3", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "Cap Table", status: "Received", receivedDate: "2024-12-31", contactEmail: "ir@blockchaincapital.com", remindersSent: 0, notes: "Year-end update" },
      { id: "bc-4", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "Audited Financials", status: "Received", receivedDate: "2024-04-15", contactEmail: "finance@blockchaincapital.com", remindersSent: 0, notes: "2023 audit complete" },
      { id: "bc-5", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "Insurance Certificate", status: "Received", receivedDate: "2024-12-01", contactEmail: "ops@blockchaincapital.com", remindersSent: 0, notes: "All policies current" },
      { id: "bc-6", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "Board Minutes", status: "Received", receivedDate: "2025-01-25", contactEmail: "ir@blockchaincapital.com", remindersSent: 0, notes: "LPAC minutes current" },
      { id: "bc-7", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "Quarterly Financials", status: "Received", receivedDate: "2025-01-28", contactEmail: "ir@blockchaincapital.com", remindersSent: 0, notes: "Q4 2024 report received" },
      { id: "bc-8", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "409A Valuation", status: "Received", receivedDate: "2024-12-15", contactEmail: "finance@blockchaincapital.com", remindersSent: 0, notes: "NAV report current" },
      { id: "bc-9", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "Subscription Agreement", status: "Received", receivedDate: "2019-03-15", contactEmail: "ir@blockchaincapital.com", remindersSent: 0, notes: "Original sub docs" },
      { id: "bc-10", investmentId: "blockchain-capital", investmentName: "Blockchain Capital", documentType: "Annual Report", status: "Received", receivedDate: "2025-01-30", contactEmail: "ir@blockchaincapital.com", remindersSent: 0, notes: "2024 annual report" }
    ]
  },
  {
    investmentId: "w-hotel-pr",
    investmentName: "W Hotel Puerto Rico",
    totalRequired: 8,
    totalReceived: 5,
    completionPercent: 63,
    lastPolled: "2025-01-20",
    nextPollDate: "2025-01-27",
    overdueDocs: 2,
    documents: [
      { id: "wh-1", investmentId: "w-hotel-pr", investmentName: "W Hotel Puerto Rico", documentType: "Operating Agreement / Bylaws", status: "Received", receivedDate: "2018-09-15", contactEmail: "legal@whotelspr.com", remindersSent: 0, notes: "Original docs on file" },
      { id: "wh-2", investmentId: "w-hotel-pr", investmentName: "W Hotel Puerto Rico", documentType: "K-1 Tax Form", status: "Received", receivedDate: "2025-01-18", contactEmail: "tax@whotelspr.com", remindersSent: 0, notes: "2024 K-1 received" },
      { id: "wh-3", investmentId: "w-hotel-pr", investmentName: "W Hotel Puerto Rico", documentType: "Cap Table", status: "Received", receivedDate: "2024-06-01", contactEmail: "legal@whotelspr.com", remindersSent: 0, notes: "80% ownership confirmed" },
      { id: "wh-4", investmentId: "w-hotel-pr", investmentName: "W Hotel Puerto Rico", documentType: "Audited Financials", status: "Requested", requestDate: "2025-01-10", dueDate: "2025-02-15", contactEmail: "finance@whotelspr.com", remindersSent: 2, lastReminderDate: "2025-01-25", nextReminderDate: "2025-02-01", notes: "2024 audit in progress" },
      { id: "wh-5", investmentId: "w-hotel-pr", investmentName: "W Hotel Puerto Rico", documentType: "Insurance Certificate", status: "Overdue", requestDate: "2024-12-01", dueDate: "2025-01-01", contactEmail: "ops@whotelspr.com", remindersSent: 4, lastReminderDate: "2025-01-28", nextReminderDate: "2025-01-30", notes: "CRITICAL: Insurance lapsed?" },
      { id: "wh-6", investmentId: "w-hotel-pr", investmentName: "W Hotel Puerto Rico", documentType: "Board Minutes", status: "Overdue", requestDate: "2024-11-15", dueDate: "2024-12-15", contactEmail: "legal@whotelspr.com", remindersSent: 5, lastReminderDate: "2025-01-28", nextReminderDate: "2025-01-30", notes: "ESCALATE: No response" },
      { id: "wh-7", investmentId: "w-hotel-pr", investmentName: "W Hotel Puerto Rico", documentType: "Quarterly Financials", status: "Received", receivedDate: "2025-01-22", contactEmail: "finance@whotelspr.com", remindersSent: 0, notes: "Q4 2024 received" },
      { id: "wh-8", investmentId: "w-hotel-pr", investmentName: "W Hotel Puerto Rico", documentType: "409A Valuation", status: "Received", receivedDate: "2024-08-15", contactEmail: "finance@whotelspr.com", remindersSent: 0, notes: "Appraisal current" }
    ]
  },
  {
    investmentId: "bitgo",
    investmentName: "BitGo",
    totalRequired: 8,
    totalReceived: 8,
    completionPercent: 100,
    lastPolled: "2025-01-29",
    nextPollDate: "2025-02-28",
    overdueDocs: 0,
    documents: [
      { id: "bg-1", investmentId: "bitgo", investmentName: "BitGo", documentType: "Operating Agreement / Bylaws", status: "Received", receivedDate: "2023-03-01", contactEmail: "legal@bitgo.com", remindersSent: 0, notes: "Current" },
      { id: "bg-2", investmentId: "bitgo", investmentName: "BitGo", documentType: "K-1 Tax Form", status: "Received", receivedDate: "2025-01-25", contactEmail: "tax@bitgo.com", remindersSent: 0, notes: "2024 K-1" },
      { id: "bg-3", investmentId: "bitgo", investmentName: "BitGo", documentType: "Cap Table", status: "Received", receivedDate: "2024-09-15", contactEmail: "legal@bitgo.com", remindersSent: 0, notes: "Post-Series C" },
      { id: "bg-4", investmentId: "bitgo", investmentName: "BitGo", documentType: "Audited Financials", status: "Received", receivedDate: "2024-05-01", contactEmail: "finance@bitgo.com", remindersSent: 0, notes: "2023 audit" },
      { id: "bg-5", investmentId: "bitgo", investmentName: "BitGo", documentType: "Insurance Certificate", status: "Received", receivedDate: "2024-12-15", contactEmail: "ops@bitgo.com", remindersSent: 0, notes: "All policies current" },
      { id: "bg-6", investmentId: "bitgo", investmentName: "BitGo", documentType: "Board Minutes", status: "Received", receivedDate: "2025-01-20", contactEmail: "legal@bitgo.com", remindersSent: 0, notes: "Q4 2024" },
      { id: "bg-7", investmentId: "bitgo", investmentName: "BitGo", documentType: "Quarterly Financials", status: "Received", receivedDate: "2025-01-28", contactEmail: "finance@bitgo.com", remindersSent: 0, notes: "Q4 2024" },
      { id: "bg-8", investmentId: "bitgo", investmentName: "BitGo", documentType: "409A Valuation", status: "Received", receivedDate: "2024-12-01", contactEmail: "finance@bitgo.com", remindersSent: 0, notes: "Current through June 2025" }
    ]
  },
  {
    investmentId: "estatex",
    investmentName: "EstateX",
    totalRequired: 8,
    totalReceived: 4,
    completionPercent: 50,
    lastPolled: "2025-01-28",
    nextPollDate: "2025-02-04",
    overdueDocs: 1,
    documents: [
      { id: "ex-1", investmentId: "estatex", investmentName: "EstateX", documentType: "Operating Agreement / Bylaws", status: "Received", receivedDate: "2024-02-15", contactEmail: "legal@estatex.eu", remindersSent: 0, notes: "On file" },
      { id: "ex-2", investmentId: "estatex", investmentName: "EstateX", documentType: "K-1 Tax Form", status: "Pending", contactEmail: "tax@estatex.eu", remindersSent: 0, notes: "First year - not yet due" },
      { id: "ex-3", investmentId: "estatex", investmentName: "EstateX", documentType: "Cap Table", status: "Received", receivedDate: "2024-08-01", contactEmail: "legal@estatex.eu", remindersSent: 0, notes: "Post-seed round" },
      { id: "ex-4", investmentId: "estatex", investmentName: "EstateX", documentType: "Audited Financials", status: "N/A", contactEmail: "finance@estatex.eu", remindersSent: 0, notes: "Early stage - not required" },
      { id: "ex-5", investmentId: "estatex", investmentName: "EstateX", documentType: "Insurance Certificate", status: "Requested", requestDate: "2025-01-15", dueDate: "2025-02-01", contactEmail: "ops@estatex.eu", remindersSent: 2, lastReminderDate: "2025-01-28", nextReminderDate: "2025-02-01", notes: "D&O requested" },
      { id: "ex-6", investmentId: "estatex", investmentName: "EstateX", documentType: "Board Minutes", status: "Overdue", requestDate: "2025-01-01", dueDate: "2025-01-15", contactEmail: "legal@estatex.eu", remindersSent: 3, lastReminderDate: "2025-01-28", nextReminderDate: "2025-01-30", notes: "Need Q4 2024 minutes" },
      { id: "ex-7", investmentId: "estatex", investmentName: "EstateX", documentType: "Quarterly Financials", status: "Received", receivedDate: "2025-01-20", contactEmail: "finance@estatex.eu", remindersSent: 0, notes: "Q4 2024" },
      { id: "ex-8", investmentId: "estatex", investmentName: "EstateX", documentType: "409A Valuation", status: "Received", receivedDate: "2024-11-01", contactEmail: "finance@estatex.eu", remindersSent: 0, notes: "Seed valuation" }
    ]
  }
];

// Calculate overall document completion
export const getOverallDocumentCompletion = (): number => {
  const totalRequired = documentPollingData.reduce((sum, inv) => sum + inv.totalRequired, 0);
  const totalReceived = documentPollingData.reduce((sum, inv) => sum + inv.totalReceived, 0);
  return Math.round((totalReceived / totalRequired) * 100);
};

// Get overdue documents
export const getOverdueDocuments = (): DocumentRequest[] => {
  return documentPollingData.flatMap(inv => 
    inv.documents.filter(doc => doc.status === "Overdue")
  );
};

// Get documents needing follow-up
export const getDocumentsNeedingFollowUp = (): DocumentRequest[] => {
  const today = new Date().toISOString().split('T')[0];
  return documentPollingData.flatMap(inv => 
    inv.documents.filter(doc => 
      doc.status === "Requested" && 
      doc.nextReminderDate && 
      doc.nextReminderDate <= today
    )
  );
};
