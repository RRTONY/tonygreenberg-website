"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// The DAF page's three recharts charts. Rows arrive as props from the server page, after the gate.

/** The app's dafData formatCurrency (the data module is server-only, so the charts keep a copy). */
export function dafMoney(amount: number): string {
  if (amount >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`;
  return `$${amount.toLocaleString()}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2025-07" → "Jul '25" */
export const monthYearTick = (v: string) => {
  const [y, m] = v.split("-");
  return `${MONTHS[parseInt(m, 10) - 1]} '${y.slice(2)}`;
};
/** "2025-07" → "Jul" */
export const monthTick = (v: string) => MONTHS[parseInt(v.split("-")[1], 10) - 1];
export const moneyFormatter = (value: unknown) => dafMoney(Number(value));

const TOOLTIP = {
  backgroundColor: "rgba(18,18,26,0.95)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "8px",
  color: "rgba(255,255,255,0.8)",
};
const TICK = { fill: "rgba(255,255,255,0.4)", fontSize: 10 };

export function GrantPieChart({ data }: { data: { name: string; value: number; color: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip contentStyle={TOOLTIP} formatter={moneyFormatter} />
        <Legend wrapperStyle={{ fontSize: "11px", color: "rgba(255,255,255,0.5)" }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

type Month = { month: string; totalBalance: number; contributions: number; grants: number };

export function BalanceTrendChart({ data }: { data: Month[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00FFD1" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#00FFD1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis dataKey="month" tick={TICK} stroke="rgba(255,255,255,0.1)" tickFormatter={monthYearTick} />
        <YAxis tick={TICK} stroke="rgba(255,255,255,0.1)" tickFormatter={dafMoney} />
        <Tooltip contentStyle={TOOLTIP} formatter={moneyFormatter} />
        <Area type="monotone" dataKey="totalBalance" stroke="#00FFD1" strokeWidth={3} fill="url(#balGrad)" name="Total Balance" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function MonthlyActivityChart({ data }: { data: Month[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis dataKey="month" tick={TICK} stroke="rgba(255,255,255,0.1)" tickFormatter={monthTick} />
        <YAxis tick={TICK} stroke="rgba(255,255,255,0.1)" tickFormatter={dafMoney} />
        <Tooltip contentStyle={TOOLTIP} formatter={moneyFormatter} />
        <Bar dataKey="contributions" fill="#00FFD1" name="Contributions" radius={[4, 4, 0, 0]} />
        <Bar dataKey="grants" fill="#8B5CF6" name="Grants" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
