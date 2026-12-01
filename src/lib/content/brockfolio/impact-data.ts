import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/impactData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * IMPACT & DEAL FLOW DATA
 * ESG Framework, People Affected, PR Tracking, Deal Flow, Due Diligence
 */

// ESG Framework Types
export type ESGCategory = "Environmental" | "Social" | "Governance";
export type ESGRating = "AAA" | "AA" | "A" | "BBB" | "BB" | "B" | "CCC";

export interface ESGScore {
  environmental: number; // 0-100
  social: number; // 0-100
  governance: number; // 0-100
  overall: number; // 0-100
  rating: ESGRating;
  primaryCategory: ESGCategory;
  carbonCredits?: number;
  peopleAffected: number;
  valueToUniverse: string;
}

// Investment ESG Mapping
export interface InvestmentESG {
  investmentId: string;
  investmentName: string;
  esg: ESGScore;
  impactStories: string[];
  unmeasuredGood: string[];
}

// PR & Reputation Types
export type SentimentType = "Positive" | "Negative" | "Neutral";

export interface PressArticle {
  id: string;
  investmentId: string;
  title: string;
  publication: string;
  date: string;
  url: string;
  sentiment: SentimentType;
  reach: number; // estimated readers
  curated: boolean; // part of reputation repair
  excerpt: string;
}

export interface ReputationScore {
  investmentId: string;
  positiveArticles: number;
  negativeArticles: number;
  neutralArticles: number;
  netSentiment: number; // -100 to +100
  totalReach: number;
  reputationTrend: "Improving" | "Stable" | "Declining";
}

// Deal Flow Types
export type DealStatus = "Pipeline" | "Due Diligence" | "Negotiation" | "Closed" | "Declined" | "Kicked Back";
export type DeclineReason = 
  | "Valuation Too High"
  | "Poor Governance"
  | "Misaligned Values"
  | "Insufficient Traction"
  | "Market Concerns"
  | "Team Concerns"
  | "Conflict of Interest"
  | "Timing Not Right"
  | "Failed Due Diligence"
  | "Better Opportunity"
  | "Other";

export interface DealFlowItem {
  id: string;
  companyName: string;
  sector: string;
  stage: "Seed" | "Series A" | "Series B" | "Series C+" | "Growth" | "Late Stage";
  askAmount: number;
  proposedValuation: number;
  status: DealStatus;
  dateReceived: string;
  dateUpdated: string;
  source: string; // How they found us
  leadContact: string;
  esgScore?: number;
  criteriaScore: number; // 0-100 against investment criteria
  declineReason?: DeclineReason;
  declineNotes?: string;
  responseLetterSent: boolean;
}

// Due Diligence Checklist
export interface DueDiligenceChecklist {
  // Legal & Corporate
  certificateOfIncorporation: boolean;
  bylawsOrOperatingAgreement: boolean;
  boardMinutes: boolean;
  shareholderAgreements: boolean;
  stockOptionPlans: boolean;
  capTable: boolean;
  
  // Financial
  auditedFinancials: boolean;
  taxReturns3Years: boolean;
  bankStatements: boolean;
  debtSchedule: boolean;
  revenueProjections: boolean;
  burnRateAnalysis: boolean;
  
  // Valuation
  valuation409A: boolean;
  comparableAnalysis: boolean;
  dcfModel: boolean;
  
  // Operations
  customerContracts: boolean;
  vendorAgreements: boolean;
  employeeContracts: boolean;
  ipAssignments: boolean;
  patentsTrademarks: boolean;
  
  // Compliance
  regulatoryFilings: boolean;
  litigationHistory: boolean;
  insurancePolicies: boolean;
  dataPrivacyCompliance: boolean;
  
  // ESG Specific
  esgPolicy: boolean;
  carbonFootprintReport: boolean;
  diversityMetrics: boolean;
  governanceStructure: boolean;
  impactMeasurement: boolean;
}

export interface DueDiligenceStatus {
  investmentId: string;
  investmentName: string;
  checklist: DueDiligenceChecklist;
  completionPercent: number;
  status: "Not Started" | "In Progress" | "Complete" | "Issues Found";
  assignedTo: string;
  dueDate: string;
  notes: string[];
}

