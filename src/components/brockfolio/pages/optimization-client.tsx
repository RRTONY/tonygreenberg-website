"use client";

import { Area, AreaChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// The Optimization page's 30-day trend chart (recharts). Rows arrive as props from the server page.

type ScoreRow = { date: string; score: number; documentCompliance: number; contractOptimization: number };

/** "2025-01-02" → "01/02" (the app's x-axis labels). */
export const optimizationDateTick = (value: string) => value.split("-").slice(1).join("/");

export function OptimizationTrendChart({ data }: { data: ScoreRow[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00FFD1" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#00FFD1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis
          dataKey="date"
          tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
          tickFormatter={optimizationDateTick}
          stroke="rgba(255,255,255,0.1)"
        />
        <YAxis domain={[0, 100]} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} stroke="rgba(255,255,255,0.1)" />
        <Tooltip
          contentStyle={{
            backgroundColor: "rgba(18,18,26,0.95)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "8px",
            color: "rgba(255,255,255,0.8)",
          }}
          labelStyle={{ color: "rgba(255,255,255,0.5)" }}
        />
        <Area type="monotone" dataKey="score" stroke="#00FFD1" strokeWidth={3} fill="url(#scoreGradient)" name="Overall Score" />
        <Line type="monotone" dataKey="documentCompliance" stroke="#8B5CF6" strokeWidth={1} dot={false} name="Documents" />
        <Line type="monotone" dataKey="contractOptimization" stroke="#FF6B6B" strokeWidth={1} dot={false} name="Contracts" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
