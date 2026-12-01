import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/reputationEconomics.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * REPUTATION ECONOMICS ENGINE
 * 
 * Weighted analytics assigning real dollar values to reputation actions.
 * Shows how each move increases or decreases:
 * - Portfolio liquidity
 * - Long-term engagement value (universe, subscribers, partners)
 * - Investment relationship health
 * - Partner confidence index
 * 
 * © 2025 Brockfolio™. All Rights Reserved.
 */

// ─── TYPES ───────────────────────────────────────────────────────────

export type ActionPolarity = "positive" | "negative";
export type ImpactTimeframe = "immediate" | "30_days" | "90_days" | "1_year" | "3_years";
export type StakeholderType = "investor" | "partner" | "subscriber" | "media" | "regulator" | "community";

export interface ReputationAction {
  id: string;
  name: string;
  polarity: ActionPolarity;
  category: string;
  description: string;
  weight: number; // 0-100 importance weight
  
  // Dollar impact
  liquidityImpact: number; // positive = increases, negative = decreases
  liquidityImpactRange: [number, number]; // min/max range
  
  // Engagement multipliers
  engagementMultiplier: number; // 0.5x to 3x
  
  // Stakeholder effects
  stakeholderEffects: {
    type: StakeholderType;
    confidenceShift: number; // -100 to +100
    retentionImpact: number; // percentage change
    ltv_change: number; // lifetime value change in dollars
  }[];
  
  // Time-weighted projections
  projections: {
    timeframe: ImpactTimeframe;
    cumulativeValue: number;
    probability: number; // 0-1
    compoundEffect: number; // multiplier on subsequent actions
  }[];
  
  // Scenario modeling
  ifProceed: {
    bestCase: number;
    likelyCase: number;
    worstCase: number;
  };
  ifNotProceed: {
    bestCase: number;
    likelyCase: number;
    worstCase: number;
  };
  
  // Tags
  tags: string[];
}

export interface EngagementUniverse {
  category: string;
  icon: string;
  currentSize: number;
  growthRate: number; // monthly %
  avgLifetimeValue: number;
  churnRate: number;
  reputationSensitivity: number; // 0-1, how much reputation affects this group
  revenueContribution: number;
}

export interface LiquidityScenario {
  name: string;
  description: string;
  netLiquidityChange: number;
  timeToRealize: string;
  riskLevel: "low" | "medium" | "high" | "critical";
  actions: string[]; // action IDs
  probability: number;
}

// ─── ENGAGEMENT UNIVERSE ─────────────────────────────────────────────

export const engagementUniverse: EngagementUniverse[] = [
  {
    category: "Direct Investors",
    icon: "💎",
    currentSize: 47,
    growthRate: 2.1,
    avgLifetimeValue: 2_850_000,
    churnRate: 3.2,
    reputationSensitivity: 0.92,
    revenueContribution: 134_000_000,
  },
  {
    category: "Strategic Partners",
    icon: "🤝",
    currentSize: 23,
    growthRate: 4.5,
    avgLifetimeValue: 8_500_000,
    churnRate: 8.7,
    reputationSensitivity: 0.88,
    revenueContribution: 195_500_000,
  },
  {
    category: "Advisory Clients",
    icon: "🧠",
    currentSize: 12,
    growthRate: 1.8,
    avgLifetimeValue: 1_200_000,
    churnRate: 5.0,
    reputationSensitivity: 0.75,
    revenueContribution: 14_400_000,
  },
  {
    category: "Community / Subscribers",
    icon: "🌐",
    currentSize: 284_000,
    growthRate: 8.3,
    avgLifetimeValue: 47,
    churnRate: 12.5,
    reputationSensitivity: 0.45,
    revenueContribution: 13_348_000,
  },
  {
    category: "Media Relationships",
    icon: "📡",
    currentSize: 156,
    growthRate: 3.2,
    avgLifetimeValue: 450_000,
    churnRate: 15.0,
    reputationSensitivity: 0.95,
    revenueContribution: 70_200_000,
  },
  {
    category: "Regulatory Contacts",
    icon: "⚖️",
    currentSize: 8,
    growthRate: 0.5,
    avgLifetimeValue: 25_000_000,
    churnRate: 2.0,
    reputationSensitivity: 0.98,
    revenueContribution: 200_000_000,
  },
];