// Investment Application
export interface InvestmentApplication {
  id: string;
  companyName: string;
  foundersNames: string;
  email: string;
  website: string;
  sector: string;
  stage: string;
  askAmount: number;
  useOfFunds: string;
  problemSolved: string;
  solution: string;
  traction: string;
  team: string;
  whyUs: string; // Why seeking investment from SIE
  esgAlignment: string;
  impactPotential: string;
  dateSubmitted: string;
  status: "Pending Review" | "Under Review" | "Interview Scheduled" | "Due Diligence" | "Approved" | "Declined";
  criteriaGrade: "A" | "B" | "C" | "D" | "F";
  criteriaScores: {
    teamQuality: number;
    marketOpportunity: number;
    productFit: number;
    financialViability: number;
    esgAlignment: number;
    portfolioSynergy: number;
  };
  responseLetterType?: "Acceptance" | "Decline" | "More Info Needed";
  responseLetterSent: boolean;
}

// Brock Pierce Mission Quotes
export const missionQuotes = [
  {
    quote: "A billionaire to me is not someone with a billion dollars but someone who's positively impacting the lives of a billion people.",
    source: "LinkedIn",
    context: "Defining true wealth"
  },
  {
    quote: "I've committed to giving away everything I have. That's no concern of mine, because I don't need anything.",
    source: "Rolling Stone, 2018",
    context: "On philanthropy and purpose"
  },
  {
    quote: "True wealth is measured not by accumulation but by contribution.",
    source: "Brock Pierce Foundation",
    context: "Investment philosophy"
  },
  {
    quote: "We're here to help. We're here in service, and we serve through gifting. We're here to take our skills – our superpowers – and figure out how to help.",
    source: "Rolling Stone, 2018",
    context: "On community building"
  },
  {
    quote: "The universe is constantly throwing more coins and power-ups at you, and if you keep collecting them, you get more points and you go up in levels.",
    source: "Rolling Stone, 2018",
    context: "On opportunity and growth"
  },
  {
    quote: "I don't have time to even check. If you are making that effort, I'm gonna trust you. And if you're legit, I'm gonna give you all the tools I have until I see that you don't operate with integrity.",
    source: "Rolling Stone, 2018",
    context: "On trust and relationships"
  }
];

// Sample ESG Data for Portfolio
export const portfolioESG: InvestmentESG[] = [
  {
    investmentId: "inv-001",
    investmentName: "Blockchain Capital Fund III",
    esg: {
      environmental: 45,
      social: 78,
      governance: 92,
      overall: 72,
      rating: "A",
      primaryCategory: "Governance",
      carbonCredits: 0,
      peopleAffected: 2500000,
      valueToUniverse: "Democratizing access to financial services globally through decentralized technology"
    },
    impactStories: [
      "Funded 47 blockchain startups creating financial inclusion",
      "Portfolio companies serve 2.5M unbanked users",
      "Created 3,200+ jobs in emerging tech sector"
    ],
    unmeasuredGood: [
      "Developer education programs reaching 50K+ students",
      "Open source contributions benefiting entire ecosystem",
      "Mentorship network for underrepresented founders"
    ]
  },
  {
    investmentId: "inv-002",
    investmentName: "TechVenture Alpha",
    esg: {
      environmental: 62,
      social: 85,
      governance: 78,
      overall: 75,
      rating: "A",
      primaryCategory: "Social",
      carbonCredits: 1200,
      peopleAffected: 450000,
      valueToUniverse: "AI-powered healthcare diagnostics reducing misdiagnosis rates in underserved communities"
    },
    impactStories: [
      "Reduced diagnostic errors by 34% in partner clinics",
      "Expanded to 12 rural healthcare facilities",
      "Trained 200+ healthcare workers on AI tools"
    ],
    unmeasuredGood: [
      "Informal knowledge sharing with competitor startups",
      "Pro bono consulting for nonprofit health orgs"
    ]
  },
  {
    investmentId: "inv-003",
    investmentName: "GreenEnergy Partners",
    esg: {
      environmental: 95,
      social: 72,
      governance: 88,
      overall: 85,
      rating: "AAA",
      primaryCategory: "Environmental",
      carbonCredits: 45000,
      peopleAffected: 1200000,
      valueToUniverse: "Accelerating transition to renewable energy in developing markets"
    },
    impactStories: [
      "Installed 50MW of solar capacity in Puerto Rico post-Maria",
      "Reduced carbon emissions by 45,000 tons annually",
      "Created 800 local jobs in renewable sector"
    ],
    unmeasuredGood: [
      "Free energy audits for small businesses",
      "Educational workshops in local schools",
      "Emergency power support during natural disasters"
    ]
  },
  {
    investmentId: "inv-004",
    investmentName: "Hospital Humacao",
    esg: {
      environmental: 58,
      social: 98,
      governance: 82,
      overall: 79,
      rating: "AA",
      primaryCategory: "Social",
      carbonCredits: 500,
      peopleAffected: 850000,
      valueToUniverse: "Providing critical healthcare access to underserved Puerto Rican communities"
    },
    impactStories: [
      "Served 850K patients since investment",
      "Reduced ER wait times by 45%",
      "Launched free community health screenings"
    ],
    unmeasuredGood: [
      "Staff volunteer hours in community",
      "Medical supply donations to neighboring facilities",
      "Training programs for local medical students"
    ]
  },
  {
    investmentId: "inv-005",
    investmentName: "DeFi Protocol X",
    esg: {
      environmental: 35,
      social: 82,
      governance: 75,
      overall: 64,
      rating: "BBB",
      primaryCategory: "Social",
      carbonCredits: 0,
      peopleAffected: 3200000,
      valueToUniverse: "Enabling permissionless lending and borrowing for the unbanked"
    },
    impactStories: [
      "3.2M users accessing DeFi services",
      "Average user saving 40% on remittance fees",
      "Launched educational content in 12 languages"
    ],
    unmeasuredGood: [
      "Open source code used by 200+ projects",
      "Bug bounty program training security researchers"
    ]
  },
  {
    investmentId: "inv-006",
    investmentName: "Sustainable Agriculture Co",
    esg: {
      environmental: 92,
      social: 88,
      governance: 85,
      overall: 88,
      rating: "AAA",
      primaryCategory: "Environmental",
      carbonCredits: 28000,
      peopleAffected: 125000,
      valueToUniverse: "Regenerative farming practices restoring soil health and supporting local farmers"
    },
    impactStories: [
      "Converted 15,000 acres to regenerative practices",
      "Increased farmer income by average 35%",
      "Sequestered 28,000 tons of carbon"
    ],
    unmeasuredGood: [
      "Free soil testing for neighboring farms",
      "Seed sharing program with local communities",
      "Youth agriculture education programs"
    ]
  }
];

