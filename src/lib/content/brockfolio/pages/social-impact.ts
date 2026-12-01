import "server-only";
import {
  calculateDealFlowStats,
  calculatePRStats,
  calculateTotalCarbonCredits,
  calculateTotalPeopleAffected,
  dealFlow,
  dueDiligenceItems,
  investmentApplications,
  missionQuotes,
  portfolioESG,
  pressArticles,
} from "../impact-data";

// What the Manus app's Social Impact page (client/src/pages/SocialImpact.tsx, route "/social-impact")
// read from impactData, plus the roll-ups and chart rows it computed on render.

const countPrimary = (c: string) => portfolioESG.filter((i) => i.esg.primaryCategory === c).length;

export const socialImpactTotals = {
  peopleAffected: calculateTotalPeopleAffected(),
  carbonCredits: calculateTotalCarbonCredits(),
  investments: portfolioESG.length,
  avgEsg: "85%",
  environmental: countPrimary("Environmental"),
  social: countPrimary("Social"),
  governance: countPrimary("Governance"),
};

export const socialImpactDealStats = calculateDealFlowStats();
export const socialImpactPrStats = calculatePRStats();

export const socialImpactQuotes = missionQuotes.map((q) => ({ quote: q.quote, source: q.source }));
export const socialImpactQuoteAuthor = "— Brock Pierce";

export const esgDistribution = [
  { name: "Environmental", value: socialImpactTotals.environmental, color: "#10b981" },
  { name: "Social", value: socialImpactTotals.social, color: "#f59e0b" },
  { name: "Governance", value: socialImpactTotals.governance, color: "#6366f1" },
];

/** The bar chart's first six investments, name already cut to two words (the app's tickFormatter). */
export const esgScoreRows = portfolioESG.slice(0, 6).map((inv) => ({
  name: inv.investmentName.split(" ").slice(0, 2).join(" "),
  overall: inv.esg.overall,
}));

/** Deals the decline form can pick (not closed or already declined). */
export const declinableDeals = dealFlow
  .filter((d) => d.status !== "Closed" && d.status !== "Declined")
  .map((d) => ({ id: d.id, companyName: d.companyName }));

/** The decline form's reasons (the app's SelectItems, same order as impactData's DeclineReason). */
export const declineReasons = [
  "Valuation Too High",
  "Poor Governance",
  "Misaligned Values",
  "Insufficient Traction",
  "Market Concerns",
  "Team Concerns",
  "Conflict of Interest",
  "Timing Not Right",
  "Failed Due Diligence",
  "Better Opportunity",
  "Other",
];

export const pressWithInvestment = pressArticles.map((a) => ({
  ...a,
  investmentName: portfolioESG.find((i) => i.investmentId === a.investmentId)?.investmentName || "-",
}));

export const mediaContact = { team: "Media Relations", email: "press@sie.io" };

export { dealFlow, dueDiligenceItems, investmentApplications, portfolioESG };