// ─── POSITIVE REPUTATION ACTIONS ─────────────────────────────────────

export const positiveActions: ReputationAction[] = [
  {
    id: "pos-1",
    name: "Major Philanthropic Announcement",
    polarity: "positive",
    category: "Philanthropy",
    description: "Public commitment to $50M+ charitable initiative with measurable impact metrics. Reframes narrative from 'crypto billionaire' to 'impact-first investor.'",
    weight: 95,
    liquidityImpact: 18_500_000,
    liquidityImpactRange: [12_000_000, 28_000_000],
    engagementMultiplier: 2.4,
    stakeholderEffects: [
      { type: "investor", confidenceShift: 35, retentionImpact: 8, ltv_change: 1_200_000 },
      { type: "partner", confidenceShift: 42, retentionImpact: 12, ltv_change: 3_500_000 },
      { type: "subscriber", confidenceShift: 28, retentionImpact: 15, ltv_change: 12 },
      { type: "media", confidenceShift: 55, retentionImpact: 20, ltv_change: 180_000 },
      { type: "regulator", confidenceShift: 30, retentionImpact: 5, ltv_change: 8_000_000 },
      { type: "community", confidenceShift: 45, retentionImpact: 18, ltv_change: 8 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: 2_000_000, probability: 0.95, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: 8_500_000, probability: 0.88, compoundEffect: 1.15 },
      { timeframe: "90_days", cumulativeValue: 18_500_000, probability: 0.75, compoundEffect: 1.35 },
      { timeframe: "1_year", cumulativeValue: 42_000_000, probability: 0.60, compoundEffect: 1.8 },
      { timeframe: "3_years", cumulativeValue: 95_000_000, probability: 0.40, compoundEffect: 2.4 },
    ],
    ifProceed: { bestCase: 95_000_000, likelyCase: 42_000_000, worstCase: 8_500_000 },
    ifNotProceed: { bestCase: 0, likelyCase: -2_000_000, worstCase: -5_000_000 },
    tags: ["high-impact", "narrative-shift", "media-friendly"],
  },
  {
    id: "pos-2",
    name: "Strategic Partnership with Tier-1 Institution",
    polarity: "positive",
    category: "Partnerships",
    description: "Formalize partnership with top-tier bank, sovereign fund, or Fortune 100. Signals institutional validation and opens co-investment channels.",
    weight: 90,
    liquidityImpact: 35_000_000,
    liquidityImpactRange: [20_000_000, 55_000_000],
    engagementMultiplier: 2.8,
    stakeholderEffects: [
      { type: "investor", confidenceShift: 50, retentionImpact: 15, ltv_change: 2_500_000 },
      { type: "partner", confidenceShift: 60, retentionImpact: 20, ltv_change: 5_000_000 },
      { type: "media", confidenceShift: 40, retentionImpact: 10, ltv_change: 120_000 },
      { type: "regulator", confidenceShift: 25, retentionImpact: 3, ltv_change: 5_000_000 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: 5_000_000, probability: 0.90, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: 15_000_000, probability: 0.82, compoundEffect: 1.2 },
      { timeframe: "90_days", cumulativeValue: 35_000_000, probability: 0.70, compoundEffect: 1.5 },
      { timeframe: "1_year", cumulativeValue: 78_000_000, probability: 0.55, compoundEffect: 2.1 },
      { timeframe: "3_years", cumulativeValue: 180_000_000, probability: 0.35, compoundEffect: 2.8 },
    ],
    ifProceed: { bestCase: 180_000_000, likelyCase: 78_000_000, worstCase: 15_000_000 },
    ifNotProceed: { bestCase: 0, likelyCase: -5_000_000, worstCase: -15_000_000 },
    tags: ["institutional", "liquidity-unlock", "credibility-boost"],
  },
  {
    id: "pos-3",
    name: "Successful Portfolio Exit (IPO/Acquisition)",
    polarity: "positive",
    category: "Exits",
    description: "Public exit of a portfolio company at 5x+ return. Validates investment thesis and attracts new deal flow.",
    weight: 88,
    liquidityImpact: 45_000_000,
    liquidityImpactRange: [15_000_000, 120_000_000],
    engagementMultiplier: 2.2,
    stakeholderEffects: [
      { type: "investor", confidenceShift: 65, retentionImpact: 25, ltv_change: 4_000_000 },
      { type: "partner", confidenceShift: 40, retentionImpact: 10, ltv_change: 2_000_000 },
      { type: "subscriber", confidenceShift: 35, retentionImpact: 20, ltv_change: 15 },
      { type: "media", confidenceShift: 50, retentionImpact: 15, ltv_change: 200_000 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: 45_000_000, probability: 0.85, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: 52_000_000, probability: 0.80, compoundEffect: 1.1 },
      { timeframe: "90_days", cumulativeValue: 65_000_000, probability: 0.70, compoundEffect: 1.3 },
      { timeframe: "1_year", cumulativeValue: 110_000_000, probability: 0.50, compoundEffect: 1.8 },
      { timeframe: "3_years", cumulativeValue: 200_000_000, probability: 0.30, compoundEffect: 2.2 },
    ],
    ifProceed: { bestCase: 200_000_000, likelyCase: 65_000_000, worstCase: 15_000_000 },
    ifNotProceed: { bestCase: 0, likelyCase: 0, worstCase: -10_000_000 },
    tags: ["liquidity-event", "track-record", "deal-flow"],
  },
  {
    id: "pos-4",
    name: "Proactive Crisis Response & Transparency Report",
    polarity: "positive",
    category: "Crisis Management",
    description: "Publish comprehensive transparency report addressing past controversies head-on. Converts negative narratives into 'evolved leader' story arc.",
    weight: 82,
    liquidityImpact: 12_000_000,
    liquidityImpactRange: [5_000_000, 22_000_000],
    engagementMultiplier: 1.8,
    stakeholderEffects: [
      { type: "investor", confidenceShift: 25, retentionImpact: 10, ltv_change: 800_000 },
      { type: "partner", confidenceShift: 30, retentionImpact: 8, ltv_change: 1_500_000 },
      { type: "media", confidenceShift: 45, retentionImpact: 25, ltv_change: 250_000 },
      { type: "regulator", confidenceShift: 35, retentionImpact: 10, ltv_change: 10_000_000 },
      { type: "community", confidenceShift: 40, retentionImpact: 15, ltv_change: 10 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: -1_000_000, probability: 0.90, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: 3_000_000, probability: 0.80, compoundEffect: 1.1 },
      { timeframe: "90_days", cumulativeValue: 12_000_000, probability: 0.70, compoundEffect: 1.4 },
      { timeframe: "1_year", cumulativeValue: 28_000_000, probability: 0.55, compoundEffect: 1.8 },
      { timeframe: "3_years", cumulativeValue: 55_000_000, probability: 0.35, compoundEffect: 2.0 },
    ],
    ifProceed: { bestCase: 55_000_000, likelyCase: 28_000_000, worstCase: -5_000_000 },
    ifNotProceed: { bestCase: 0, likelyCase: -8_000_000, worstCase: -25_000_000 },
    tags: ["narrative-control", "trust-rebuild", "long-game"],
  },
  {
    id: "pos-5",
    name: "Tokenized Impact Fund Launch",
    polarity: "positive",
    category: "Innovation",
    description: "Launch world's first fully tokenized impact investment fund. Positions as pioneer again, attracts crypto-native and traditional capital simultaneously.",
    weight: 85,
    liquidityImpact: 25_000_000,
    liquidityImpactRange: [10_000_000, 50_000_000],
    engagementMultiplier: 2.5,
    stakeholderEffects: [
      { type: "investor", confidenceShift: 45, retentionImpact: 18, ltv_change: 2_000_000 },
      { type: "partner", confidenceShift: 35, retentionImpact: 12, ltv_change: 3_000_000 },
      { type: "subscriber", confidenceShift: 50, retentionImpact: 25, ltv_change: 20 },
      { type: "media", confidenceShift: 60, retentionImpact: 30, ltv_change: 300_000 },
      { type: "community", confidenceShift: 55, retentionImpact: 22, ltv_change: 15 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: 3_000_000, probability: 0.85, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: 10_000_000, probability: 0.75, compoundEffect: 1.2 },
      { timeframe: "90_days", cumulativeValue: 25_000_000, probability: 0.65, compoundEffect: 1.5 },
      { timeframe: "1_year", cumulativeValue: 65_000_000, probability: 0.45, compoundEffect: 2.0 },
      { timeframe: "3_years", cumulativeValue: 150_000_000, probability: 0.30, compoundEffect: 2.5 },
    ],
    ifProceed: { bestCase: 150_000_000, likelyCase: 65_000_000, worstCase: 10_000_000 },
    ifNotProceed: { bestCase: 0, likelyCase: -3_000_000, worstCase: -8_000_000 },
    tags: ["first-mover", "tokenization", "dual-capital"],
  },
];

