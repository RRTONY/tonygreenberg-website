import "server-only";
import {
  calculateAggregateSentiment,
  calculateCompositeScore,
  calculateMaxRecoveryScore,
  calculatePreCrisisScore,
  calculateTotalRecoveryPotential,
  correctionalActions,
  getScoreRange,
  mediaSentimentScores,
  reputationDimensions,
} from "../methodology-data";

// Roll-ups the Manus app's Methodology page (client/src/pages/Methodology.tsx) computed at module
// level, plus the facts it wrote inline. Server-only like the rest.

export const methodologyScores = {
  composite: calculateCompositeScore(reputationDimensions),
  preCrisis: calculatePreCrisisScore(reputationDimensions),
  maxRecovery: calculateMaxRecoveryScore(reputationDimensions),
  sentiment: calculateAggregateSentiment(mediaSentimentScores),
  totalRecoveryPotential: calculateTotalRecoveryPotential(correctionalActions),
};

export const methodologyCurrentRange = getScoreRange(methodologyScores.composite);

/** The app sorted the dimensions by weight in place, so both the bars and the cards show this order. */
export const dimensionsByWeight = [...reputationDimensions].sort((a, b) => b.weight - a.weight);

/** Sentiment table, most negative first. */
export const sentimentByCompound = [...mediaSentimentScores].sort((a, b) => a.vaderCompound - b.vaderCompound);

export const methodologyCopy = {
  preCrisisNote: "Before Epstein files",
  featuredFrameworkId: "howard-buffett-irr",
  sourceTiers: {
    t1: "Major national/international outlets: NYT, WSJ, Bloomberg, Forbes, The Verge, CoinDesk, NY Daily News",
    t2: "Industry publications and regional outlets: Bitcoin.com, El Nuevo Dia, CPI, iHeartMedia",
    t3: "Niche outlets and trade publications: Caribbean Business, CoinTelegraph, local media",
  },
  correctionalCount: 12,
  integrationNote:
    "These six frameworks are designed to work together as a layered measurement stack. The IMP Five Dimensions provides the conceptual foundation, IRIS+ supplies standardized metrics, GIIRS delivers comparable ratings, SROI quantifies social value in dollar terms, Howard Buffett's iRR enables direct comparison with financial returns, and the Cambridge IFC framework ensures family alignment and legacy considerations are captured. Together, they provide the most comprehensive impact measurement system available to UHNW family offices.",
};
