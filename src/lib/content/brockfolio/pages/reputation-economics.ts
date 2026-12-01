import "server-only";
import {
  computeReputationEconomics,
  engagementUniverse,
  liquidityScenarios,
  negativeActions,
  positiveActions,
} from "../reputation-economics";

// Chart rows and figures the Manus app's Reputation Economics page (client/src/pages/ReputationEconomics.tsx)
// built inline from its data file, plus the stakeholder radar values it wrote by hand. Server-only.

export const repEconMetrics = computeReputationEconomics();

const shortName = (name: string) => (name.length > 25 ? `${name.slice(0, 25)}…` : name);

/** Liquidity waterfall: every action's likely-case impact, biggest inflow first. */
export const repEconActionBars = [
  ...positiveActions.map((a) => ({ name: shortName(a.name), fullName: a.name, value: a.liquidityImpact, fill: "#00FFD1" })),
  ...negativeActions.map((a) => ({ name: shortName(a.name), fullName: a.name, value: a.liquidityImpact, fill: "#FF6B6B" })),
].sort((a, b) => b.value - a.value);

export const repEconStakeholderRadar = [
  { stakeholder: "Investors", positive: 49, negative: -59 },
  { stakeholder: "Partners", positive: 41.4, negative: -55 },
  { stakeholder: "Subscribers", positive: 37.6, negative: -36.25 },
  { stakeholder: "Media", positive: 50, negative: -63.75 },
  { stakeholder: "Regulators", positive: 30, negative: -70 },
  { stakeholder: "Community", positive: 47.5, negative: -46.67 },
];

export const repEconScenarioBars = liquidityScenarios.map((s) => ({
  name: s.name,
  value: s.netLiquidityChange,
  probability: Math.round(s.probability * 100),
  fill: s.netLiquidityChange >= 0 ? "#00FFD1" : "#FF6B6B",
}));

const sumAt = (actions: typeof positiveActions, i: number) =>
  actions.reduce((s, a) => s + (a.projections[i]?.cumulativeValue || 0), 0);

export const repEconTimeProjection = [
  { timeframe: "Now", positive: 0, negative: 0 },
  { timeframe: "30 Days", positive: sumAt(positiveActions, 1), negative: sumAt(negativeActions, 1) },
  { timeframe: "90 Days", positive: sumAt(positiveActions, 2), negative: sumAt(negativeActions, 2) },
  { timeframe: "1 Year", positive: sumAt(positiveActions, 3), negative: sumAt(negativeActions, 3) },
  { timeframe: "3 Years", positive: sumAt(positiveActions, 4), negative: sumAt(negativeActions, 4) },
];

export const repEconUniverseSlices = engagementUniverse.map((u) => ({ name: u.category, value: u.revenueContribution }));

const avgCompound = (actions: typeof positiveActions) =>
  actions.reduce((s, a) => s + (a.projections[4]?.compoundEffect || 1), 0) / actions.length;

export const repEconCompound = { positive: avgCompound(positiveActions), negative: avgCompound(negativeActions) };

/** The scenario copy's "distance between Renaissance and Cascade". */
export const repEconScenarioIntro =
  "Five possible futures. Each one a different combination of actions and inactions. The distance between Renaissance and Cascade is $323M — and it's all reputation.";

export { engagementUniverse, liquidityScenarios, negativeActions, positiveActions };