// ─── NEGATIVE REPUTATION ACTIONS ─────────────────────────────────────

export const negativeActions: ReputationAction[] = [
  {
    id: "neg-1",
    name: "Unaddressed NYT/Bloomberg Hit Piece",
    polarity: "negative",
    category: "Media Crisis",
    description: "Major publication runs negative investigation without proactive response. Silence interpreted as guilt. Compounds with each news cycle.",
    weight: 92,
    liquidityImpact: -28_000_000,
    liquidityImpactRange: [-45_000_000, -15_000_000],
    engagementMultiplier: 0.4,
    stakeholderEffects: [
      { type: "investor", confidenceShift: -45, retentionImpact: -20, ltv_change: -2_000_000 },
      { type: "partner", confidenceShift: -55, retentionImpact: -25, ltv_change: -4_500_000 },
      { type: "subscriber", confidenceShift: -30, retentionImpact: -35, ltv_change: -18 },
      { type: "media", confidenceShift: -60, retentionImpact: -40, ltv_change: -200_000 },
      { type: "regulator", confidenceShift: -40, retentionImpact: -15, ltv_change: -12_000_000 },
      { type: "community", confidenceShift: -35, retentionImpact: -30, ltv_change: -12 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: -8_000_000, probability: 0.95, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: -18_000_000, probability: 0.90, compoundEffect: 1.3 },
      { timeframe: "90_days", cumulativeValue: -28_000_000, probability: 0.80, compoundEffect: 1.6 },
      { timeframe: "1_year", cumulativeValue: -52_000_000, probability: 0.65, compoundEffect: 2.0 },
      { timeframe: "3_years", cumulativeValue: -85_000_000, probability: 0.45, compoundEffect: 2.5 },
    ],
    ifProceed: { bestCase: -15_000_000, likelyCase: -28_000_000, worstCase: -85_000_000 },
    ifNotProceed: { bestCase: -5_000_000, likelyCase: -8_000_000, worstCase: -15_000_000 },
    tags: ["media-crisis", "compounding-damage", "silence-penalty"],
  },
  {
    id: "neg-2",
    name: "Portfolio Company Fraud/Collapse",
    polarity: "negative",
    category: "Portfolio Risk",
    description: "Major portfolio company implodes with fraud allegations. Association damages all other portfolio relationships through contagion.",
    weight: 96,
    liquidityImpact: -55_000_000,
    liquidityImpactRange: [-120_000_000, -25_000_000],
    engagementMultiplier: 0.25,
    stakeholderEffects: [
      { type: "investor", confidenceShift: -70, retentionImpact: -35, ltv_change: -3_500_000 },
      { type: "partner", confidenceShift: -65, retentionImpact: -30, ltv_change: -6_000_000 },
      { type: "subscriber", confidenceShift: -50, retentionImpact: -45, ltv_change: -25 },
      { type: "media", confidenceShift: -80, retentionImpact: -50, ltv_change: -350_000 },
      { type: "regulator", confidenceShift: -75, retentionImpact: -20, ltv_change: -20_000_000 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: -25_000_000, probability: 0.95, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: -40_000_000, probability: 0.90, compoundEffect: 1.4 },
      { timeframe: "90_days", cumulativeValue: -55_000_000, probability: 0.80, compoundEffect: 1.8 },
      { timeframe: "1_year", cumulativeValue: -95_000_000, probability: 0.65, compoundEffect: 2.2 },
      { timeframe: "3_years", cumulativeValue: -150_000_000, probability: 0.40, compoundEffect: 2.8 },
    ],
    ifProceed: { bestCase: -25_000_000, likelyCase: -55_000_000, worstCase: -150_000_000 },
    ifNotProceed: { bestCase: -10_000_000, likelyCase: -25_000_000, worstCase: -55_000_000 },
    tags: ["contagion-risk", "portfolio-wide", "legal-exposure"],
  },
  {
    id: "neg-3",
    name: "Regulatory Investigation Escalation",
    polarity: "negative",
    category: "Legal/Regulatory",
    description: "SEC or DOJ investigation becomes public. Freezes deal flow, triggers partner exit clauses, and creates media feeding frenzy.",
    weight: 98,
    liquidityImpact: -75_000_000,
    liquidityImpactRange: [-200_000_000, -30_000_000],
    engagementMultiplier: 0.15,
    stakeholderEffects: [
      { type: "investor", confidenceShift: -80, retentionImpact: -45, ltv_change: -4_000_000 },
      { type: "partner", confidenceShift: -85, retentionImpact: -50, ltv_change: -7_500_000 },
      { type: "media", confidenceShift: -90, retentionImpact: -60, ltv_change: -400_000 },
      { type: "regulator", confidenceShift: -95, retentionImpact: -30, ltv_change: -25_000_000 },
      { type: "community", confidenceShift: -60, retentionImpact: -50, ltv_change: -20 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: -30_000_000, probability: 0.95, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: -55_000_000, probability: 0.90, compoundEffect: 1.5 },
      { timeframe: "90_days", cumulativeValue: -75_000_000, probability: 0.85, compoundEffect: 2.0 },
      { timeframe: "1_year", cumulativeValue: -150_000_000, probability: 0.70, compoundEffect: 2.5 },
      { timeframe: "3_years", cumulativeValue: -300_000_000, probability: 0.50, compoundEffect: 3.0 },
    ],
    ifProceed: { bestCase: -30_000_000, likelyCase: -75_000_000, worstCase: -300_000_000 },
    ifNotProceed: { bestCase: -15_000_000, likelyCase: -30_000_000, worstCase: -75_000_000 },
    tags: ["existential-risk", "deal-freeze", "legal-defense"],
  },
  {
    id: "neg-4",
    name: "Key Partner Public Disassociation",
    polarity: "negative",
    category: "Partnerships",
    description: "Major partner publicly distances themselves. Creates domino effect as others reassess. Market reads it as insider signal.",
    weight: 85,
    liquidityImpact: -22_000_000,
    liquidityImpactRange: [-40_000_000, -10_000_000],
    engagementMultiplier: 0.5,
    stakeholderEffects: [
      { type: "investor", confidenceShift: -40, retentionImpact: -18, ltv_change: -1_500_000 },
      { type: "partner", confidenceShift: -55, retentionImpact: -30, ltv_change: -5_000_000 },
      { type: "subscriber", confidenceShift: -25, retentionImpact: -20, ltv_change: -10 },
      { type: "media", confidenceShift: -50, retentionImpact: -25, ltv_change: -150_000 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: -10_000_000, probability: 0.90, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: -18_000_000, probability: 0.85, compoundEffect: 1.2 },
      { timeframe: "90_days", cumulativeValue: -22_000_000, probability: 0.75, compoundEffect: 1.5 },
      { timeframe: "1_year", cumulativeValue: -38_000_000, probability: 0.55, compoundEffect: 1.8 },
      { timeframe: "3_years", cumulativeValue: -60_000_000, probability: 0.35, compoundEffect: 2.0 },
    ],
    ifProceed: { bestCase: -10_000_000, likelyCase: -22_000_000, worstCase: -60_000_000 },
    ifNotProceed: { bestCase: -3_000_000, likelyCase: -10_000_000, worstCase: -22_000_000 },
    tags: ["domino-effect", "insider-signal", "trust-erosion"],
  },
  {
    id: "neg-5",
    name: "Social Media Viral Controversy",
    polarity: "negative",
    category: "Public Perception",
    description: "Viral social media moment creates negative meme culture. Difficult to control, persists in search results, affects younger demographic perception.",
    weight: 72,
    liquidityImpact: -8_000_000,
    liquidityImpactRange: [-18_000_000, -3_000_000],
    engagementMultiplier: 0.6,
    stakeholderEffects: [
      { type: "subscriber", confidenceShift: -40, retentionImpact: -30, ltv_change: -15 },
      { type: "media", confidenceShift: -35, retentionImpact: -20, ltv_change: -100_000 },
      { type: "community", confidenceShift: -45, retentionImpact: -35, ltv_change: -12 },
      { type: "partner", confidenceShift: -15, retentionImpact: -5, ltv_change: -500_000 },
    ],
    projections: [
      { timeframe: "immediate", cumulativeValue: -5_000_000, probability: 0.90, compoundEffect: 1.0 },
      { timeframe: "30_days", cumulativeValue: -8_000_000, probability: 0.80, compoundEffect: 1.1 },
      { timeframe: "90_days", cumulativeValue: -10_000_000, probability: 0.65, compoundEffect: 1.2 },
      { timeframe: "1_year", cumulativeValue: -12_000_000, probability: 0.40, compoundEffect: 1.3 },
      { timeframe: "3_years", cumulativeValue: -15_000_000, probability: 0.25, compoundEffect: 1.4 },
    ],
    ifProceed: { bestCase: -3_000_000, likelyCase: -8_000_000, worstCase: -18_000_000 },
    ifNotProceed: { bestCase: -1_000_000, likelyCase: -3_000_000, worstCase: -8_000_000 },
    tags: ["viral-risk", "meme-culture", "search-persistence"],
  },
];

