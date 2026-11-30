import "server-only";

// Chart data the Manus app's Analytics page (client/src/pages/Analytics.tsx, route "/analytics")
// wrote inline. Server-only like the rest of the portfolio data.

export const complianceTrend = [
  { month: "Aug", rate: 62 },
  { month: "Sep", rate: 65 },
  { month: "Oct", rate: 68 },
  { month: "Nov", rate: 72 },
  { month: "Dec", rate: 75 },
  { month: "Jan", rate: 78 },
];

export const reportSubmissions = [
  { month: "Aug", onTime: 8, late: 4, missing: 3 },
  { month: "Sep", onTime: 9, late: 3, missing: 3 },
  { month: "Oct", onTime: 10, late: 3, missing: 2 },
  { month: "Nov", onTime: 11, late: 2, missing: 2 },
  { month: "Dec", onTime: 10, late: 3, missing: 2 },
  { month: "Jan", onTime: 12, late: 2, missing: 1 },
];

export const sectorAllocation = [
  { name: "Technology", value: 35, color: "#1E3A5F" },
  { name: "Healthcare", value: 20, color: "#3B82F6" },
  { name: "Financial Services", value: 18, color: "#B8860B" },
  { name: "Real Estate", value: 12, color: "#10B981" },
  { name: "Energy", value: 10, color: "#F59E0B" },
  { name: "Other", value: 5, color: "#6B7280" },
];

export const documentStatus = [
  { type: "Contracts", current: 85, outdated: 10, missing: 5 },
  { type: "409A", current: 70, outdated: 20, missing: 10 },
  { type: "Cap Tables", current: 75, outdated: 15, missing: 10 },
  { type: "Financials", current: 80, outdated: 15, missing: 5 },
  { type: "Insurance", current: 65, outdated: 25, missing: 10 },
];
