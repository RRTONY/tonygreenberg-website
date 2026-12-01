"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";
import { formatShortCurrency, formatSignedCurrency } from "./reputation-economics-format";

// The Reputation Economics page's browser pieces: its five recharts charts and the two "click a card
// to open it" selections (one action open at a time across both lists; one scenario open). Every row,
// name and figure arrives as props or server-rendered children, after the gate.

const TOOLTIP_STYLE = {
  backgroundColor: "rgba(18,18,26,0.95)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "8px",
  color: "rgba(255,255,255,0.8)",
};

const UNIVERSE_COLORS = ["#00FFD1", "#8B5CF6", "#FF6B6B", "#FBBF24", "#3B82F6", "#EC4899"];

export const legendLabel = (value: unknown) => <span className="text-[11px] text-white/60">{String(value)}</span>;
export const timeLegendLabel = (value: unknown) => (
  <span className="text-[11px] text-white/60">{value === "positive" ? "Upside Potential" : "Downside Exposure"}</span>
);
export const shortTick = (v: unknown) => formatShortCurrency(Number(v));
export const liquidityValue = (value: unknown): [string, string] => [formatSignedCurrency(Number(value)), "Liquidity Impact"];
export const revenueValue = (value: unknown): [string, string] => [formatShortCurrency(Number(value)), "Revenue Contribution"];
export const scenarioValue = (value: unknown, _name: unknown, item: { payload?: { probability?: number } }): [string, string] => [
  `${formatSignedCurrency(Number(value))} (${item.payload?.probability}% probability)`,
  "Net Liquidity",
];
export const timeValue = (value: unknown, name: unknown): [string, string] => [
  formatSignedCurrency(Number(value)),
  name === "positive" ? "Upside Potential" : "Downside Exposure",
];

type ActionBar = { name: string; fullName: string; value: number; fill: string };

export function actionBarLabel(rows: ActionBar[]) {
  return (label: unknown) => rows.find((d) => d.name === label)?.fullName ?? String(label);
}

export function ActionWaterfallChart({ data }: { data: ActionBar[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
        <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} stroke="rgba(255,255,255,0.1)" tickFormatter={shortTick} />
        <YAxis type="category" dataKey="name" tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }} stroke="rgba(255,255,255,0.1)" width={200} />
        <Tooltip contentStyle={TOOLTIP_STYLE} formatter={liquidityValue} labelFormatter={actionBarLabel(data)} />
        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
          {data.map((entry) => (
            <Cell key={entry.fullName} fill={entry.fill} fillOpacity={0.8} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function UniversePieChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={80} outerRadius={130} paddingAngle={3} dataKey="value">
          {data.map((d, index) => (
            <Cell key={d.name} fill={UNIVERSE_COLORS[index % UNIVERSE_COLORS.length]} fillOpacity={0.8} />
          ))}
        </Pie>
        <Tooltip contentStyle={TOOLTIP_STYLE} formatter={revenueValue} />
        <Legend verticalAlign="bottom" formatter={legendLabel} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function StakeholderRadarChart({ data }: { data: { stakeholder: string; positive: number; negative: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data}>
        <PolarGrid stroke="rgba(255,255,255,0.1)" />
        <PolarAngleAxis dataKey="stakeholder" tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }} />
        <PolarRadiusAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 9 }} domain={[-100, 70]} />
        <Radar name="Positive Impact" dataKey="positive" stroke="#00FFD1" fill="#00FFD1" fillOpacity={0.15} strokeWidth={2} />
        <Radar name="Negative Impact" dataKey="negative" stroke="#FF6B6B" fill="#FF6B6B" fillOpacity={0.15} strokeWidth={2} />
        <Legend formatter={legendLabel} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function ScenarioChart({ data }: { data: { name: string; value: number; probability: number; fill: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} stroke="rgba(255,255,255,0.1)" />
        <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} stroke="rgba(255,255,255,0.1)" tickFormatter={shortTick} />
        <Tooltip contentStyle={TOOLTIP_STYLE} formatter={scenarioValue} />
        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.fill} fillOpacity={0.8} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function TimeProjectionChart({ data }: { data: { timeframe: string; positive: number; negative: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="posGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00FFD1" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#00FFD1" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="negGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis dataKey="timeframe" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} stroke="rgba(255,255,255,0.1)" />
        <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} stroke="rgba(255,255,255,0.1)" tickFormatter={shortTick} />
        <Tooltip contentStyle={TOOLTIP_STYLE} formatter={timeValue} />
        <Area type="monotone" dataKey="positive" stroke="#00FFD1" strokeWidth={3} fill="url(#posGrad)" name="positive" />
        <Area type="monotone" dataKey="negative" stroke="#FF6B6B" strokeWidth={3} fill="url(#negGrad)" name="negative" />
        <Legend formatter={timeLegendLabel} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// ─── Selections ───

type SelectCtx = { selected: string | null; setSelected: (id: string | null) => void };
const ActionContext = createContext<SelectCtx>({ selected: null, setSelected: () => {} });
const ScenarioContext = createContext<SelectCtx>({ selected: null, setSelected: () => {} });

export function ActionSelectionProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<string | null>(null);
  return <ActionContext.Provider value={{ selected, setSelected }}>{children}</ActionContext.Provider>;
}

const ACTION_CARD = {
  positive: { on: "border-[#00FFD1]/50 bg-[#00FFD1]/5", off: "hover:border-[#00FFD1]/20" },
  negative: { on: "border-[#FF6B6B]/50 bg-[#FF6B6B]/5", off: "hover:border-[#FF6B6B]/20" },
};

/** An action card: click opens its details (closing any other), click again closes. */
export function SelectableActionCard({ id, polarity, children }: { id: string; polarity: "positive" | "negative"; children: ReactNode }) {
  const { selected, setSelected } = useContext(ActionContext);
  const open = selected === id;
  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      className={cn(
        "glass-card cursor-pointer p-5 transition-all hover:scale-[1.01]",
        open ? ACTION_CARD[polarity].on : ACTION_CARD[polarity].off,
      )}
      onClick={() => setSelected(open ? null : id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setSelected(open ? null : id);
        }
      }}
    >
      {children}
    </div>
  );
}

export function ActionDetails({ id, children }: { id: string; children: ReactNode }) {
  const { selected } = useContext(ActionContext);
  if (selected !== id) return null;
  return <div className="mt-4 animate-in space-y-3 border-t border-white/10 pt-4 duration-300 fade-in slide-in-from-top-2">{children}</div>;
}

export function ScenarioSelectionProvider({ initial, children }: { initial: string; children: ReactNode }) {
  const [selected, setSelected] = useState<string | null>(initial);
  return <ScenarioContext.Provider value={{ selected, setSelected }}>{children}</ScenarioContext.Provider>;
}

export function SelectableScenarioCard({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  const { selected, setSelected } = useContext(ScenarioContext);
  const open = selected === id;
  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      className={cn("glass-card cursor-pointer p-6 transition-all", open ? "border-white/20" : "hover:border-white/10", className)}
      onClick={() => setSelected(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setSelected(id);
        }
      }}
    >
      {children}
    </div>
  );
}

export function ScenarioDetails({ id, children }: { id: string; children: ReactNode }) {
  const { selected } = useContext(ScenarioContext);
  if (selected !== id) return null;
  return <div className="mt-4 animate-in border-t border-white/10 pt-4 duration-300 fade-in slide-in-from-top-2">{children}</div>;
}
