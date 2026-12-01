import "server-only";
import {
  artCollection,
  brockFirsts,
  bucketList,
  calculatePortfolioSummary,
  lifetimeInvestments,
  loans,
  newsArticles,
  politicalAffiliations,
  politicalCampaigns,
  politicalHighlights,
} from "../investment-life-data";

// What the Manus app's Investment Life page (client/src/pages/InvestmentLife.tsx, route
// "/investment-life") read: the investment-life data plus its summary roll-up, and the press list
// sorted newest first (the app sorted the shared array in place on render).

export const investmentLifeSummary = calculatePortfolioSummary();

export const investmentLifePress = [...newsArticles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export {
  artCollection,
  brockFirsts,
  bucketList,
  lifetimeInvestments,
  loans,
  politicalAffiliations,
  politicalCampaigns,
  politicalHighlights,
};
