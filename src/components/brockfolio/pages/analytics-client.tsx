"use client";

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
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// The Analytics page's four recharts charts. Rows arrive as props from the server page, after the gate.

const tooltipStyle = { backgroundColor: "#fff", border: "1px solid #E5E7EB", borderRadius: "8px" };

export const percentTick = (value: unknown) => `${value}%`;
export const complianceTip = (value: unknown): [string, string] => [`${value}%`, "Compliance Rate"];
export const allocationTip = (value: unknown): [string, string] => [`${value}%`, "Allocation"];
export const percentTip = (value: unknown): [string] => [`${value}%`];

export function ComplianceTrendChart({ data }: { data: { month: string; rate: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#1E3A5F" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#1E3A5F" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
        <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
        <YAxis stroke="#6B7280" fontSize={12} domain={[50, 100]} tickFormatter={percentTick} />
        <Tooltip contentStyle={tooltipStyle} formatter={complianceTip} />
        <Area type="monotone" dataKey="rate" stroke="#1E3A5F" strokeWidth={2} fillOpacity={1} fill="url(#colorRate)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SectorPieChart({ data }: { data: { name: string; value: number; color: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value">
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} formatter={allocationTip} />
        <Legend layout="vertical" align="right" verticalAlign="middle" iconType="circle" iconSize={8} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function ReportSubmissionsChart({ data }: { data: { month: string; onTime: number; late: number; missing: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
        <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
        <YAxis stroke="#6B7280" fontSize={12} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend iconType="circle" iconSize={8} />
        <Bar dataKey="onTime" name="On Time" fill="#10B981" radius={[4, 4, 0, 0]} />
        <Bar dataKey="late" name="Late" fill="#F59E0B" radius={[4, 4, 0, 0]} />
        <Bar dataKey="missing" name="Missing" fill="#EF4444" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DocumentStatusChart({ data }: { data: { type: string; current: number; outdated: number; missing: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
        <XAxis type="number" stroke="#6B7280" fontSize={12} domain={[0, 100]} />
        <YAxis type="category" dataKey="type" stroke="#6B7280" fontSize={12} width={80} />
        <Tooltip contentStyle={tooltipStyle} formatter={percentTip} />
        <Legend iconType="circle" iconSize={8} />
        <Bar dataKey="current" name="Current" fill="#10B981" stackId="a" />
        <Bar dataKey="outdated" name="Outdated" fill="#F59E0B" stackId="a" />
        <Bar dataKey="missing" name="Missing" fill="#EF4444" stackId="a" />
      </BarChart>
    </ResponsiveContainer>
  );
}
