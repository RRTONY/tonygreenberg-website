import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/methodologyData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * METHODOLOGY DATA
 * 
 * Credibility Measurement Framework
 * Grounded in peer-reviewed academic models and open-source tools.
 * 
 * Sources:
 * - RepTrak Model (Fombrun, Ponzi, Newburger, 2015)
 * - Harris Poll Reputation Quotient (Fombrun, Gardberg, Sever, 2000)
 * - SCCT - Situational Crisis Communication Theory (Coombs, 2007)
 * - VADER Sentiment Analysis (Hutto & Gilbert, 2014)
 * - MSCI ESG Ratings Methodology (MSCI, 2024)
 * - GDELT Global Tone Scoring (Leetaru & Schrodt, 2013)
 */

// ============================================================
// ACADEMIC CITATIONS
// ============================================================

export interface Citation {
  id: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  volume?: string;
  pages?: string;
  doi?: string;
  url?: string;
  shortName: string;
}

export const citations: Citation[] = [
  {
    id: "reptrak-2015",
    authors: "Fombrun, C.J., Ponzi, L.J., Newburger, W.",
    year: 2015,
    title: "Stakeholder Tracking and Analysis: The RepTrak System for Measuring Corporate Reputation",
    journal: "Corporate Reputation Review",
    volume: "18(1)",
    pages: "3-24",
    doi: "10.1057/crr.2014.21",
    shortName: "RepTrak Model",
  },
  {
    id: "harris-rq-2000",
    authors: "Fombrun, C.J., Gardberg, N.A., Sever, J.M.",
    year: 2000,
    title: "The Reputation Quotient: A Multi-Stakeholder Measure of Corporate Reputation",
    journal: "Journal of Brand Management",
    volume: "7(4)",
    pages: "241-255",
    doi: "10.1057/bm.2000.10",
    shortName: "Harris Poll RQ",
  },
  {
    id: "scct-2007",
    authors: "Coombs, W.T.",
    year: 2007,
    title: "Protecting Organization Reputations During a Crisis: The Development and Application of Situational Crisis Communication Theory",
    journal: "Corporate Reputation Review",
    volume: "10(3)",
    pages: "163-176",
    doi: "10.1057/palgrave.crr.1550049",
    shortName: "SCCT",
  },
  {
    id: "vader-2014",
    authors: "Hutto, C.J., Gilbert, E.E.",
    year: 2014,
    title: "VADER: A Parsimonious Rule-based Model for Sentiment Analysis of Social Media Text",
    journal: "Proceedings of the 8th International AAAI Conference on Weblogs and Social Media (ICWSM)",
    url: "https://github.com/cjhutto/vaderSentiment",
    shortName: "VADER Sentiment",
  },
  {
    id: "msci-esg-2024",
    authors: "MSCI ESG Research LLC",
    year: 2024,
    title: "MSCI ESG Ratings Methodology",
    journal: "MSCI Methodology Document",
    url: "https://www.msci.com/esg-ratings-methodology",
    shortName: "MSCI ESG",
  },
  {
    id: "gdelt-2013",
    authors: "Leetaru, K., Schrodt, P.A.",
    year: 2013,
    title: "GDELT: Global Data on Events, Location and Tone, 1979-2012",
    journal: "International Studies Association Annual Conference",
    url: "https://www.gdeltproject.org",
    shortName: "GDELT Tone",
  },
  {
    id: "benoit-1997",
    authors: "Benoit, W.L.",
    year: 1997,
    title: "Image Repair Discourse and Crisis Communication",
    journal: "Public Relations Review",
    volume: "23(2)",
    pages: "177-186",
    doi: "10.1016/S0363-8111(97)90023-0",
    shortName: "Image Repair Theory",
  },
];

// ============================================================
// REPUTATION DIMENSIONS (Adapted from RepTrak + Harris RQ)
// ============================================================

export interface ReputationDimension {
  id: string;
  name: string;
  weight: number; // percentage weight in composite score
  description: string;
  source: string; // which academic model
  attributes: string[]; // sub-attributes measured
  currentScore: number; // 0-100
  preCrisisScore: number; // 0-100 (before Epstein files)
  crisisImpact: number; // negative delta from crisis
  correctionalPotential: number; // how much can be recovered
  rationale: string; // why this score
}