// Calculate total people affected
export const calculateTotalPeopleAffected = (): number => {
  return portfolioESG.reduce((total, inv) => total + inv.esg.peopleAffected, 0);
};

// Calculate total carbon credits
export const calculateTotalCarbonCredits = (): number => {
  return portfolioESG.reduce((total, inv) => total + (inv.esg.carbonCredits || 0), 0);
};

// Sample Press Articles
export const pressArticles: PressArticle[] = [
  {
    id: "pr-001",
    investmentId: "inv-001",
    title: "Blockchain Capital Fund Leads $50M Round for DeFi Startup",
    publication: "TechCrunch",
    date: "2024-11-15",
    url: "https://techcrunch.com/example",
    sentiment: "Positive",
    reach: 2500000,
    curated: true,
    excerpt: "The fund continues to identify promising blockchain ventures..."
  },
  {
    id: "pr-002",
    investmentId: "inv-003",
    title: "GreenEnergy Partners Completes Puerto Rico Solar Installation",
    publication: "Reuters",
    date: "2024-10-20",
    url: "https://reuters.com/example",
    sentiment: "Positive",
    reach: 5000000,
    curated: true,
    excerpt: "The project brings renewable energy to 50,000 homes..."
  },
  {
    id: "pr-003",
    investmentId: "inv-004",
    title: "Hospital Humacao Expands Emergency Services",
    publication: "Caribbean Business",
    date: "2024-09-05",
    url: "https://caribbeanbusiness.com/example",
    sentiment: "Positive",
    reach: 150000,
    curated: false,
    excerpt: "New wing opens to serve growing community needs..."
  },
  {
    id: "pr-004",
    investmentId: "inv-005",
    title: "DeFi Protocol Faces Regulatory Scrutiny",
    publication: "CoinDesk",
    date: "2024-08-12",
    url: "https://coindesk.com/example",
    sentiment: "Negative",
    reach: 1200000,
    curated: false,
    excerpt: "SEC inquiry raises questions about compliance..."
  },
  {
    id: "pr-005",
    investmentId: "inv-002",
    title: "AI Healthcare Startup Shows Promise in Rural Diagnostics",
    publication: "STAT News",
    date: "2024-12-01",
    url: "https://statnews.com/example",
    sentiment: "Positive",
    reach: 800000,
    curated: true,
    excerpt: "Early results show significant improvement in diagnostic accuracy..."
  }
];

