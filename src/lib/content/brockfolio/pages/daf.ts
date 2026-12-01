import "server-only";
import {
  getGrantsByCategory,
  getTotalDAFBalance,
  getTotalEstimatedSavings,
  getTotalYTDContributions,
  getTotalYTDGrants,
  grantCategoryColors,
  grantCategoryLabels,
  monthlyBalances,
} from "../daf-data";

// Roll-ups the Manus app's DAF Management page (client/src/pages/DAFManagement.tsx) computed from
// dafData at render time, plus the chart rows its recharts components drew. Server-only.

export const dafTotals = {
  balance: getTotalDAFBalance(),
  ytdContributions: getTotalYTDContributions(),
  ytdGrants: getTotalYTDGrants(),
  estimatedSavings: getTotalEstimatedSavings(),
};

export const dafPieData = Object.entries(getGrantsByCategory()).map(([key, value]) => ({
  name: grantCategoryLabels[key] || key,
  value,
  color: grantCategoryColors[key] || "#666",
}));

export const dafMonthly = monthlyBalances.map(({ month, totalBalance, contributions, grants }) => ({
  month,
  totalBalance,
  contributions,
  grants,
}));