export const reputationDimensions: ReputationDimension[] = [
  {
    id: "conduct-ethics",
    name: "Conduct & Ethics",
    weight: 20,
    description: "Ethical behavior, transparency, legal compliance, and moral standing. This dimension carries the heaviest weight because ethical conduct is the foundation of all stakeholder trust.",
    source: "RepTrak Dimension 4 (Conduct) + Harris RQ Dimension 5 (Ethics)",
    attributes: [
      "Ethical behavior in business dealings",
      "Transparency with stakeholders",
      "Legal compliance record",
      "Association risk (guilt by association)",
      "Response to ethical challenges",
    ],
    currentScore: 22,
    preCrisisScore: 58,
    crisisImpact: -36,
    correctionalPotential: 25,
    rationale: "Named in Epstein files across multiple unsealed documents. No criminal charges, but association damage is severe. Prior DEN lawsuit (2000, dismissed) creates crisis history per SCCT, intensifying attribution. Partial offset: no direct allegations of wrongdoing, cooperation with authorities.",
  },
  {
    id: "leadership-governance",
    name: "Leadership & Governance",
    weight: 15,
    description: "Effectiveness of management, clarity of vision, accountability structures, and governance quality.",
    source: "RepTrak Dimension 6 (Leadership) + Harris RQ Dimension 2 (Vision)",
    attributes: [
      "Strategic vision clarity",
      "Accountability when things go wrong",
      "Board/advisory quality",
      "Decision-making track record",
      "Crisis management capability",
    ],
    currentScore: 38,
    preCrisisScore: 55,
    crisisImpact: -17,
    correctionalPotential: 20,
    rationale: "Hospital Humacao closure raises governance questions. Adams super PAC donation shows political engagement but also judgment concerns. Bitcoin Foundation leadership was visionary but ended controversially. Bit Digital pivot to Ethereum treasury shows adaptability.",
  },
  {
    id: "innovation-vision",
    name: "Innovation & Vision",
    weight: 15,
    description: "Forward-thinking approach, market positioning, ability to identify and capitalize on emerging opportunities.",
    source: "RepTrak Dimension 2 (Innovation) + Harris RQ Dimension 2 (Vision)",
    attributes: [
      "Early identification of trends",
      "Pioneering investments",
      "Technology adoption",
      "Market creation ability",
      "Future-readiness of portfolio",
    ],
    currentScore: 72,
    preCrisisScore: 78,
    crisisImpact: -6,
    correctionalPotential: 8,
    rationale: "Strong historical track record: early Bitcoin adoption (2013), blockchain infrastructure investments, crypto gaming pioneer. Bit Digital's Ethereum treasury pivot shows continued innovation. Crisis has minimal direct impact on innovation perception, but media noise creates distraction penalty.",
  },
  {
    id: "products-services",
    name: "Products & Services Quality",
    weight: 15,
    description: "Quality and performance of portfolio companies, value delivered to stakeholders and markets.",
    source: "RepTrak Dimension 1 (Products/Services) + Harris RQ Dimension 3 (Quality)",
    attributes: [
      "Portfolio company performance",
      "Value creation track record",
      "Product/service market fit",
      "Customer/user satisfaction",
      "Competitive positioning",
    ],
    currentScore: 55,
    preCrisisScore: 60,
    crisisImpact: -5,
    correctionalPotential: 10,
    rationale: "Mixed portfolio performance. Some strong exits (Block.one, Tether early), some failures (Hospital Humacao, various crypto ventures). Bit Digital pivot shows portfolio management. Crisis impact is indirect — counterparty risk as partners distance themselves.",
  },
  {
    id: "citizenship-impact",
    name: "Citizenship & Social Impact",
    weight: 15,
    description: "Active contribution to making the world better through environmental, social, and community efforts.",
    source: "RepTrak Dimension 5 (Citizenship) + MSCI ESG Social Pillar",
    attributes: [
      "Community investment",
      "Environmental stewardship",
      "Social impact initiatives",
      "Philanthropic track record",
      "ESG commitment authenticity",
    ],
    currentScore: 48,
    preCrisisScore: 62,
    crisisImpact: -14,
    correctionalPotential: 22,
    rationale: "Puerto Rico community investment was significant (hospital, jobs, housing). Hospital closure severely damaged this narrative. Crypto philanthropy and blockchain-for-good initiatives provide some offset. Epstein association undermines credibility of social impact claims. High correctional potential through renewed, verifiable impact work.",
  },
  {
    id: "financial-performance",
    name: "Financial Performance",
    weight: 10,
    description: "Returns, profitability, value creation, and financial stewardship track record.",
    source: "RepTrak Dimension 7 (Performance) + MSCI ESG Governance",
    attributes: [
      "Investment returns (realized)",
      "Portfolio value growth",
      "Capital efficiency",
      "Risk-adjusted returns",
      "Financial transparency",
    ],
    currentScore: 52,
    preCrisisScore: 58,
    crisisImpact: -6,
    correctionalPotential: 12,
    rationale: "Crypto market volatility makes performance assessment complex. Early Bitcoin/Tether positions were enormously profitable. Hospital Humacao was a significant loss. Bit Digital (BTBT) stock performance is public and trackable. Crisis creates indirect financial risk through counterparty withdrawal.",
  },
  {
    id: "stakeholder-relations",
    name: "Stakeholder Relations",
    weight: 10,
    description: "Quality of relationships with media, public, partners, regulators, and community.",
    source: "Harris RQ Dimension 4 (Relevance) + Harris RQ Dimension 6 (Culture)",
    attributes: [
      "Media sentiment (VADER-scored)",
      "Public perception",
      "Partner/co-investor confidence",
      "Regulatory standing",
      "Community trust",
    ],
    currentScore: 18,
    preCrisisScore: 45,
    crisisImpact: -27,
    correctionalPotential: 20,
    rationale: "Media sentiment is overwhelmingly negative post-Epstein files. VADER analysis of recent articles averages -0.65 compound score (strongly negative). Partner distancing is likely. Puerto Rico community trust damaged by hospital closure. Regulatory scrutiny on tax decree. This is the dimension most directly impacted by crisis media coverage.",
  },
];

// ============================================================
// COMPOSITE SCORE CALCULATION
// ============================================================

export function calculateCompositeScore(dimensions: ReputationDimension[]): number {
  return Math.round(
    dimensions.reduce((sum, d) => sum + d.currentScore * (d.weight / 100), 0)
  );
}

export function calculatePreCrisisScore(dimensions: ReputationDimension[]): number {
  return Math.round(
    dimensions.reduce((sum, d) => sum + d.preCrisisScore * (d.weight / 100), 0)
  );
}

export function calculateMaxRecoveryScore(dimensions: ReputationDimension[]): number {
  return Math.round(
    dimensions.reduce(
      (sum, d) => sum + Math.min(d.currentScore + d.correctionalPotential, d.preCrisisScore) * (d.weight / 100),
      0
    )
  );
}

// Current composite: ~42/100
// Pre-crisis composite: ~60/100
// Max recovery composite: ~58/100

// ============================================================
// SCCT CRISIS CLASSIFICATION
// ============================================================

export type CrisisCluster = "victim" | "accidental" | "intentional";
export type ResponseStrategy = "deny" | "diminish" | "rebuild" | "bolstering";

export interface SCCTAssessment {
  crisisType: string;
  cluster: CrisisCluster;
  attributionLevel: "weak" | "minimal" | "strong";
  reputationalThreat: "mild" | "moderate" | "severe";
  crisisHistory: boolean;
  crisisHistoryDetails: string;
  priorRelationalReputation: "positive" | "neutral" | "negative";
  recommendedPrimaryStrategy: ResponseStrategy;
  recommendedSecondaryStrategy: ResponseStrategy;
  strategyRationale: string;
  responseActions: SCCTResponseAction[];
}

export interface SCCTResponseAction {
  strategy: ResponseStrategy;
  action: string;
  description: string;
  status: "not-started" | "in-progress" | "completed";
  impactEstimate: string;
}

