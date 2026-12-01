import Link from "next/link";
import { Activity, AlertTriangle, BarChart3, DollarSign, Percent, Shield, Target, TrendingDown, TrendingUp, Zap, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { benchmarks, brockfolioPerformance, historicalComparison, riskMetrics, type BenchmarkData } from "@/lib/content/brockfolio/benchmark-data";
import { bf } from "../nav";
import { formatPercent, getReturnColor } from "./benchmarks-format";
import {
  Outperformance,
  TimeframeLabel,
  TimeframeProvider,
  TimeframeReturn,
  TimeframeSelector,
  type TimeframeReturns,
} from "./benchmarks-client";

// The Manus app's Benchmarks page (client/src/pages/Benchmarks.tsx, route "/benchmarks") as a Server
// Component. The timeframe buttons are the one client island (benchmarks-client.tsx): it only picks
// which of the five returns, rendered here from the server data, is shown.
// framer-motion → CSS: each card's mount entrance is a tw-animate fade + slide with the app's delays.

export const formatBenchmarkCurrency = (amount: number) => {
  if (amount >= 1000000000000) return `$${(amount / 1000000000000).toFixed(1)}T`;
  if (amount >= 1000000000) return `$${(amount / 1000000000).toFixed(1)}B`;
  if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
  if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
  return `$${amount.toLocaleString()}`;
};

const returnsOf = (b: Pick<BenchmarkData, "ytdReturn" | "oneYearReturn" | "threeYearReturn" | "fiveYearReturn" | "tenYearReturn">): TimeframeReturns => ({
  ytd: b.ytdReturn,
  oneYear: b.oneYearReturn,
  threeYear: b.threeYearReturn,
  fiveYear: b.fiveYearReturn,
  tenYear: b.tenYearReturn,
});

/** The economic indicators shown as a percentage (the rest as a one-decimal number). */
const PERCENT_INDICATORS = new Set(["inflation", "gdp", "unemployment", "fed-rate"]);

export function formatIndicator(b: Pick<BenchmarkData, "id" | "currentValue">): string {
  return PERCENT_INDICATORS.has(b.id) ? `${b.currentValue}%` : b.currentValue.toFixed(1);
}

function Section({ icon: Icon, iconClass, title, delayClass, className, children }: { icon: LucideIcon; iconClass: string; title: ReactNode; delayClass?: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("neon-card animate-in p-6 duration-500 fill-mode-both fade-in slide-in-from-bottom-5", delayClass, className)}>
      <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
        <Icon aria-hidden="true" className={cn("size-5", iconClass)} />
        {title}
      </h2>
      {children}
    </div>
  );
}

const HERO_BENCHMARKS = [
  { id: "sp500", label: "S&P 500" },
  { id: "nasdaq", label: "NASDAQ" },
  { id: "bitcoin", label: "Bitcoin" },
  { id: "gold", label: "Gold" },
];

const RISK_ROWS: { icon: LucideIcon; label: string; render: (m: (typeof riskMetrics)["brockfolio"]) => string; highlight: (b: (typeof riskMetrics)["brockfolio"]) => string; sign?: "alpha" }[] = [
  {
    icon: Activity,
    label: "Sharpe Ratio",
    render: (m) => m.sharpeRatio.toFixed(2),
    highlight: (b) => (b.sharpeRatio > riskMetrics.sp500.sharpeRatio ? "text-emerald-400" : "text-amber-400"),
  },
  {
    icon: TrendingDown,
    label: "Max Drawdown",
    render: (m) => `${m.maxDrawdown.toFixed(1)}%`,
    highlight: (b) => (b.maxDrawdown < riskMetrics.sp500.maxDrawdown ? "text-emerald-400" : "text-red-400"),
  },
  { icon: Percent, label: "Volatility", render: (m) => `${m.volatility.toFixed(1)}%`, highlight: () => "text-amber-400" },
  {
    icon: Zap,
    label: "Alpha",
    render: (m) => `${m.alpha.toFixed(1)}%`,
    highlight: (b) => (b.alpha > 0 ? "text-emerald-400" : "text-red-400"),
    sign: "alpha",
  },
  { icon: BarChart3, label: "Beta", render: (m) => m.beta.toFixed(2), highlight: () => "text-cyan-400" },
];

const CELL = "px-4 py-3 text-right";

function BenchmarkCard({ benchmark, value, card, symbolClass }: { benchmark: BenchmarkData; value: string; card: string; symbolClass: string }) {
  return (
    <Link href={bf("/benchmarks")}>
      <div className={cn("cursor-pointer rounded-xl border p-4 transition-colors hover:border-cyan-500/30", card)}>
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-foreground">{benchmark.name}</span>
          <span className={cn("text-xs", symbolClass)}>{benchmark.symbol}</span>
        </div>
        <p className="mb-1 text-2xl font-bold">{value}</p>
        <TimeframeReturn returns={returnsOf(benchmark)} className="text-sm font-medium" />
        <p className="mt-2 text-xs text-muted-foreground">{benchmark.description}</p>
      </div>
    </Link>
  );
}

