import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/impactFrameworks.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * IMPACT MEASUREMENT FRAMEWORKS
 * Four industry-standard frameworks for measuring impact from different perspectives
 */

export interface ImpactFramework {
  id: string;
  name: string;
  shortName: string;
  description: string;
  perspective: "Investment" | "Operational" | "Outcomes" | "Environmental";
  developer: string;
  website: string;
  keyMetrics: string[];
  color: string;
  icon: string;
}

export interface ImpactScore {
  frameworkId: string;
  score: number; // 0-100
  metrics: {
    name: string;
    value: number | string;
    unit: string;
    trend: "up" | "down" | "stable";
  }[];
}

export const impactFrameworks: ImpactFramework[] = [
  {
    id: "giin",
    name: "Global Impact Investing Network",
    shortName: "GIIN",
    description: "The global champion of impact investing, dedicated to increasing the scale and effectiveness of impact investing. Focuses on intentional, measurable social and environmental benefits.",
    perspective: "Investment",
    developer: "GIIN",
    website: "https://thegiin.org",
    keyMetrics: [
      "Capital Deployed for Impact",
      "Impact Intent Score",
      "Additionality Measure",
      "Risk-Adjusted Impact Return",
      "SDG Alignment Score",
      "Investor Contribution"
    ],
    color: "#00FFD1", // Cyan/Teal
    icon: "TrendingUp"
  },
  {
    id: "iris",
    name: "IRIS+ Impact Metrics",
    shortName: "IRIS+",
    description: "The foundational framework for understanding impact data. Provides standardized catalog of generally-accepted performance metrics for social, environmental, and financial success.",
    perspective: "Outcomes",
    developer: "GIIN",
    website: "https://iris.thegiin.org",
    keyMetrics: [
      "Lives Impacted",
      "Jobs Created",
      "Clean Energy Generated (MWh)",
      "CO2 Emissions Avoided (tons)",
      "Financial Inclusion Score",
      "Community Development Index"
    ],
    color: "#8B5CF6", // Violet
    icon: "Target"
  },
  {
    id: "iwa",
    name: "Impact-Weighted Accounts",
    shortName: "IWA",
    description: "Harvard Business School methodology that monetizes social and environmental impacts, displaying them alongside financial performance in traditional accounting formats.",
    perspective: "Operational",
    developer: "Howard W. Buffett / Harvard Business School",
    website: "https://www.hbs.edu/impact-weighted-accounts",
    keyMetrics: [
      "Employment Impact ($)",
      "Environmental Impact ($)",
      "Product Impact ($)",
      "Supply Chain Impact ($)",
      "Net Impact Value",
      "Impact-to-Revenue Ratio"
    ],
    color: "#F59E0B", // Amber
    icon: "DollarSign"
  },
  {
    id: "ifvi",
    name: "IFVI Environmental Valuation",
    shortName: "IFVI",
    description: "International Foundation for Valuing Impacts methodology for monetizing environmental impacts. Provides comparable, currency-denominated impact measurements.",
    perspective: "Environmental",
    developer: "IFVI / Impact Economy Foundation",
    website: "https://ifvi.org",
    keyMetrics: [
      "Carbon Credits Generated",
      "Water Stewardship Score",
      "Biodiversity Impact Index",
      "Circular Economy Score",
      "Renewable Energy %",
      "Waste Reduction (tons)"
    ],
    color: "#10B981", // Emerald
    icon: "Leaf"
  }
];

// Portfolio-level impact scores by framework
export const portfolioImpactScores: Record<string, ImpactScore> = {
  giin: {
    frameworkId: "giin",
    score: 78,
    metrics: [
      { name: "Capital Deployed for Impact", value: "$147.5M", unit: "USD", trend: "up" },
      { name: "Impact Intent Score", value: 85, unit: "/100", trend: "stable" },
      { name: "Additionality Measure", value: 72, unit: "%", trend: "up" },
      { name: "Risk-Adjusted Impact Return", value: 2.3, unit: "x", trend: "up" },
      { name: "SDG Alignment Score", value: 8.2, unit: "/10", trend: "stable" },
      { name: "Investor Contribution", value: "High", unit: "", trend: "stable" }
    ]
  },
  iris: {
    frameworkId: "iris",
    score: 82,
    metrics: [
      { name: "Lives Impacted", value: "12.4M", unit: "people", trend: "up" },
      { name: "Jobs Created", value: 2847, unit: "jobs", trend: "up" },
      { name: "Clean Energy Generated", value: 45000, unit: "MWh", trend: "up" },
      { name: "CO2 Emissions Avoided", value: 28500, unit: "tons", trend: "up" },
      { name: "Financial Inclusion Score", value: 76, unit: "/100", trend: "stable" },
      { name: "Community Development Index", value: 8.5, unit: "/10", trend: "up" }
    ]
  },
  iwa: {
    frameworkId: "iwa",
    score: 71,
    metrics: [
      { name: "Employment Impact", value: "+$4.2M", unit: "USD", trend: "up" },
      { name: "Environmental Impact", value: "-$1.8M", unit: "USD", trend: "down" },
      { name: "Product Impact", value: "+$12.5M", unit: "USD", trend: "up" },
      { name: "Supply Chain Impact", value: "+$2.1M", unit: "USD", trend: "stable" },
      { name: "Net Impact Value", value: "+$17.0M", unit: "USD", trend: "up" },
      { name: "Impact-to-Revenue Ratio", value: 0.12, unit: "x", trend: "stable" }
    ]
  },
  ifvi: {
    frameworkId: "ifvi",
    score: 68,
    metrics: [
      { name: "Carbon Credits Generated", value: 15200, unit: "credits", trend: "up" },
      { name: "Water Stewardship Score", value: 72, unit: "/100", trend: "stable" },
      { name: "Biodiversity Impact Index", value: 6.8, unit: "/10", trend: "up" },
      { name: "Circular Economy Score", value: 58, unit: "/100", trend: "up" },
      { name: "Renewable Energy %", value: 34, unit: "%", trend: "up" },
      { name: "Waste Reduction", value: 1250, unit: "tons", trend: "up" }
    ]
  }
};

// Calculate overall impact score
export const calculateOverallImpactScore = (): number => {
  const scores = Object.values(portfolioImpactScores);
  return Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length);
};

// Get framework by perspective
export const getFrameworkByPerspective = (perspective: ImpactFramework["perspective"]): ImpactFramework | undefined => {
  return impactFrameworks.find(f => f.perspective === perspective);
};

// Brock Pierce Impact Philosophy Quotes
export const impactPhilosophyQuotes = [
  {
    quote: "A billionaire is someone who can positively impact a billion lives.",
    context: "Defining true wealth through impact",
    framework: "giin"
  },
  {
    quote: "We're not just investing in companies, we're investing in the future we want to create.",
    context: "On intentional impact investing",
    framework: "iris"
  },
  {
    quote: "Every dollar should be measured not just by its return, but by its ripple effect on humanity.",
    context: "On impact-weighted thinking",
    framework: "iwa"
  },
  {
    quote: "The planet is our most important stakeholder. We must account for every impact we create.",
    context: "On environmental accountability",
    framework: "ifvi"
  }
];