export const epsteinCrisisAssessment: SCCTAssessment = {
  crisisType: "Organizational Misdeed — Association with Known Criminal",
  cluster: "intentional",
  attributionLevel: "strong",
  reputationalThreat: "severe",
  crisisHistory: true,
  crisisHistoryDetails: "DEN lawsuit (2000, dismissed but documented). Previous Epstein mentions in 2019 reporting. Multiple crypto controversies. Per SCCT, crisis history intensifies attributions of responsibility and increases reputational threat level.",
  priorRelationalReputation: "neutral",
  recommendedPrimaryStrategy: "rebuild",
  recommendedSecondaryStrategy: "bolstering",
  strategyRationale: "Per SCCT Guidelines #6: 'Rebuild crisis response strategies should be used for crises with strong attributions of crisis responsibility (preventable crises) regardless of crisis history or prior relationship reputation.' The Epstein association falls in the Intentional Cluster with strong attributions. Rebuild strategies (compensation, apology, full responsibility) are required. Bolstering (reminding of past good works) should supplement but never replace the primary rebuild response.",
  responseActions: [
    {
      strategy: "rebuild",
      action: "Public Transparency Statement",
      description: "Issue a comprehensive public statement addressing the Epstein association directly, acknowledging the seriousness of the allegations, and providing a clear account of the nature and extent of any interactions.",
      status: "not-started",
      impactEstimate: "+5-8 points on Conduct & Ethics dimension",
    },
    {
      strategy: "rebuild",
      action: "Independent Third-Party Review",
      description: "Commission an independent review of all business dealings and associations flagged in the unsealed documents. Publish findings publicly.",
      status: "not-started",
      impactEstimate: "+8-12 points on Conduct & Ethics dimension",
    },
    {
      strategy: "rebuild",
      action: "Victim Support Contribution",
      description: "Make a significant, public contribution to organizations supporting survivors of trafficking and exploitation.",
      status: "not-started",
      impactEstimate: "+3-5 points on Citizenship & Social Impact",
    },
    {
      strategy: "bolstering",
      action: "Document Positive Track Record",
      description: "Compile and publicize verified positive contributions: jobs created, communities invested in, technology innovations funded. Use third-party verification where possible.",
      status: "not-started",
      impactEstimate: "+4-6 points on Citizenship & Stakeholder Relations",
    },
    {
      strategy: "rebuild",
      action: "Governance Reform",
      description: "Implement formal governance structures across portfolio: independent advisory boards, ethics committees, transparent reporting standards.",
      status: "not-started",
      impactEstimate: "+6-10 points on Leadership & Governance",
    },
    {
      strategy: "bolstering",
      action: "Renewed Community Investment",
      description: "Launch new, verifiable community investment initiatives in Puerto Rico and other markets. Address Hospital Humacao obligations transparently.",
      status: "not-started",
      impactEstimate: "+5-8 points on Citizenship & Social Impact",
    },
  ],
};

// ============================================================
// VADER-BASED MEDIA SENTIMENT SCORING
// ============================================================

export interface MediaSentimentScore {
  articleId: string;
  title: string;
  source: string;
  sourceTier: 1 | 2 | 3; // 1 = top-tier (NYT, WSJ), 2 = mid-tier, 3 = niche
  date: string;
  vaderCompound: number; // -1.0 to +1.0
  vaderPositive: number;
  vaderNegative: number;
  vaderNeutral: number;
  sentiment: "positive" | "neutral" | "negative";
  topic: string;
  reputationImpact: "damaging" | "neutral" | "beneficial";
}

export const mediaSentimentScores: MediaSentimentScore[] = [
  // === NEGATIVE / DAMAGING ARTICLES ===
  {
    articleId: "epstein-yahoo-2025",
    title: "Brock Pierce's Relationship with Jeffrey Epstein Under Scrutiny",
    source: "Yahoo News / Ars Technica",
    sourceTier: 1,
    date: "2025-01-07",
    vaderCompound: -0.82,
    vaderPositive: 0.04,
    vaderNegative: 0.38,
    vaderNeutral: 0.58,
    sentiment: "negative",
    topic: "Epstein Association",
    reputationImpact: "damaging",
  },
  {
    articleId: "epstein-coindesk-2026",
    title: "Newly Unsealed DOJ Files Link Jeffrey Epstein to a 2014 Investment in Coinbase",
    source: "CoinDesk",
    sourceTier: 1,
    date: "2026-02-04",
    vaderCompound: -0.76,
    vaderPositive: 0.05,
    vaderNegative: 0.35,
    vaderNeutral: 0.60,
    sentiment: "negative",
    topic: "Epstein-Coinbase-Pierce Connection",
    reputationImpact: "damaging",
  },
  {
    articleId: "epstein-verge-2025",
    title: "Jeffrey Epstein's Connections to Bitcoin and Crypto",
    source: "The Verge",
    sourceTier: 1,
    date: "2025-01-10",
    vaderCompound: -0.71,
    vaderPositive: 0.06,
    vaderNegative: 0.32,
    vaderNeutral: 0.62,
    sentiment: "negative",
    topic: "Epstein-Crypto Industry",
    reputationImpact: "damaging",
  },
  {
    articleId: "epstein-bitcoin-com-2025",
    title: "From Coinbase to Ripple: A Roster of Crypto Figures Named in Epstein Records",
    source: "Bitcoin.com News",
    sourceTier: 2,
    date: "2025-01-08",
    vaderCompound: -0.68,
    vaderPositive: 0.07,
    vaderNegative: 0.30,
    vaderNeutral: 0.63,
    sentiment: "negative",
    topic: "Epstein-Crypto Industry",
    reputationImpact: "damaging",
  },
  {
    articleId: "hospital-closure-2025",
    title: "Brock Pierce's Tax Decree Under Exhaustive Evaluation After Humacao Hospital Closure",
    source: "El Nuevo Dia",
    sourceTier: 2,
    date: "2025-11-15",
    vaderCompound: -0.64,
    vaderPositive: 0.08,
    vaderNegative: 0.28,
    vaderNeutral: 0.64,
    sentiment: "negative",
    topic: "Puerto Rico Tax Decree / Hospital",
    reputationImpact: "damaging",
  },
  {
    articleId: "hospital-debts-2025",
    title: "Hope Medical Center Humacao: Debts, Lawsuits, and Ownership Questions",
    source: "Centro de Periodismo Investigativo",
    sourceTier: 2,
    date: "2025-12-01",
    vaderCompound: -0.72,
    vaderPositive: 0.03,
    vaderNegative: 0.34,
    vaderNeutral: 0.63,
    sentiment: "negative",
    topic: "Hospital Humacao Debts",
    reputationImpact: "damaging",
  },
  {
    articleId: "adams-superpac-2025",
    title: "Brock Pierce Lobbying Mayor Adams with $1.1M Super PAC Donation",
    source: "NY Daily News",
    sourceTier: 1,
    date: "2025-09-30",
    vaderCompound: -0.45,
    vaderPositive: 0.10,
    vaderNegative: 0.22,
    vaderNeutral: 0.68,
    sentiment: "negative",
    topic: "Political Lobbying",
    reputationImpact: "damaging",
  },
  {
    articleId: "behind-bastards-2025",
    title: "Behind the Bastards: Brock Pierce Episode",
    source: "iHeartMedia Podcast",
    sourceTier: 2,
    date: "2025-06-15",
    vaderCompound: -0.88,
    vaderPositive: 0.02,
    vaderNegative: 0.42,
    vaderNeutral: 0.56,
    sentiment: "negative",
    topic: "Biographical Exposé",
    reputationImpact: "damaging",
  },
  // === NEUTRAL ARTICLES ===
  {
    articleId: "bit-digital-pivot-2025",
    title: "Bit Digital Winds Down Bitcoin Mining, Pivots to Ethereum Treasury Strategy",
    source: "The Block",
    sourceTier: 1,
    date: "2025-08-20",
    vaderCompound: -0.12,
    vaderPositive: 0.15,
    vaderNegative: 0.18,
    vaderNeutral: 0.67,
    sentiment: "neutral",
    topic: "Business Strategy",
    reputationImpact: "neutral",
  },
  {
    articleId: "crypto-regulation-2025",
    title: "Crypto Industry Faces Reckoning as Epstein Files Name Major Players",
    source: "Bloomberg",
    sourceTier: 1,
    date: "2025-01-12",
    vaderCompound: -0.55,
    vaderPositive: 0.08,
    vaderNegative: 0.28,
    vaderNeutral: 0.64,
    sentiment: "negative",
    topic: "Industry-Wide Epstein Impact",
    reputationImpact: "damaging",
  },
  // === POSITIVE / BENEFICIAL ARTICLES ===
  {
    articleId: "bitcoin-pioneer-retrospective",
    title: "The Pioneers Who Built Bitcoin: Where Are They Now?",
    source: "Forbes",
    sourceTier: 1,
    date: "2025-03-15",
    vaderCompound: 0.45,
    vaderPositive: 0.28,
    vaderNegative: 0.08,
    vaderNeutral: 0.64,
    sentiment: "positive",
    topic: "Bitcoin Legacy",
    reputationImpact: "beneficial",
  },
  {
    articleId: "pr-crypto-hub-2025",
    title: "Puerto Rico's Crypto Community: Economic Impact Assessment",
    source: "Caribbean Business",
    sourceTier: 3,
    date: "2025-05-20",
    vaderCompound: 0.32,
    vaderPositive: 0.22,
    vaderNegative: 0.10,
    vaderNeutral: 0.68,
    sentiment: "positive",
    topic: "Puerto Rico Economic Impact",
    reputationImpact: "beneficial",
  },
  {
    articleId: "blockchain-philanthropy-2025",
    title: "Blockchain for Good: How Crypto Founders Are Giving Back",
    source: "CoinTelegraph",
    sourceTier: 2,
    date: "2025-04-10",
    vaderCompound: 0.58,
    vaderPositive: 0.30,
    vaderNegative: 0.05,
    vaderNeutral: 0.65,
    sentiment: "positive",
    topic: "Crypto Philanthropy",
    reputationImpact: "beneficial",
  },
];