export function BenchmarksPage() {
  const portfolio = returnsOf(brockfolioPerformance);
  const byId = (id: string) => benchmarks.find((b) => b.id === id);
  const marketIndices = benchmarks.filter((b) => b.category === "index");
  const cryptoBenchmarks = benchmarks.filter((b) => b.category === "crypto");
  const economicIndicators = benchmarks.filter((b) => b.category === "economic");

  return (
    <TimeframeProvider>
      <div className="space-y-6 p-6">
        <div className="mb-8 animate-in text-center duration-500 fade-in slide-in-from-top-5">
          <h1 className="mb-2 text-4xl font-bold text-foreground">
            <span className="neon-cyan">Benchmark</span> Comparison
          </h1>
          <p className="text-lg text-muted-foreground">Brockfolio vs S&amp;P 500, Bitcoin, and Economic Indicators</p>
        </div>

        <TimeframeSelector />

        <Section
          icon={Target}
          iconClass="neon-cyan"
          title={
            <>
              Portfolio vs Benchmarks (<TimeframeLabel />)
            </>
          }
        >
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            <Link href={bf("/portfolio")}>
              <div className="cursor-pointer rounded-xl border border-cyan-500/30 bg-linear-to-br from-cyan-500/20 to-violet-500/20 p-4 transition-colors hover:border-cyan-500/30">
                <p className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Brockfolio</p>
                <TimeframeReturn returns={portfolio} className="text-3xl font-bold" />
                <p className="mt-1 text-xs text-cyan-400">Your Portfolio</p>
              </div>
            </Link>
            {HERO_BENCHMARKS.map(({ id, label }) => {
              const b = byId(id);
              if (!b) return null;
              return (
                <Link key={id} href={bf("/benchmarks")}>
                  <div className="cursor-pointer rounded-xl border border-muted bg-muted/30 p-4 transition-colors hover:border-cyan-500/30">
                    <p className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">{label}</p>
                    <TimeframeReturn returns={returnsOf(b)} className="text-3xl font-bold" />
                    <Outperformance portfolio={portfolio} benchmark={returnsOf(b)} />
                  </div>
                </Link>
              );
            })}
          </div>
        </Section>

        <Link href={bf("/risk")} className="block">
          <Section icon={Shield} iconClass="neon-violet" title="Risk-Adjusted Performance" delayClass="delay-100" className="cursor-pointer transition-colors hover:border-cyan-500/30">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-muted">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Metric</th>
                    <th className="px-4 py-3 text-right font-medium text-cyan-400">Brockfolio</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">S&amp;P 500</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Bitcoin</th>
                  </tr>
                </thead>
                <tbody>
                  {RISK_ROWS.map((row, i) => {
                    const Icon = row.icon;
                    const plus = row.sign === "alpha" ? "+" : "";
                    return (
                      <tr key={row.label} className={cn(i < RISK_ROWS.length - 1 && "border-b border-muted/50")}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
                            {row.label}
                          </div>
                        </td>
                        <td className={cn(CELL, "font-bold", row.highlight(riskMetrics.brockfolio))}>
                          {plus}
                          {row.render(riskMetrics.brockfolio)}
                        </td>
                        <td className={CELL}>{row.render(riskMetrics.sp500)}</td>
                        <td className={CELL}>
                          {plus}
                          {row.render(riskMetrics.bitcoin)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Section>
        </Link>

        <Section icon={BarChart3} iconClass="neon-cyan" title="Market Indices" delayClass="delay-200">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {marketIndices.map((b) => (
              <BenchmarkCard key={b.id} benchmark={b} value={b.currentValue.toLocaleString()} card="border-muted/50 bg-muted/20" symbolClass="text-muted-foreground" />
            ))}
          </div>
        </Section>

        <Section icon={DollarSign} iconClass="text-amber-400" title="Crypto Benchmarks" delayClass="delay-300">
          <div className="grid gap-4 md:grid-cols-3">
            {cryptoBenchmarks.map((b) => (
              <BenchmarkCard
                key={b.id}
                benchmark={b}
                value={b.id === "crypto-total" ? formatBenchmarkCurrency(b.currentValue) : `$${b.currentValue.toLocaleString()}`}
                card="border-amber-500/30 bg-linear-to-br from-amber-500/10 to-orange-500/10"
                symbolClass="text-amber-400"
              />
            ))}
          </div>
        </Section>

        <Section icon={AlertTriangle} iconClass="text-rose-400" title="Economic Indicators" delayClass="delay-400">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {economicIndicators.map((indicator) => (
              <Link key={indicator.id} href={bf("/benchmarks")}>
                <div className="cursor-pointer rounded-xl border border-muted/50 bg-muted/20 p-4 transition-colors hover:border-cyan-500/30">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-foreground">{indicator.name}</span>
                    <span className="text-xs text-muted-foreground">{indicator.symbol}</span>
                  </div>
                  <p className="mb-1 text-2xl font-bold">{formatIndicator(indicator)}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{indicator.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        <Link href={bf("/benchmarks")} className="block">
          <Section icon={TrendingUp} iconClass="neon-cyan" title="Monthly Performance Comparison" delayClass="delay-500" className="cursor-pointer transition-colors hover:border-cyan-500/30">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-muted">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Month</th>
                    <th className="px-4 py-3 text-right font-medium text-cyan-400">Brockfolio</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">S&amp;P 500</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Bitcoin</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">NASDAQ</th>
                  </tr>
                </thead>
                <tbody>
                  {historicalComparison.map((row, index) => (
                    <tr key={row.period} className={cn("border-b border-muted/30", index === 0 && "bg-cyan-500/5")}>
                      <td className="px-4 py-3 font-medium">{row.period}</td>
                      <td className={cn(CELL, "font-bold", getReturnColor(row.brockfolioReturn))}>{formatPercent(row.brockfolioReturn)}</td>
                      <td className={cn(CELL, getReturnColor(row.spReturn))}>{formatPercent(row.spReturn)}</td>
                      <td className={cn(CELL, getReturnColor(row.btcReturn))}>{formatPercent(row.btcReturn)}</td>
                      <td className={cn(CELL, getReturnColor(row.nasdaqReturn))}>{formatPercent(row.nasdaqReturn)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </Link>
      </div>
    </TimeframeProvider>
  );
}
