import "server-only";
import {
  calculateTerminationSummary,
  calculateValueImpactSummary,
  contractTerminations,
  monthlyPerformance,
  portfolioSnapshots,
  savingsRecords,
} from "../wealth-data";

// Figures the Manus app's Value Impact page (client/src/pages/ValueImpact.tsx, route "/value-impact")
// wrote inline, plus the chart rows and summaries it computed from wealthData. Server-only.

export const valueImpactSummary = calculateValueImpactSummary();
export const terminationSummary = calculateTerminationSummary();
export { contractTerminations, savingsRecords };

export const valueImpactHero = {
  portfolioValue: "$118.9M",
  gain: "+24% gain",
  basis: "Basis: $96.0M",
  valueShift: "+$22.9M",
  valueShiftYtd: "+$6.1M YTD",
  daysToOptimization: "47",
  optimizationPercent: 68,
  beyondBaseline: "+76%",
  beyondRows: [
    { label: "Cost Efficiency", value: "+82%" },
    { label: "Contract Terms", value: "+71%" },
    { label: "Vendor Leverage", value: "+74%" },
  ],
};

export const valueImpactWinLoss = {
  winRate: "87% Win Rate",
  wins: "34",
  losses: "5",
  ratio: "6.8:1",
  winValue: "$3.5M",
  missedValue: "$420K",
  trend: [
    { month: "Feb 24", winRate: 72, wins: 2, losses: 1 },
    { month: "Mar 24", winRate: 75, wins: 3, losses: 1 },
    { month: "Apr 24", winRate: 78, wins: 4, losses: 1 },
    { month: "May 24", winRate: 80, wins: 4, losses: 1 },
    { month: "Jun 24", winRate: 82, wins: 5, losses: 1 },
    { month: "Jul 24", winRate: 80, wins: 4, losses: 1 },
    { month: "Aug 24", winRate: 83, wins: 5, losses: 1 },
    { month: "Sep 24", winRate: 85, wins: 6, losses: 1 },
    { month: "Oct 24", winRate: 84, wins: 5, losses: 1 },
    { month: "Nov 24", winRate: 86, wins: 6, losses: 1 },
    { month: "Dec 24", winRate: 85, wins: 6, losses: 1 },
    { month: "Jan 25", winRate: 87, wins: 7, losses: 1 },
  ],
};

const latestSnapshot = portfolioSnapshots[portfolioSnapshots.length - 1];

export const valueImpactPeriods = [
  {
    label: "Month over Month",
    icon: "calendar",
    value: valueImpactSummary.monthOverMonthChange,
    percent: valueImpactSummary.monthOverMonthPercent,
    range: "Dec 2025 → Jan 2026",
  },
  {
    label: "Quarter over Quarter",
    icon: "bar",
    value: latestSnapshot.quarterOverQuarterChange,
    percent: latestSnapshot.quarterOverQuarterPercent,
    range: "Q4 2025 → Q1 2026",
  },
  {
    label: "Year over Year",
    icon: "trend",
    value: valueImpactSummary.yearOverYearChange,
    percent: valueImpactSummary.yearOverYearPercent,
    range: "Jan 2025 → Jan 2026",
  },
] as const;

/** The advisor's fee series name in the allocation chart. */
export const valueImpactFeeLabel = "Ramprate Fee";

export const valueImpactRecurringCount = savingsRecords.filter((s) => s.recurring).length;
export const valueImpactVerified = savingsRecords.filter((r) => r.status === "Verified");

/** Monthly rows in $M (portfolio value) and $K (everything else), as the app charted them. */
export const valueImpactChartData = monthlyPerformance.map((m) => ({
  name: `${m.month} ${m.year}`,
  portfolioValue: m.portfolioValue / 1000000,
  cumulativeSavings: m.cumulativeSavings / 1000,
  savingsRealized: m.savingsRealized / 1000,
  ramprateAllocation: m.ramprateAllocation / 1000,
  baselineSpend: m.baselineSpend / 1000,
  actualSpend: m.actualSpend / 1000,
}));

export const valueImpactCategoryData = Object.entries(valueImpactSummary.savingsByCategory).map(([category, amount]) => ({
  category: category.replace(" ", "\n"),
  amount: amount / 1000,
}));
