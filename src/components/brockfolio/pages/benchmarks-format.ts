// Formatting shared by the Benchmarks page (server) and its timeframe island (client). No data here.

export const formatPercent = (value: number) => `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;

/** The app's getReturnColor: > 10 green, > 0 cyan, > -10 amber, else red. */
export const getReturnColor = (value: number) => {
  if (value > 10) return "text-emerald-400";
  if (value > 0) return "text-cyan-400";
  if (value > -10) return "text-amber-400";
  return "text-red-400";
};