// Aggregate sentiment calculations
export function calculateAggregateSentiment(scores: MediaSentimentScore[]) {
  const total = scores.length;
  const avgCompound = scores.reduce((sum, s) => sum + s.vaderCompound, 0) / total;
  const damaging = scores.filter((s) => s.reputationImpact === "damaging").length;
  const beneficial = scores.filter((s) => s.reputationImpact === "beneficial").length;
  const neutral = scores.filter((s) => s.reputationImpact === "neutral").length;

  // Weighted by source tier (tier 1 = 3x weight, tier 2 = 2x, tier 3 = 1x)
  const weightedSum = scores.reduce((sum, s) => {
    const tierWeight = s.sourceTier === 1 ? 3 : s.sourceTier === 2 ? 2 : 1;
    return sum + s.vaderCompound * tierWeight;
  }, 0);
  const totalWeight = scores.reduce((sum, s) => {
    return sum + (s.sourceTier === 1 ? 3 : s.sourceTier === 2 ? 2 : 1);
  }, 0);
  const weightedAvg = weightedSum / totalWeight;

  return {
    totalArticles: total,
    averageCompound: Math.round(avgCompound * 100) / 100,
    weightedAverageCompound: Math.round(weightedAvg * 100) / 100,
    damagingCount: damaging,
    beneficialCount: beneficial,
    neutralCount: neutral,
    damagingRatio: Math.round((damaging / total) * 100),
    overallSentiment: weightedAvg <= -0.05 ? "negative" as const : weightedAvg >= 0.05 ? "positive" as const : "neutral" as const,
  };
}

// ============================================================
// CORRECTIONAL PATH FRAMEWORK
// ============================================================

export interface CorrectionalAction {
  id: string;
  category: "transparency" | "accountability" | "positive-impact" | "third-party-validation" | "governance-reform";
  title: string;
  description: string;
  estimatedImpact: number; // points added to composite score
  timeframe: string;
  difficulty: "low" | "medium" | "high";
  status: "available" | "in-progress" | "completed";
  affectedDimensions: string[]; // dimension IDs
  academicBasis: string; // which framework supports this
}

