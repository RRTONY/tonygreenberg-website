import "server-only";
import { calculatePortfolioFit, portfolioData, portfolioSummary, type Investment } from "../portfolio-data";

// What the Manus app's Impact page (client/src/pages/Impact.tsx, route "/impact") computed or wrote
// inline. The table's fit score (calculatePortfolioFit) is worked out here so the browser table only
// gets numbers.

export type ImpactTableRow = Investment & { fitScore: number };

export const impactHeader = {
  subtitle: `$100M portfolio • ${portfolioData.length} investments • Deep insights`,
  activeCount: portfolioSummary.activeCount,
  watchCount: portfolioSummary.watchCount,
  zombieCount: portfolioSummary.zombieCount,
};

export const impactSummary = {
  totalCurrentValue: portfolioSummary.totalCurrentValue,
  totalBasis: portfolioSummary.totalBasis,
  averageTrustScore: portfolioSummary.averageTrustScore,
  averageSynergyScore: portfolioSummary.averageSynergyScore,
  totalCapitalRequired: portfolioSummary.totalCapitalRequired,
};

export const impactSpider = [
  { dimension: "Impact Investment", value: Math.round(portfolioSummary.avgImpactInvestment), fullMark: 100 },
  { dimension: "Impact Operations", value: Math.round(portfolioSummary.avgImpactOperations), fullMark: 100 },
  { dimension: "Impact Outcomes", value: Math.round(portfolioSummary.avgImpactOutcomes), fullMark: 100 },
  { dimension: "Carbon Credits", value: Math.round(portfolioSummary.avgImpactCarbon), fullMark: 100 },
];

export const impactTopTrust = [...portfolioData].sort((a, b) => b.trustScore - a.trustScore).slice(0, 3);
export const impactTopSynergy = [...portfolioData].sort((a, b) => b.synergyScore - a.synergyScore).slice(0, 3);
export const impactNeedsAttention = portfolioData.filter((inv) => inv.documentCompleteness < 60 || inv.status === "Zombie");

export const impactTableRows: ImpactTableRow[] = portfolioData.map((inv) => ({ ...inv, fitScore: calculatePortfolioFit(inv) }));
