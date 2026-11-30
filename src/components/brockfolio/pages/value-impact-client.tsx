"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// The Value Impact page's recharts charts. Every row arrives as a prop from the server page, after
// the gate; only axis/tooltip formatting lives here.

export type WinRatePoint = { month: string; winRate: number; wins: number; losses: number };
export type MonthRow = {
  name: string;
  portfolioValue: number;
  cumulativeSavings: number;
  savingsRealized: number;
  ramprateAllocation: number;
  baselineSpend: number;
  actualSpend: number;
};
export type CategoryRow = { category: string; amount: number };

const TOOLTIP_SMALL = { backgroundColor: "white", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "11px" };
const TOOLTIP = { ...TOOLTIP_SMALL, fontSize: "12px" };
const AXIS = { fontSize: 10 };

export const percentTick = (v: unknown) => `${v}%`;
export const kTick = (v: unknown) => `$${v}K`;
export const mTick = (v: unknown) => `$${v}M`;

export const winRateTooltip = (value: unknown, name: unknown): [string, string] => [
  name === "winRate" ? `${value}%` : String(value),
  name === "winRate" ? "Win Rate" : name === "wins" ? "Wins" : "Losses",
];
export const kTooltip =
  (label: string) =>
  (value: unknown): [string, string] => [`$${Number(value).toFixed(0)}K`, label];
export const portfolioTooltip = (value: unknown): [string, string] => [`$${Number(value).toFixed(1)}M`, "Portfolio Value"];
export const spendTooltip = (value: unknown, name: unknown): [string, string] => [
  `$${Number(value).toFixed(0)}K`,
  name === "baselineSpend" ? "Baseline" : "Actual",
];
export const allocationTooltip =
  (feeLabel: string) =>
  (value: unknown, name: unknown): [string, string] => [
    `$${Number(value).toFixed(0)}K`,
    name === "savingsRealized" ? "Savings Realized" : feeLabel,
  ];

export function WinRateChart({ data }: { data: WinRatePoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="winRateGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="month" tick={{ fontSize: 9 }} stroke="#9ca3af" />
        <YAxis tick={{ fontSize: 9 }} stroke="#9ca3af" domain={[60, 100]} tickFormatter={percentTick} />
        <Tooltip formatter={winRateTooltip} contentStyle={TOOLTIP_SMALL} />
        <Area type="monotone" dataKey="winRate" stroke="#10b981" strokeWidth={2} fill="url(#winRateGradient)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function CumulativeSavingsChart({ data }: { data: MonthRow[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="name" tick={AXIS} interval={2} stroke="#9ca3af" />
        <YAxis tick={AXIS} stroke="#9ca3af" tickFormatter={kTick} />
        <Tooltip formatter={kTooltip("Cumulative Savings")} contentStyle={TOOLTIP} />
        <Area type="monotone" dataKey="cumulativeSavings" stroke="#10b981" strokeWidth={2} fill="url(#savingsGradient)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SavingsByCategoryChart({ data }: { data: CategoryRow[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis type="number" tick={AXIS} stroke="#9ca3af" tickFormatter={kTick} />
        <YAxis type="category" dataKey="category" tick={AXIS} stroke="#9ca3af" width={120} />
        <Tooltip formatter={kTooltip("Savings")} contentStyle={TOOLTIP} />
        <Bar dataKey="amount" fill="#14b8a6" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PortfolioValueChart({ data }: { data: MonthRow[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="name" tick={AXIS} interval={2} stroke="#9ca3af" />
        <YAxis tick={AXIS} stroke="#9ca3af" tickFormatter={mTick} domain={["dataMin - 5", "dataMax + 5"]} />
        <Tooltip formatter={portfolioTooltip} contentStyle={TOOLTIP} />
        <Area type="monotone" dataKey="portfolioValue" stroke="#0d9488" strokeWidth={2} fill="url(#portfolioGradient)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SpendChart({ data }: { data: MonthRow[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="name" tick={AXIS} interval={2} stroke="#9ca3af" />
        <YAxis tick={AXIS} stroke="#9ca3af" tickFormatter={kTick} />
        <Tooltip formatter={spendTooltip} contentStyle={TOOLTIP} />
        <Legend />
        <Bar dataKey="baselineSpend" name="Baseline Spend" fill="#f87171" opacity={0.6} />
        <Bar dataKey="actualSpend" name="Actual Spend" fill="#10b981" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

/** `feeLabel` names the advisor's fee series (it comes from the server with the rows). */
export function AllocationChart({ data, feeLabel }: { data: MonthRow[]; feeLabel: string }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="name" tick={AXIS} interval={2} stroke="#9ca3af" />
        <YAxis tick={AXIS} stroke="#9ca3af" tickFormatter={kTick} />
        <Tooltip formatter={allocationTooltip(feeLabel)} contentStyle={TOOLTIP} />
        <Legend />
        <Bar dataKey="savingsRealized" name="Savings Realized" fill="#10b981" />
        <Bar dataKey="ramprateAllocation" name={feeLabel} fill="#0d9488" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