// Sample Deal Flow
export const dealFlow: DealFlowItem[] = [
  {
    id: "deal-001",
    companyName: "CleanOcean Tech",
    sector: "Environmental",
    stage: "Series A",
    askAmount: 5000000,
    proposedValuation: 25000000,
    status: "Due Diligence",
    dateReceived: "2024-12-15",
    dateUpdated: "2025-01-20",
    source: "Warm Intro - Blockchain Capital",
    leadContact: "Sarah Chen",
    esgScore: 88,
    criteriaScore: 82,
    responseLetterSent: false
  },
  {
    id: "deal-002",
    companyName: "FinAccess Global",
    sector: "Fintech",
    stage: "Seed",
    askAmount: 1500000,
    proposedValuation: 8000000,
    status: "Pipeline",
    dateReceived: "2025-01-10",
    dateUpdated: "2025-01-10",
    source: "Application Portal",
    leadContact: "Marcus Johnson",
    esgScore: 72,
    criteriaScore: 68,
    responseLetterSent: false
  },
  {
    id: "deal-003",
    companyName: "CryptoLend Pro",
    sector: "DeFi",
    stage: "Series B",
    askAmount: 15000000,
    proposedValuation: 120000000,
    status: "Declined",
    dateReceived: "2024-11-01",
    dateUpdated: "2024-11-20",
    source: "Conference - Token2049",
    leadContact: "Alex Kim",
    esgScore: 45,
    criteriaScore: 52,
    declineReason: "Valuation Too High",
    declineNotes: "Strong team but valuation 3x comparable deals. Suggested reconnecting after down round.",
    responseLetterSent: true
  },
  {
    id: "deal-004",
    companyName: "AgriDAO",
    sector: "Agriculture/Web3",
    stage: "Seed",
    askAmount: 2000000,
    proposedValuation: 10000000,
    status: "Negotiation",
    dateReceived: "2024-12-01",
    dateUpdated: "2025-01-15",
    source: "Referral - Sustainable Ag Co",
    leadContact: "Maria Santos",
    esgScore: 91,
    criteriaScore: 85,
    responseLetterSent: false
  },
  {
    id: "deal-005",
    companyName: "FastPay Remittance",
    sector: "Fintech",
    stage: "Series A",
    askAmount: 8000000,
    proposedValuation: 40000000,
    status: "Kicked Back",
    dateReceived: "2024-10-15",
    dateUpdated: "2024-11-05",
    source: "Cold Outreach",
    leadContact: "David Park",
    esgScore: 58,
    criteriaScore: 61,
    declineReason: "Failed Due Diligence",
    declineNotes: "Discovered undisclosed regulatory issues in two markets. Team was not transparent.",
    responseLetterSent: true
  },
  {
    id: "deal-006",
    companyName: "SolarMicro",
    sector: "Clean Energy",
    stage: "Series A",
    askAmount: 6000000,
    proposedValuation: 30000000,
    status: "Closed",
    dateReceived: "2024-09-01",
    dateUpdated: "2024-12-15",
    source: "Warm Intro - GreenEnergy Partners",
    leadContact: "Jennifer Wu",
    esgScore: 94,
    criteriaScore: 89,
    responseLetterSent: true
  }
];

// Sample Due Diligence Status
export const dueDiligenceItems: DueDiligenceStatus[] = [
  {
    investmentId: "deal-001",
    investmentName: "CleanOcean Tech",
    checklist: {
      certificateOfIncorporation: true,
      bylawsOrOperatingAgreement: true,
      boardMinutes: true,
      shareholderAgreements: true,
      stockOptionPlans: true,
      capTable: true,
      auditedFinancials: false,
      taxReturns3Years: true,
      bankStatements: true,
      debtSchedule: true,
      revenueProjections: true,
      burnRateAnalysis: true,
      valuation409A: false,
      comparableAnalysis: true,
      dcfModel: true,
      customerContracts: true,
      vendorAgreements: true,
      employeeContracts: false,
      ipAssignments: true,
      patentsTrademarks: true,
      regulatoryFilings: true,
      litigationHistory: true,
      insurancePolicies: false,
      dataPrivacyCompliance: true,
      esgPolicy: true,
      carbonFootprintReport: true,
      diversityMetrics: true,
      governanceStructure: true,
      impactMeasurement: true
    },
    completionPercent: 85,
    status: "In Progress",
    assignedTo: "Legal Team",
    dueDate: "2025-02-15",
    notes: ["Awaiting audited financials from Q4", "409A in progress with third party"]
  }
];