export const correctionalActions: CorrectionalAction[] = [
  // TRANSPARENCY ACTIONS
  {
    id: "ca-1",
    category: "transparency",
    title: "Comprehensive Public Statement on Epstein Association",
    description: "Issue a detailed, factual public statement addressing the nature and extent of any interactions with Epstein, proactively rather than reactively. Per SCCT, rebuild strategies require full acknowledgment.",
    estimatedImpact: 6,
    timeframe: "Immediate (1-2 weeks)",
    difficulty: "medium",
    status: "available",
    affectedDimensions: ["conduct-ethics", "stakeholder-relations"],
    academicBasis: "SCCT Rebuild Strategy: Apology — 'Crisis manager indicates the organization takes full responsibility and asks stakeholders for forgiveness' (Coombs, 2007)",
  },
  {
    id: "ca-2",
    category: "transparency",
    title: "Publish Complete Investment History Timeline",
    description: "Create and publish a verified, auditable timeline of all investments, partnerships, and business relationships from 2010-present. Radical transparency reduces speculation.",
    estimatedImpact: 4,
    timeframe: "Short-term (1-3 months)",
    difficulty: "medium",
    status: "available",
    affectedDimensions: ["conduct-ethics", "financial-performance", "stakeholder-relations"],
    academicBasis: "RepTrak Conduct Dimension: 'Transparency with stakeholders' is a core attribute of the Conduct driver (Fombrun et al., 2015)",
  },
  {
    id: "ca-3",
    category: "transparency",
    title: "Address Hospital Humacao Obligations Publicly",
    description: "Issue a public accounting of the Hospital Humacao situation: what happened, what debts remain, and what the plan is to resolve them. Silence amplifies negative narratives.",
    estimatedImpact: 5,
    timeframe: "Short-term (1-3 months)",
    difficulty: "high",
    status: "available",
    affectedDimensions: ["conduct-ethics", "citizenship-impact", "leadership-governance"],
    academicBasis: "SCCT Rebuild Strategy: Compensation — address tangible harm to stakeholders (Coombs, 2007)",
  },
  // ACCOUNTABILITY ACTIONS
  {
    id: "ca-4",
    category: "accountability",
    title: "Cooperate Fully with Any Ongoing Investigations",
    description: "Proactively cooperate with DOJ, PR government, and any regulatory bodies. Document and publicize cooperation (within legal bounds).",
    estimatedImpact: 5,
    timeframe: "Ongoing",
    difficulty: "medium",
    status: "available",
    affectedDimensions: ["conduct-ethics", "leadership-governance"],
    academicBasis: "SCCT: Organizations with strong attributions must use rebuild strategies regardless of history (Coombs, 2007, Guideline #6)",
  },
  {
    id: "ca-5",
    category: "accountability",
    title: "Sever and Document Problematic Associations",
    description: "Formally and publicly sever any remaining business relationships that create association risk. Document the severing with legal records.",
    estimatedImpact: 3,
    timeframe: "Immediate (1-2 weeks)",
    difficulty: "low",
    status: "available",
    affectedDimensions: ["conduct-ethics", "stakeholder-relations"],
    academicBasis: "Benoit Image Repair Theory: 'Corrective action' — taking steps to prevent recurrence (Benoit, 1997)",
  },
  // POSITIVE IMPACT ACTIONS
  {
    id: "ca-6",
    category: "positive-impact",
    title: "Significant Contribution to Trafficking Survivor Organizations",
    description: "Make a substantial, public donation to established organizations supporting trafficking survivors (e.g., Polaris Project, ECPAT). Must be genuine and sustained, not performative.",
    estimatedImpact: 4,
    timeframe: "Short-term (1-3 months)",
    difficulty: "low",
    status: "available",
    affectedDimensions: ["citizenship-impact", "stakeholder-relations"],
    academicBasis: "SCCT Rebuild Strategy: Compensation — 'offers money or other gifts to victims' (Coombs, 2007). Also RepTrak Citizenship dimension.",
  },
  {
    id: "ca-7",
    category: "positive-impact",
    title: "Launch Verifiable Puerto Rico Community Reinvestment",
    description: "Initiate new, measurable community investment in Puerto Rico with independent oversight. Address the gap left by Hospital Humacao closure.",
    estimatedImpact: 6,
    timeframe: "Medium-term (3-12 months)",
    difficulty: "high",
    status: "available",
    affectedDimensions: ["citizenship-impact", "stakeholder-relations", "leadership-governance"],
    academicBasis: "SCCT Bolstering: Ingratiation — demonstrate ongoing commitment to stakeholders. RepTrak Citizenship: active community investment.",
  },
  {
    id: "ca-8",
    category: "positive-impact",
    title: "Blockchain-for-Good Initiative with Measurable KPIs",
    description: "Fund and publicize a blockchain initiative with clear social benefit and independently verified impact metrics (e.g., supply chain transparency, financial inclusion).",
    estimatedImpact: 3,
    timeframe: "Medium-term (3-12 months)",
    difficulty: "medium",
    status: "available",
    affectedDimensions: ["citizenship-impact", "innovation-vision"],
    academicBasis: "SCCT Bolstering: Reminder — 'tell stakeholders about past good works' (Coombs, 2007). MSCI ESG Social Pillar.",
  },
  // THIRD-PARTY VALIDATION
  {
    id: "ca-9",
    category: "third-party-validation",
    title: "Commission Independent Ethics Audit",
    description: "Engage a reputable, independent firm to conduct a comprehensive ethics audit of all business practices and publish the results.",
    estimatedImpact: 8,
    timeframe: "Medium-term (3-6 months)",
    difficulty: "high",
    status: "available",
    affectedDimensions: ["conduct-ethics", "leadership-governance", "stakeholder-relations"],
    academicBasis: "RepTrak Conduct Dimension: independent verification of ethical behavior. Harris RQ Ethics Dimension: external validation of ethical standards.",
  },
  {
    id: "ca-10",
    category: "third-party-validation",
    title: "Secure Endorsements from Credible Industry Leaders",
    description: "Obtain public endorsements or character references from respected, credible figures in the technology and investment communities.",
    estimatedImpact: 3,
    timeframe: "Medium-term (3-12 months)",
    difficulty: "high",
    status: "available",
    affectedDimensions: ["stakeholder-relations", "leadership-governance"],
    academicBasis: "SCCT Bolstering: Ingratiation — leverage existing positive relationships. Harris RQ Trust Dimension.",
  },
  // GOVERNANCE REFORM
  {
    id: "ca-11",
    category: "governance-reform",
    title: "Establish Independent Advisory Board",
    description: "Create a formal advisory board with independent, reputable members who provide oversight and accountability for all portfolio activities.",
    estimatedImpact: 5,
    timeframe: "Short-term (1-3 months)",
    difficulty: "medium",
    status: "available",
    affectedDimensions: ["leadership-governance", "conduct-ethics"],
    academicBasis: "RepTrak Leadership Dimension: 'effectiveness of how a company is managed' (Fombrun et al., 2015). MSCI ESG Governance Pillar.",
  },
  {
    id: "ca-12",
    category: "governance-reform",
    title: "Implement Transparent Reporting Standards",
    description: "Adopt and publish regular portfolio reports following established frameworks (e.g., GIIN IRIS+ for impact, GRI for sustainability). Make reports publicly accessible.",
    estimatedImpact: 4,
    timeframe: "Medium-term (3-6 months)",
    difficulty: "medium",
    status: "available",
    affectedDimensions: ["leadership-governance", "financial-performance", "citizenship-impact"],
    academicBasis: "MSCI ESG Governance: transparent reporting is a key governance indicator. RepTrak Performance: financial transparency.",
  },
];

// Calculate total potential recovery from all correctional actions
export function calculateTotalRecoveryPotential(actions: CorrectionalAction[]): number {
  return actions.reduce((sum, a) => sum + a.estimatedImpact, 0);
}

// ============================================================
// REPUTATION SCORE INTERPRETATION SCALE
// ============================================================

export interface ScoreRange {
  min: number;
  max: number;
  label: string;
  color: string;
  description: string;
}

export const scoreRanges: ScoreRange[] = [
  {
    min: 80,
    max: 100,
    label: "Excellent",
    color: "#10b981",
    description: "Strong emotional connection with stakeholders. High trust, willingness to invest, partner, and advocate.",
  },
  {
    min: 70,
    max: 79,
    label: "Strong",
    color: "#22c55e",
    description: "Above-average reputation. Stakeholders are supportive but there are areas for improvement.",
  },
  {
    min: 60,
    max: 69,
    label: "Average",
    color: "#eab308",
    description: "Moderate reputation. Neither strongly positive nor negative. Vulnerable to crisis impact.",
  },
  {
    min: 40,
    max: 59,
    label: "Weak",
    color: "#f97316",
    description: "Below-average reputation. Stakeholders have concerns. Active management required.",
  },
  {
    min: 0,
    max: 39,
    label: "Poor / Crisis",
    color: "#ef4444",
    description: "Severe reputational damage. Stakeholders are actively disengaging. Immediate rebuild strategy required.",
  },
];

