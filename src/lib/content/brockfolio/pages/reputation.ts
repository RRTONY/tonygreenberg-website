import "server-only";
import {
  calculateWeightedImpact,
  getActionItems,
  getHighRiskItems,
  platformSummaries,
  pressItems,
  reputationMetrics,
} from "../reputation-data";

// The Manus app's Reputation page (client/src/pages/Reputation.tsx, route "/reputation"): its inline
// crisis-alert copy, plus the roll-ups it computed from reputationData. Server-only.

export const reputationCrisis = {
  title: "SCCT Crisis Classification: Intentional Cluster — REBUILD Strategy Required",
  bodyStart:
    "The Epstein files association has been classified under Coombs' Situational Crisis Communication Theory (2007) as an",
  cluster: "Intentional Cluster",
  bodyMiddle: "crisis with",
  attribution: "high attribution",
  bodyEnd:
    ". This is the most severe classification, requiring full REBUILD response strategies including corrective action, compensation, and full apology.",
  threat: "Reputational Threat: SEVERE",
  history: "Crisis History: YES (amplifies threat)",
};

export const reputationView = {
  metrics: reputationMetrics,
  platforms: platformSummaries,
  pressItems,
  weightedImpact: calculateWeightedImpact(pressItems),
  actionItems: getActionItems(),
  highRiskItems: getHighRiskItems(),
};