// Sample Investment Applications
export const investmentApplications: InvestmentApplication[] = [
  {
    id: "app-001",
    companyName: "EcoPackage Solutions",
    foundersNames: "Lisa Chen, Tom Rivera",
    email: "founders@ecopackage.io",
    website: "https://ecopackage.io",
    sector: "Sustainable Packaging",
    stage: "Seed",
    askAmount: 1500000,
    useOfFunds: "Scale production and expand to 3 new markets",
    problemSolved: "Plastic packaging waste in e-commerce",
    solution: "Biodegradable packaging made from agricultural waste",
    traction: "$400K ARR, 50 enterprise customers",
    team: "Combined 25 years in packaging and sustainability",
    whyUs: "Aligned with SIE's environmental mission and Puerto Rico focus",
    esgAlignment: "Core environmental focus with strong governance",
    impactPotential: "Eliminate 500 tons of plastic annually by 2026",
    dateSubmitted: "2025-01-25",
    status: "Under Review",
    criteriaGrade: "B",
    criteriaScores: {
      teamQuality: 78,
      marketOpportunity: 82,
      productFit: 75,
      financialViability: 68,
      esgAlignment: 92,
      portfolioSynergy: 70
    },
    responseLetterSent: false
  },
  {
    id: "app-002",
    companyName: "HealthBridge AI",
    foundersNames: "Dr. James Park",
    email: "james@healthbridge.ai",
    website: "https://healthbridge.ai",
    sector: "Healthcare AI",
    stage: "Series A",
    askAmount: 5000000,
    useOfFunds: "FDA approval process and clinical trials",
    problemSolved: "Delayed diagnosis in rural healthcare",
    solution: "AI-powered diagnostic assistant for primary care",
    traction: "$1.2M ARR, 3 hospital partnerships",
    team: "Stanford MD, ex-Google Health engineers",
    whyUs: "Portfolio synergy with Hospital Humacao",
    esgAlignment: "Strong social impact, improving healthcare access",
    impactPotential: "Reduce diagnostic delays for 1M patients annually",
    dateSubmitted: "2025-01-20",
    status: "Interview Scheduled",
    criteriaGrade: "A",
    criteriaScores: {
      teamQuality: 92,
      marketOpportunity: 88,
      productFit: 85,
      financialViability: 78,
      esgAlignment: 90,
      portfolioSynergy: 95
    },
    responseLetterSent: false
  }
];

// Deal Flow Summary Stats
export const calculateDealFlowStats = () => {
  const total = dealFlow.length;
  const pipeline = dealFlow.filter(d => d.status === "Pipeline").length;
  const dueDiligence = dealFlow.filter(d => d.status === "Due Diligence").length;
  const negotiation = dealFlow.filter(d => d.status === "Negotiation").length;
  const closed = dealFlow.filter(d => d.status === "Closed").length;
  const declined = dealFlow.filter(d => d.status === "Declined").length;
  const kickedBack = dealFlow.filter(d => d.status === "Kicked Back").length;
  
  const declineReasons = dealFlow
    .filter(d => d.declineReason)
    .reduce((acc, d) => {
      acc[d.declineReason!] = (acc[d.declineReason!] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  
  return {
    total,
    pipeline,
    dueDiligence,
    negotiation,
    closed,
    declined,
    kickedBack,
    conversionRate: total > 0 ? (closed / total) * 100 : 0,
    declineReasons
  };
};

// PR Summary Stats
export const calculatePRStats = () => {
  const total = pressArticles.length;
  const positive = pressArticles.filter(a => a.sentiment === "Positive").length;
  const negative = pressArticles.filter(a => a.sentiment === "Negative").length;
  const neutral = pressArticles.filter(a => a.sentiment === "Neutral").length;
  const totalReach = pressArticles.reduce((sum, a) => sum + a.reach, 0);
  const curatedCount = pressArticles.filter(a => a.curated).length;
  
  return {
    total,
    positive,
    negative,
    neutral,
    totalReach,
    curatedCount,
    netSentiment: ((positive - negative) / total) * 100
  };
};