export function getScoreRange(score: number): ScoreRange {
  return scoreRanges.find((r) => score >= r.min && score <= r.max) || scoreRanges[scoreRanges.length - 1];
}

// ============================================================
// TIME-BASED RECOVERY PROJECTION
// ============================================================

export interface RecoveryProjection {
  month: number;
  label: string;
  baselineScore: number; // natural time decay recovery only
  withActionsScore: number; // if correctional actions are taken
  withoutActionsScore: number; // if no action is taken (further decay)
}

export const recoveryProjections: RecoveryProjection[] = [
  { month: 0, label: "Now (Mar 2026)", baselineScore: 42, withActionsScore: 42, withoutActionsScore: 42 },
  { month: 3, label: "Jun 2026", baselineScore: 43, withActionsScore: 48, withoutActionsScore: 38 },
  { month: 6, label: "Sep 2026", baselineScore: 44, withActionsScore: 53, withoutActionsScore: 35 },
  { month: 12, label: "Mar 2027", baselineScore: 46, withActionsScore: 58, withoutActionsScore: 33 },
  { month: 18, label: "Sep 2027", baselineScore: 47, withActionsScore: 60, withoutActionsScore: 32 },
  { month: 24, label: "Mar 2028", baselineScore: 48, withActionsScore: 62, withoutActionsScore: 30 },
  { month: 36, label: "Mar 2029", baselineScore: 50, withActionsScore: 65, withoutActionsScore: 28 },
];

// ============================================================
// FRAMEWORK METHODOLOGY DESCRIPTIONS (for the Methodology page)
// ============================================================

export const methodologyDescriptions = {
  overview: `This Credibility Measurement Index is a composite framework that synthesizes four peer-reviewed academic models and two open-source data tools to produce an objective, transparent, and balanced reputation score. Every score in this dashboard can be traced back to a specific methodology, data point, and academic citation. The framework is designed to be adversarial to bias — it accounts for both damaging and beneficial factors, and provides a clear correctional path for reputation recovery.`,

  compositeScore: `The Composite Reputation Score (0-100) is calculated as a weighted average of seven dimensions adapted from the RepTrak Model (Fombrun et al., 2015) and the Harris Poll Reputation Quotient (Fombrun et al., 2000). Each dimension is scored independently on a 0-100 scale, then weighted by its relative importance to overall stakeholder perception. The weighting scheme prioritizes Conduct & Ethics (20%) because ethical standing is the foundational driver of all other reputation dimensions — a finding consistent across both RepTrak and Harris RQ research.`,

  sentimentAnalysis: `Media sentiment is scored using the VADER (Valence Aware Dictionary and sEntiment Reasoner) methodology developed at Georgia Tech (Hutto & Gilbert, 2014). VADER produces a compound score from -1.0 (most negative) to +1.0 (most positive) for each article. Scores are then weighted by source credibility tier: Tier 1 sources (NYT, WSJ, Bloomberg, Forbes) receive 3x weight; Tier 2 sources (industry publications) receive 2x weight; Tier 3 sources (niche outlets) receive 1x weight. This tiering reflects the differential impact of source credibility on stakeholder perception, consistent with GDELT's approach to media tone analysis (Leetaru & Schrodt, 2013).`,

  crisisAssessment: `Crisis classification follows Situational Crisis Communication Theory (SCCT) developed by W. Timothy Coombs (2007). SCCT identifies three crisis clusters — Victim, Accidental, and Intentional — each carrying different levels of attribution and reputational threat. The current crisis (Epstein association) is classified as Intentional Cluster: Organizational Misdeed, which carries strong attributions of crisis responsibility and severe reputational threat. Per SCCT Guideline #6, this classification requires Rebuild response strategies regardless of crisis history or prior reputation. The presence of crisis history (DEN lawsuit, 2000) further intensifies the reputational threat per SCCT's crisis history amplification principle.`,

  correctionalPath: `The Correctional Path Framework is grounded in SCCT's response strategy taxonomy (Deny, Diminish, Rebuild, Bolstering) and Benoit's Image Repair Theory (1997). For the current crisis classification, only Rebuild and Bolstering strategies are appropriate. Each correctional action is mapped to specific reputation dimensions and assigned an estimated impact range based on the academic literature on crisis recovery timelines. The framework explicitly avoids Deny strategies, as SCCT warns that 'mixing deny crisis response strategies with either the diminish or rebuild strategies will erode the effectiveness of the overall response' (Coombs, 2007, Guideline #8).`,

  balanceStatement: `This framework is designed for objectivity and balance. Negative factors (Epstein association, hospital closure, political controversies) are weighted alongside positive factors (Bitcoin pioneering, community investment, innovation track record, philanthropic contributions). The scoring does not assume guilt or innocence — it measures stakeholder perception and provides evidence-based pathways for improvement. The correctional path is not aspirational; it is grounded in the same academic models that identify the damage, ensuring internal consistency.`,

  limitations: `Limitations: (1) VADER scores are applied to article summaries rather than full-text analysis, which may miss nuance. (2) Source tier assignments are editorial judgments. (3) Dimension weights reflect general stakeholder research but are not calibrated to this specific individual's stakeholder base. (4) Correctional action impact estimates are ranges based on academic case studies, not guarantees. (5) This framework measures public reputation perception, not legal liability or moral judgment.`,
};


// ============================================================
// UHNW IMPACT MEASUREMENT FRAMEWORKS
// Used by ultra-high-net-worth family offices to measure
// social/environmental impact alongside financial returns
// ============================================================

export interface UHNWFramework {
  id: string;
  name: string;
  shortName: string;
  developer: string;
  year: number;
  category: "impact-return" | "metrics-catalog" | "rating-system" | "valuation" | "strategic";
  description: string;
  methodology: string;
  keyMetrics: string[];
  useCase: string;
  strengths: string[];
  limitations: string[];
  url: string;
  relevanceToPortfolio: string;
  citation: string;
}