// ─── LIQUIDITY SCENARIOS ─────────────────────────────────────────────

export const liquidityScenarios: LiquidityScenario[] = [
  {
    name: "Reputation Renaissance",
    description: "Execute all positive actions simultaneously. Maximum narrative shift with compounding effects across all stakeholder groups.",
    netLiquidityChange: 135_500_000,
    timeToRealize: "12-18 months",
    riskLevel: "medium",
    actions: ["pos-1", "pos-2", "pos-3", "pos-4", "pos-5"],
    probability: 0.25,
  },
  {
    name: "Strategic Rebuild",
    description: "Focus on transparency + institutional partnership. Moderate risk, high credibility gain. Best risk-adjusted return on reputation capital.",
    netLiquidityChange: 47_000_000,
    timeToRealize: "6-12 months",
    riskLevel: "low",
    actions: ["pos-2", "pos-4"],
    probability: 0.55,
  },
  {
    name: "Status Quo Drift",
    description: "No proactive action. Reputation slowly erodes through inaction. Negative articles compound without counter-narrative.",
    netLiquidityChange: -15_000_000,
    timeToRealize: "Ongoing",
    riskLevel: "high",
    actions: [],
    probability: 0.70,
  },
  {
    name: "Crisis Cascade",
    description: "Multiple negative events trigger simultaneously. Partner exits, media pile-on, regulatory attention. Existential liquidity threat.",
    netLiquidityChange: -188_000_000,
    timeToRealize: "3-6 months",
    riskLevel: "critical",
    actions: ["neg-1", "neg-2", "neg-3", "neg-4", "neg-5"],
    probability: 0.08,
  },
  {
    name: "Controlled Burn",
    description: "Accept some reputation damage while protecting core assets. Strategic retreat from public positions, focus on private value creation.",
    netLiquidityChange: -35_000_000,
    timeToRealize: "6-12 months",
    riskLevel: "medium",
    actions: ["neg-1", "neg-5"],
    probability: 0.30,
  },
];

