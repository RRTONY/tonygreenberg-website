"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { formatPercent, getReturnColor } from "./benchmarks-format";

// The Benchmarks page's one piece of state: the selected timeframe (YTD … 10 Year). The page is
// rendered on the server; these pieces only swap which of the five returns (passed in as props,
// after the gate) is shown.

export type Timeframe = "ytd" | "oneYear" | "threeYear" | "fiveYear" | "tenYear";
export type TimeframeReturns = Record<Timeframe, number>;

export const TIMEFRAMES: { id: Timeframe; label: string }[] = [
  { id: "ytd", label: "YTD" },
  { id: "oneYear", label: "1 Year" },
  { id: "threeYear", label: "3 Year" },
  { id: "fiveYear", label: "5 Year" },
  { id: "tenYear", label: "10 Year" },
];

type Ctx = { timeframe: Timeframe; setTimeframe: (t: Timeframe) => void };
const TimeframeContext = createContext<Ctx>({ timeframe: "oneYear", setTimeframe: () => {} });

export function TimeframeProvider({ children }: { children: ReactNode }) {
  const [timeframe, setTimeframe] = useState<Timeframe>("oneYear");
  return <TimeframeContext.Provider value={{ timeframe, setTimeframe }}>{children}</TimeframeContext.Provider>;
}

export function TimeframeSelector() {
  const { timeframe, setTimeframe } = useContext(TimeframeContext);
  return (
    <div className="mb-6 flex flex-wrap justify-center gap-2">
      {TIMEFRAMES.map((tf) => (
        <button
          key={tf.id}
          type="button"
          aria-pressed={timeframe === tf.id}
          onClick={() => setTimeframe(tf.id)}
          className={cn(
            "rounded-lg px-4 py-2 font-medium transition-all",
            timeframe === tf.id ? "bg-linear-to-r from-cyan-600 to-violet-600 text-white" : "bg-muted/50 text-muted-foreground hover:bg-muted",
          )}
        >
          {tf.label}
        </button>
      ))}
    </div>
  );
}

export function TimeframeLabel() {
  const { timeframe } = useContext(TimeframeContext);
  return <>{TIMEFRAMES.find((t) => t.id === timeframe)?.label}</>;
}

/** The return for the selected timeframe, colored like the app's getReturnColor. */
export function TimeframeReturn({ returns, className }: { returns: TimeframeReturns; className?: string }) {
  const { timeframe } = useContext(TimeframeContext);
  const value = returns[timeframe];
  return <p className={cn(className, getReturnColor(value))}>{formatPercent(value)}</p>;
}

/** "Outperforming" / "Underperforming" for the portfolio against one benchmark, in the selected timeframe. */
export function Outperformance({ portfolio, benchmark }: { portfolio: TimeframeReturns; benchmark: TimeframeReturns }) {
  const { timeframe } = useContext(TimeframeContext);
  return (
    <p className="mt-1 text-xs text-muted-foreground">
      {portfolio[timeframe] > benchmark[timeframe] ? (
        <span className="text-emerald-400">Outperforming</span>
      ) : (
        <span className="text-red-400">Underperforming</span>
      )}
    </p>
  );
}