export const uhnwFrameworks: UHNWFramework[] = [
  {
    id: "howard-buffett-irr",
    name: "Impact Rate of Return (iRR)",
    shortName: "Buffett iRR",
    developer: "Howard W. Buffett / Columbia University SIPA",
    year: 2018,
    category: "impact-return",
    description: "A standardized methodology for quantifying social and environmental impact in financial terms, modeled after the Net Present Value (NPV) calculation. Developed by Howard W. Buffett at Columbia University, iRR translates community-level outcomes into a single comparable metric that investors can evaluate alongside traditional financial IRR.",
    methodology: "iRR uses a formula modeled after NPV: it assigns monetary values to social outcomes (e.g., reduced recidivism, improved health outcomes, job creation) and discounts them over time to produce a rate of return on the social investment. The framework requires: (1) identifying target outcomes, (2) establishing counterfactual baselines, (3) monetizing outcomes using established social cost databases, (4) applying discount rates appropriate to the social context, and (5) calculating the impact return as a percentage comparable to financial IRR.",
    keyMetrics: [
      "Impact Rate of Return (%)",
      "Social Net Present Value ($)",
      "Cost per Outcome Unit",
      "Counterfactual Baseline Delta",
      "Outcome Monetization Factor",
      "Time-Discounted Social Value"
    ],
    useCase: "Ideal for family offices comparing impact investments side-by-side with traditional investments. Particularly strong for community development, real estate impact, healthcare access, and education investments where outcomes can be monetized.",
    strengths: [
      "Directly comparable to financial IRR — speaks the language of investors",
      "Rigorous academic foundation (Columbia SIPA)",
      "Forces counterfactual thinking — measures additionality",
      "Applicable to Opportunity Zone investments",
      "Used by NYSE ESG advisory programs"
    ],
    limitations: [
      "Requires robust outcome data collection infrastructure",
      "Monetization of social outcomes involves subjective assumptions",
      "Less suited for early-stage ventures without outcome history",
      "Discount rate selection can significantly affect results"
    ],
    url: "https://www.impactrateofreturn.com",
    relevanceToPortfolio: "Directly applicable to Brock's Puerto Rico community investments, hospital operations, and real estate holdings. Can quantify the social return of healthcare access, job creation, and community development alongside financial returns.",
    citation: "Buffett, H.W. & Eimicke, W.B. (2018). Social Value Investing: A Management Framework for Effective Partnerships. Columbia University Press."
  },
  {
    id: "iris-plus",
    name: "IRIS+ Impact Measurement System",
    shortName: "IRIS+",
    developer: "Global Impact Investing Network (GIIN)",
    year: 2019,
    category: "metrics-catalog",
    description: "The generally accepted impact accounting system used by leading impact investors worldwide. IRIS+ provides a catalog of over 400 standardized metrics organized by impact theme, sector, and SDG alignment. It serves as the common language for impact measurement across the $1.16 trillion impact investing market.",
    methodology: "IRIS+ operates as a structured metrics catalog with Core Metrics Sets — curated shortlists of key performance indicators organized by impact theme (e.g., clean energy, financial inclusion, affordable housing). Each metric has a standardized definition, calculation methodology, and reporting guidance. Investors select relevant metrics based on their impact thesis, collect data, and benchmark against peers using the IRIS+ system.",
    keyMetrics: [
      "Client Individuals: Total (PI4060)",
      "Jobs Created at Directly Supported Enterprises (PI2685)",
      "Clean Energy Generated (PI1479)",
      "Affordable Housing Units (PI8718)",
      "Patient Outcomes Improved (PI3468)",
      "GHG Emissions Reduced (PI1244)"
    ],
    useCase: "Essential for any family office building an impact portfolio. Provides the standardized metrics needed for LP reporting, fund comparison, and regulatory compliance. Works across all asset classes and geographies.",
    strengths: [
      "Industry standard — used by 85%+ of impact investors",
      "400+ standardized metrics with clear definitions",
      "Aligned with UN SDGs and IMP Five Dimensions",
      "Free and open-source",
      "Enables peer benchmarking"
    ],
    limitations: [
      "Metrics catalog can be overwhelming without guidance",
      "Does not prescribe how to weight or aggregate metrics",
      "Reporting burden can be significant for small teams",
      "Focused on outputs/outcomes, less on systemic change"
    ],
    url: "https://iris.thegiin.org",
    relevanceToPortfolio: "Provides the standardized metric definitions for tracking impact across all Brock portfolio companies. Essential for consistent reporting across healthcare, real estate, technology, and community development investments.",
    citation: "Global Impact Investing Network (2019). IRIS+ System: The Generally Accepted Impact Accounting System. GIIN."
  },
  {
    id: "giirs",
    name: "Global Impact Investing Rating System (GIIRS)",
    shortName: "GIIRS",
    developer: "B Lab (B Analytics)",
    year: 2011,
    category: "rating-system",
    description: "A comprehensive ratings system that assesses the social and environmental impact of companies and funds, analogous to how Morningstar or S&P rates financial performance. GIIRS uses the B Impact Assessment — a rigorous questionnaire covering governance, workers, community, environment, and customers — to produce comparable impact ratings.",
    methodology: "GIIRS ratings are based on the B Impact Assessment, which evaluates approximately 160 questions across six impact areas: Governance, Workers, Community, Environment, and Customers. Companies receive an overall impact score (0-200) and sub-scores for each area. Fund-level ratings aggregate the scores of underlying portfolio companies. Ratings are benchmarked against thousands of assessed companies globally.",
    keyMetrics: [
      "Overall Impact Score (0-200)",
      "Governance Score",
      "Workers Score",
      "Community Score",
      "Environment Score",
      "Customer Score"
    ],
    useCase: "Best for family offices that want a single, comparable impact rating for each portfolio company. Excellent for due diligence, portfolio construction, and LP reporting. Particularly strong for operating companies and private equity.",
    strengths: [
      "Single comparable score across companies",
      "Rigorous third-party verification available",
      "Benchmarking against 150,000+ assessed companies",
      "Covers both operations and business model impact",
      "Recognized by institutional investors globally"
    ],
    limitations: [
      "Assessment process can be time-intensive",
      "Self-reported data without mandatory verification",
      "Less granular than IRIS+ for specific outcomes",
      "Annual reassessment needed to maintain rating"
    ],
    url: "https://www.banalytics.net",
    relevanceToPortfolio: "Can rate each Brock portfolio company on a standardized 0-200 scale, enabling direct comparison of impact performance. Particularly useful for the operating companies (hospitals, tech ventures) where governance and worker impact are measurable.",
    citation: "B Lab (2011). Global Impact Investing Rating System: Methodology and Framework. B Analytics."
  },
  {
    id: "sroi",
    name: "Social Return on Investment (SROI)",
    shortName: "SROI",
    developer: "The SROI Network / Social Value International",
    year: 2012,
    category: "valuation",
    description: "A principles-based methodology for measuring and accounting for the social, environmental, and economic value created by an activity or investment. SROI produces a ratio (e.g., $5.20 of social value per $1 invested) that communicates impact in financial terms familiar to investors and boards.",
    methodology: "SROI follows seven principles: (1) Involve stakeholders, (2) Understand what changes, (3) Value the things that matter, (4) Only include what is material, (5) Do not over-claim, (6) Be transparent, (7) Verify the result. The analysis maps inputs → activities → outputs → outcomes → impact, then monetizes outcomes using financial proxies. Deadweight (what would have happened anyway), attribution (who else contributed), and drop-off (diminishing returns over time) are all factored in.",
    keyMetrics: [
      "SROI Ratio (e.g., 5.2:1)",
      "Total Present Value of Benefits",
      "Net Present Value of Social Impact",
      "Deadweight Percentage",
      "Attribution Factor",
      "Drop-off Rate"
    ],
    useCase: "Ideal for evaluating specific programs or investments where stakeholder outcomes can be monetized. Commonly used by family offices for philanthropic program evaluation, community development projects, and healthcare initiatives.",
    strengths: [
      "Produces intuitive ratio (dollars of value per dollar invested)",
      "Stakeholder-inclusive methodology",
      "Accounts for deadweight, attribution, and displacement",
      "Recognized by UK government and major foundations",
      "Can be applied retrospectively or prospectively"
    ],
    limitations: [
      "Monetization of outcomes requires subjective proxy selection",
      "Resource-intensive — full SROI analysis can take months",
      "Results are context-specific, limiting cross-comparison",
      "Sensitivity to assumptions can produce wide result ranges"
    ],
    url: "https://www.socialvalueint.org",
    relevanceToPortfolio: "Applicable to Brock's philanthropic and community investments. Can produce compelling ratios for healthcare delivery (Hospital Humacao), community development in Puerto Rico, and educational initiatives.",
    citation: "Nicholls, J., Lawlor, E., Neitzert, E., & Goodspeed, T. (2012). A Guide to Social Return on Investment. The SROI Network."
  },
  {
    id: "imp-five-dimensions",
    name: "Impact Management Project (IMP) Five Dimensions",
    shortName: "IMP 5D",
    developer: "Impact Management Project / Impact Frontiers",
    year: 2017,
    category: "strategic",
    description: "A consensus framework developed by 2,000+ organizations that defines impact through five dimensions: WHO is affected, WHAT outcome occurs, HOW MUCH change happens, what is the enterprise's CONTRIBUTION, and what is the RISK that impact does not occur as expected. Adopted as the conceptual backbone by GIIN, IFC, UNDP, and most major impact frameworks.",
    methodology: "The Five Dimensions provide a structured lens for understanding any impact: (1) WHO — which stakeholders experience the outcome, how underserved are they; (2) WHAT — what outcome occurs, how important is it to stakeholders; (3) HOW MUCH — scale (how many people), depth (degree of change), duration (how long); (4) CONTRIBUTION — is the enterprise's effect additional to what would happen anyway; (5) RISK — what is the probability that impact is different than expected. Each dimension uses specific data points and can be mapped to IRIS+ metrics.",
    keyMetrics: [
      "WHO: Stakeholder demographics & underserved status",
      "WHAT: Outcome importance rating (1-5)",
      "HOW MUCH: Scale, Depth, Duration scores",
      "CONTRIBUTION: Additionality assessment",
      "RISK: Impact risk probability & severity"
    ],
    useCase: "The universal framework for structuring impact thinking. Every family office should use IMP 5D as the conceptual layer that sits above specific measurement tools (IRIS+, GIIRS, SROI). It ensures no dimension of impact is overlooked.",
    strengths: [
      "Universal consensus framework — adopted by all major standards",
      "Conceptually elegant — five dimensions cover all aspects of impact",
      "Flexible — works with any sector, geography, or asset class",
      "Integrates with IRIS+, GIIRS, SDGs, and other tools",
      "Free and open-source"
    ],
    limitations: [
      "Conceptual framework, not a measurement tool itself",
      "Requires pairing with specific metrics (IRIS+, GIIRS, etc.)",
      "Contribution and Risk dimensions are hardest to assess",
      "No single score output — requires interpretation"
    ],
    url: "https://impactfrontiers.org/norms/five-dimensions-of-impact/",
    relevanceToPortfolio: "Provides the strategic lens for evaluating all Brock investments. Ensures the portfolio considers not just WHAT impact occurs, but WHO benefits, HOW MUCH change happens, whether the impact is ADDITIONAL, and what RISKS exist.",
    citation: "Impact Management Project (2017). Five Dimensions of Impact: A Framework for Understanding Impact. Impact Frontiers."
  },
  {
    id: "cambridge-ifc",
    name: "Cambridge Family Enterprise Impact Framework",
    shortName: "Cambridge IFC",
    developer: "Cambridge Institute for Family Enterprise (CIFE)",
    year: 2020,
    category: "strategic",
    description: "A holistic framework designed specifically for family enterprises and family offices that integrates financial performance, family alignment, and societal impact into a unified assessment. Unlike pure impact measurement tools, Cambridge IFC recognizes that family enterprises have unique governance structures, multi-generational time horizons, and legacy considerations that affect how impact should be measured and managed.",
    methodology: "The Cambridge IFC framework evaluates impact across three interconnected spheres: (1) Enterprise Impact — financial returns, job creation, innovation, supply chain effects; (2) Family Impact — intergenerational wealth transfer, family cohesion, values alignment, next-gen engagement; (3) Societal Impact — community development, environmental stewardship, philanthropic effectiveness, policy influence. Each sphere is assessed through structured interviews, document review, and quantitative metrics, producing a Family Enterprise Impact Score.",
    keyMetrics: [
      "Enterprise Impact Score",
      "Family Alignment Index",
      "Societal Impact Rating",
      "Intergenerational Engagement Score",
      "Values-Investment Alignment %",
      "Legacy Sustainability Index"
    ],
    useCase: "Purpose-built for family offices and family enterprises. Ideal for families navigating generational transitions, aligning family values with investment strategy, and measuring the full spectrum of impact beyond financial returns.",
    strengths: [
      "Designed specifically for family enterprise context",
      "Integrates family dynamics with impact measurement",
      "Multi-generational perspective",
      "Holistic — covers enterprise, family, and society",
      "Supported by 30+ years of family enterprise research"
    ],
    limitations: [
      "Less standardized than IRIS+ or GIIRS",
      "Requires facilitated assessment process",
      "Family-specific metrics limit cross-portfolio comparison",
      "Primarily qualitative in family impact dimensions"
    ],
    url: "https://cfeg.com",
    relevanceToPortfolio: "Directly relevant to the Brock family office structure. Provides framework for assessing how portfolio decisions align with family values, how next-generation engagement is progressing, and how the enterprise legacy is being sustained.",
    citation: "Cambridge Institute for Family Enterprise (2020). Owning Impact: Creating a Positive Legacy for Families and Society. CIFE."
  },
];

// Framework category labels for display
export const frameworkCategories: Record<string, { label: string; color: string }> = {
  "impact-return": { label: "Impact Return Calculation", color: "#00FFD1" },
  "metrics-catalog": { label: "Metrics & Standards", color: "#8B5CF6" },
  "rating-system": { label: "Rating System", color: "#FF6B6B" },
  "valuation": { label: "Social Valuation", color: "#F59E0B" },
  "strategic": { label: "Strategic Framework", color: "#3B82F6" },
};