// ─── COMPUTED METRICS ────────────────────────────────────────────────

export const computeReputationEconomics = () => {
  const totalPositivePotential = positiveActions.reduce((sum, a) => sum + a.ifProceed.likelyCase, 0);
  const totalNegativeExposure = negativeActions.reduce((sum, a) => sum + a.ifProceed.likelyCase, 0);
  const netReputationValue = totalPositivePotential + totalNegativeExposure;
  
  const totalUniverseValue = engagementUniverse.reduce((sum, u) => sum + u.revenueContribution, 0);
  
  const avgPositiveWeight = positiveActions.reduce((sum, a) => sum + a.weight, 0) / positiveActions.length;
  const avgNegativeWeight = negativeActions.reduce((sum, a) => sum + a.weight, 0) / negativeActions.length;
  
  const reputationLeverage = Math.abs(totalPositivePotential / totalNegativeExposure);
  
  // Weighted engagement sensitivity
  const weightedSensitivity = engagementUniverse.reduce(
    (sum, u) => sum + u.reputationSensitivity * u.revenueContribution, 0
  ) / totalUniverseValue;
  
  return {
    totalPositivePotential,
    totalNegativeExposure,
    netReputationValue,
    totalUniverseValue,
    avgPositiveWeight,
    avgNegativeWeight,
    reputationLeverage,
    weightedSensitivity,
    reputationAtRisk: Math.abs(totalNegativeExposure) * weightedSensitivity,
    reputationUpside: totalPositivePotential * weightedSensitivity,
  };
};
