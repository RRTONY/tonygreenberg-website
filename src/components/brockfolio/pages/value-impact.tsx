import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  FileText,
  Minus,
  PiggyBank,
  Shield,
  Target,
  TrendingDown,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  contractTerminations,
  savingsRecords,
  terminationSummary,
  valueImpactCategoryData,
  valueImpactChartData,
  valueImpactFeeLabel,
  valueImpactHero,
  valueImpactPeriods,
  valueImpactRecurringCount,
  valueImpactSummary,
  valueImpactVerified,
  valueImpactWinLoss,
} from "@/lib/content/brockfolio/pages/value-impact";
import { Badge, Card } from "../ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";
import {
  AllocationChart,
  CumulativeSavingsChart,
  PortfolioValueChart,
  SavingsByCategoryChart,
  SpendChart,
  WinRateChart,
} from "./value-impact-client";

// The Manus app's Value Impact page (client/src/pages/ValueImpact.tsx, route "/value-impact") as a
// Server Component: tabs are Radix Tabs around server-rendered panels; only the six recharts charts
// are client islands (value-impact-client.tsx), fed rows as props after the gate.
// framer-motion mount fades → tw-animate classes. Phone fixes (CONTRIBUTING rule 20): the app's fixed
// 4- and 5-column hero / win-loss / metric grids and the five-tab bar overflowed at 375px; they stack or
// wrap on small screens and keep the app's columns from lg up. The app's "Pricing Model" tab had no
// panel (clicking it showed nothing); kept as it was. "executive-card" had no CSS, so it's dropped.

export const formatCurrency = (value: number) => {
  if (Math.abs(value) >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value.toLocaleString()}`;
};

export const formatPercent = (value: number) => `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;

export function ChangeIndicator({ value, percent }: { value: number; percent: number }) {
  const up = value >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <div className={cn("inline-flex items-center gap-1 rounded-full px-2 py-1", up ? "bg-emerald-50" : "bg-rose-50")}>
      <Icon aria-hidden="true" className={cn("size-4", up ? "text-emerald-600" : "text-rose-600")} />
      <span className={cn("text-sm font-semibold", up ? "text-emerald-600" : "text-rose-600")}>
        {formatCurrency(Math.abs(value))} ({formatPercent(percent)})
      </span>
    </div>
  );
}

const STATUS_COLORS: Record<string, string> = {
  Verified: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Realized: "bg-teal-100 text-teal-700 border-teal-200",
  Projected: "bg-amber-100 text-amber-700 border-amber-200",
  Terminated: "bg-emerald-100 text-emerald-700 border-emerald-200",
  "In Negotiation": "bg-amber-100 text-amber-700 border-amber-200",
  Pending: "bg-muted text-muted-foreground border-muted",
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge className={STATUS_COLORS[status] ?? "bg-muted text-muted-foreground"}>{status}</Badge>;
}

const ATTRIBUTION_COLORS: Record<string, string> = {
  Ramprate: "bg-teal-600 text-white",
  Internal: "bg-slate-600 text-white",
  "External Advisor": "bg-purple-100 text-purple-700",
  "Market Conditions": "bg-blue-100 text-blue-700",
};

export function AttributionBadge({ attribution }: { attribution: string }) {
  return <Badge className={ATTRIBUTION_COLORS[attribution] ?? "bg-muted text-muted-foreground"}>{attribution}</Badge>;
}

const PERIOD_ICONS: Record<(typeof valueImpactPeriods)[number]["icon"], LucideIcon> = {
  calendar: Calendar,
  bar: BarChart3,
  trend: TrendingUp,
};

const TH = "px-4 py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase";

function SmallStat({ icon: Icon, iconClass, label, labelClass, children, note, noteClass, className }: {
  icon: LucideIcon;
  iconClass: string;
  label: string;
  labelClass?: string;
  children: ReactNode;
  note: string;
  noteClass?: string;
  className?: string;
}) {
  return (
    <Card className={cn("gap-0 p-5", className)}>
      <div className="mb-3 flex items-center gap-2">
        <Icon aria-hidden="true" className={cn("size-5", iconClass)} />
        <span className={cn("text-sm font-medium", labelClass ?? "text-muted-foreground")}>{label}</span>
      </div>
      {children}
      <p className={cn("mt-1 text-xs", noteClass ?? "text-muted-foreground")}>{note}</p>
    </Card>
  );
}

const WIN_LOSS = [
  { key: "wins", icon: CheckCircle2, box: "bg-emerald-50 border-emerald-200", iconC: "text-emerald-600", big: "text-emerald-700", label: "Total Wins", labelC: "text-emerald-600", note: "Optimizations realized", noteC: "text-emerald-500" },
  { key: "losses", icon: Minus, box: "bg-rose-50 border-rose-200", iconC: "text-rose-500", big: "text-rose-600", label: "Total Losses", labelC: "text-rose-600", note: "Missed or declined", noteC: "text-rose-500" },
  { key: "ratio", icon: BarChart3, box: "bg-amber-50 border-amber-200", iconC: "text-amber-600", big: "text-amber-700", label: "Win/Loss Ratio", labelC: "text-amber-600", note: "Current period", noteC: "text-amber-500" },
  { key: "winValue", icon: DollarSign, box: "bg-teal-50 border-teal-200", iconC: "text-teal-600", big: "text-teal-700", label: "Win Value", labelC: "text-teal-600", note: "Total captured", noteC: "text-teal-500" },
  { key: "missedValue", icon: TrendingDown, box: "bg-slate-50 border-slate-200", iconC: "text-slate-500", big: "text-slate-600", label: "Missed Value", labelC: "text-slate-600", note: "Opportunities lost", noteC: "text-slate-500" },
] as const;

export function ValueImpactPage() {
  const s = valueImpactSummary;
  const h = valueImpactHero;
  const w = valueImpactWinLoss;

  return (
    <div className="space-y-8">
      <div className="animate-in duration-500 fade-in slide-in-from-top-5">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Value Impact Dashboard</h1>
        <p className="mt-1 font-sans text-muted-foreground">Savings tracking, baseline proof points, and Ramprate attribution</p>
      </div>

      {/* Hero values */}
      <div className="animate-in delay-50 duration-600 fill-mode-both fade-in zoom-in-98">
        <Card className="gap-0 border-0 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-6 shadow-2xl md:p-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center lg:border-r lg:border-slate-700 lg:pr-8">
              <p className="mb-2 text-sm tracking-widest text-slate-400 uppercase">Portfolio Value</p>
              <p className="font-serif text-5xl font-bold text-white">{h.portfolioValue}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center text-sm font-medium text-emerald-400">
                  <TrendingUp aria-hidden="true" className="mr-1 size-4" />
                  {h.gain}
                </span>
                <span className="text-slate-500">|</span>
                <span className="text-sm text-slate-400">{h.basis}</span>
              </div>
            </div>

            <div className="text-center lg:border-r lg:border-slate-700 lg:pr-8">
              <p className="mb-2 text-sm tracking-widest text-slate-400 uppercase">Value Shift</p>
              <p className="font-serif text-5xl font-bold text-emerald-400">{h.valueShift}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <span className="text-sm text-slate-400">Since inception</span>
                <span className="text-slate-500">|</span>
                <span className="text-sm font-medium text-amber-400">{h.valueShiftYtd}</span>
              </div>
            </div>

            <div className="text-center lg:border-r lg:border-slate-700 lg:pr-8">
              <p className="mb-2 text-sm tracking-widest text-slate-400 uppercase">Days to Optimization</p>
              <p className="font-serif text-5xl font-bold text-amber-400">{h.daysToOptimization}</p>
              <div className="mt-3">
                <div className="h-2 w-full rounded-full bg-slate-700">
                  <div className="h-2 rounded-full bg-linear-to-r from-amber-500 to-emerald-500" style={{ width: `${h.optimizationPercent}%` }} />
                </div>
                <p className="mt-2 text-sm text-slate-400">{h.optimizationPercent}% of optimizations realized</p>
              </div>
            </div>

            <div className="text-center">
              <p className="mb-2 text-sm tracking-widest text-slate-400 uppercase">Beyond Baseline</p>
              <p className="font-serif text-5xl font-bold text-teal-400">{h.beyondBaseline}</p>
              <div className="mt-3 space-y-1">
                {h.beyondRows.map((r) => (
                  <div key={r.label} className="flex justify-between text-xs">
                    <span className="text-slate-500">{r.label}</span>
                    <span className="text-emerald-400">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Win / loss record */}
      <div className="animate-in delay-75 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
        <Card className="gap-0 p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-lg font-semibold text-foreground">Win/Loss Record</h2>
              <p className="text-sm text-muted-foreground">Optimization outcomes and success rate over time</p>
            </div>
            <Badge className="bg-emerald-100 px-4 py-1 text-lg text-emerald-700">{w.winRate}</Badge>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {WIN_LOSS.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.key} className={cn("rounded-xl border p-4 text-center", c.box)}>
                  <Icon aria-hidden="true" className={cn("mx-auto mb-2 size-8", c.iconC)} />
                  <p className={cn("font-serif text-4xl font-bold", c.big)}>{w[c.key]}</p>
                  <p className={cn("text-sm font-medium", c.labelC)}>{c.label}</p>
                  <p className={cn("mt-1 text-xs", c.noteC)}>{c.note}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 border-t border-border pt-6">
            <h3 className="mb-4 text-sm font-semibold text-foreground">Win Rate Trend (24 Months)</h3>
            <div className="h-32">
              <WinRateChart data={w.trend} />
            </div>
          </div>
        </Card>
      </div>

      {/* Hero metrics */}
      <div className="grid animate-in grid-cols-1 gap-4 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="gap-0 border-emerald-200 bg-linear-to-br from-emerald-50 to-teal-50 p-6">
          <div className="mb-2 flex items-center justify-between">
            <PiggyBank aria-hidden="true" className="size-6 text-emerald-600" />
            <Badge className="bg-emerald-600 text-white">Verified</Badge>
          </div>
          <p className="font-serif text-4xl font-bold text-emerald-700">{formatCurrency(s.totalSavingsRealized)}</p>
          <p className="mt-1 text-sm font-medium text-emerald-600">Total Savings Realized</p>
          <div className="mt-3 border-t border-emerald-200 pt-3">
            <p className="text-xs text-emerald-600">+ {formatCurrency(s.totalSavingsProjected)} projected</p>
          </div>
        </Card>

        <Card className="gap-0 p-6">
          <div className="mb-2 flex items-center justify-between">
            <Target aria-hidden="true" className="size-6 text-teal-500" />
            <span className="text-xs text-muted-foreground">Net Benefit</span>
          </div>
          <p className="font-serif text-3xl font-bold text-foreground">{formatCurrency(s.netSavingsToSIE)}</p>
          <p className="mt-1 text-sm text-muted-foreground">Net Savings to SIE</p>
          <div className="mt-3 border-t border-border pt-3">
            <p className="text-xs text-muted-foreground">After Ramprate allocation</p>
          </div>
        </Card>

        <Card className="gap-0 border-teal-200 bg-linear-to-br from-teal-50 to-cyan-50 p-6">
          <div className="mb-2 flex items-center justify-between">
            <Award aria-hidden="true" className="size-6 text-teal-600" />
            <Badge className="bg-teal-600 text-white">Ramprate</Badge>
          </div>
          <p className="font-serif text-3xl font-bold text-teal-700">{formatCurrency(s.totalRamprateAllocation)}</p>
          <p className="mt-1 text-sm text-teal-600">Ramprate Allocation</p>
          <div className="mt-3 border-t border-teal-200 pt-3">
            <p className="text-xs text-teal-600">{s.ramprateROI.toFixed(1)}x ROI on fees</p>
          </div>
        </Card>

        <Card className="gap-0 p-6">
          <div className="mb-2 flex items-center justify-between">
            <Zap aria-hidden="true" className="size-6 text-amber-500" />
            <span className="text-xs text-muted-foreground">Recurring</span>
          </div>
          <p className="font-serif text-3xl font-bold text-foreground">{formatCurrency(s.annualizedRecurringSavings)}</p>
          <p className="mt-1 text-sm text-muted-foreground">Annual Recurring Savings</p>
          <div className="mt-3 border-t border-border pt-3">
            <p className="text-xs text-muted-foreground">From {valueImpactRecurringCount} recurring optimizations</p>
          </div>
        </Card>
      </div>

      {/* Period changes */}
      <div className="grid animate-in grid-cols-1 gap-4 delay-200 duration-500 fill-mode-both fade-in slide-in-from-bottom-5 md:grid-cols-3">
        {valueImpactPeriods.map((p) => {
          const Icon = PERIOD_ICONS[p.icon];
          return (
            <Card key={p.label} className="gap-0 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{p.label}</span>
                <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
              </div>
              <div>
                <ChangeIndicator value={p.value} percent={p.percent} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{p.range}</p>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="savings" className="space-y-6">
        <TabsList className="h-auto flex-wrap bg-muted/50 p-1">
          <TabsTrigger value="savings" className="font-sans">Savings Detail</TabsTrigger>
          <TabsTrigger value="baseline" className="font-sans">Baseline Proof Points</TabsTrigger>
          <TabsTrigger value="contracts" className="font-sans">Contract Terminations</TabsTrigger>
          <TabsTrigger value="trends" className="font-sans">2-Year Trends</TabsTrigger>
          <TabsTrigger value="pricing" className="font-sans">Pricing Model</TabsTrigger>
        </TabsList>

        {/* Savings detail */}
        <TabsContent value="savings" className="space-y-6">
          <Card className="animate-in gap-0 p-6 duration-500 fade-in slide-in-from-bottom-5">
            <h2 className="mb-4 font-serif text-lg font-semibold text-foreground">Cumulative Savings Over Time</h2>
            <div className="h-80">
              <CumulativeSavingsChart data={valueImpactChartData} />
            </div>
          </Card>

          <Card className="animate-in gap-0 p-6 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
            <h2 className="mb-4 font-serif text-lg font-semibold text-foreground">Savings by Category</h2>
            <div className="h-64">
              <SavingsByCategoryChart data={valueImpactCategoryData} />
            </div>
          </Card>

          <Card className="animate-in gap-0 overflow-hidden py-0 delay-200 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
            <div className="border-b border-border p-6">
              <h2 className="font-serif text-lg font-semibold text-foreground">Savings Records</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/30">
                  <tr>
                    <th className={cn(TH, "text-left")}>Date</th>
                    <th className={cn(TH, "text-left")}>Description</th>
                    <th className={cn(TH, "text-left")}>Category</th>
                    <th className={cn(TH, "text-right")}>Savings</th>
                    <th className={cn(TH, "text-center")}>Attribution</th>
                    <th className={cn(TH, "text-right")}>Ramprate Fee</th>
                    <th className={cn(TH, "text-right")}>Net to SIE</th>
                    <th className={cn(TH, "text-center")}>Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {savingsRecords.map((record) => (
                    <tr key={record.id} className="transition-colors hover:bg-muted/20">
                      <td className="px-4 py-3">
                        <span className="text-sm whitespace-nowrap text-muted-foreground">{record.date}</span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="max-w-xs min-w-48 text-sm font-medium text-foreground">{record.description}</p>
                        {record.recurring && (
                          <Badge variant="outline" className="mt-1 text-xs">
                            Recurring
                          </Badge>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="text-xs">
                          {record.category}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm font-bold text-emerald-600">{formatCurrency(record.savingsAmount)}</span>
                        <p className="text-xs text-muted-foreground">{record.savingsPercent.toFixed(0)}% saved</p>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <AttributionBadge attribution={record.attributedTo} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm text-muted-foreground">{formatCurrency(record.ramprateFeeDollars)}</span>
                        <p className="text-xs text-muted-foreground">{record.ramprateFeePercent}%</p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm font-bold text-foreground">{formatCurrency(record.netSavingsToSIE)}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <StatusBadge status={record.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-muted/50">
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-right font-semibold text-foreground">
                      Totals:
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-lg font-bold text-emerald-600">
                        {formatCurrency(s.totalSavingsRealized + s.totalSavingsProjected)}
                      </span>
                    </td>
                    <td />
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-bold text-muted-foreground">{formatCurrency(s.totalRamprateAllocation)}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-lg font-bold text-foreground">{formatCurrency(s.netSavingsToSIE)}</span>
                    </td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Baseline proof points */}
        <TabsContent value="baseline" className="space-y-6">
          <div className="grid animate-in grid-cols-1 gap-4 duration-500 fade-in slide-in-from-bottom-5 md:grid-cols-3">
            <SmallStat icon={TrendingDown} iconClass="text-rose-500" label="Baseline Spend" note="What would have been spent">
              <p className="font-serif text-2xl font-bold text-rose-600">{formatCurrency(s.totalBaselineSpend)}</p>
            </SmallStat>
            <SmallStat icon={TrendingUp} iconClass="text-emerald-500" label="Actual Spend" note="What was actually spent">
              <p className="font-serif text-2xl font-bold text-emerald-600">{formatCurrency(Math.abs(s.totalActualSpend))}</p>
            </SmallStat>
            <SmallStat
              icon={Shield}
              iconClass="text-emerald-600"
              label="Overall Savings"
              labelClass="text-emerald-700"
              note="Reduction from baseline"
              noteClass="text-emerald-600"
              className="border-emerald-200 bg-linear-to-br from-emerald-50 to-teal-50"
            >
              <p className="font-serif text-2xl font-bold text-emerald-700">{s.overallSavingsPercent.toFixed(1)}%</p>
            </SmallStat>
          </div>

          <Card className="animate-in gap-0 overflow-hidden py-0 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
            <div className="border-b border-border p-6">
              <h2 className="font-serif text-lg font-semibold text-foreground">Baseline Proof Points</h2>
              <p className="mt-1 text-sm text-muted-foreground">Documented evidence showing savings against what would have been spent</p>
            </div>
            <div className="divide-y divide-border">
              {valueImpactVerified.map((record) => (
                <div key={record.id} className="p-6 transition-colors hover:bg-muted/20">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground">{record.description}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {record.date} • {record.category}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-emerald-600">{formatCurrency(record.savingsAmount)}</p>
                      <p className="text-sm text-muted-foreground">{record.savingsPercent.toFixed(0)}% saved</p>
                    </div>
                  </div>

                  <div className="mb-4 grid grid-cols-3 gap-4 rounded-lg bg-muted/30 p-4">
                    <div>
                      <p className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Baseline</p>
                      <p className="text-lg font-semibold text-rose-600">{formatCurrency(record.baselineAmount)}</p>
                    </div>
                    <div className="flex items-center justify-center">
                      <ArrowRight aria-hidden="true" className="size-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Actual</p>
                      <p className="text-lg font-semibold text-emerald-600">{formatCurrency(Math.abs(record.actualAmount))}</p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start gap-2">
                      <FileText aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-600" />
                      <div>
                        <p className="mb-1 text-xs font-semibold tracking-wider text-amber-700 uppercase">Proof Point</p>
                        <p className="text-sm text-amber-900">{record.proofPoint}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-4">
                      <AttributionBadge attribution={record.attributedTo} />
                      {record.recurring && (
                        <Badge variant="outline" className="text-xs">
                          Recurring: {formatCurrency(record.annualizedSavings)}/yr
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">Realized: {record.realizationDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Contract terminations */}
        <TabsContent value="contracts" className="space-y-6">
          <div className="grid animate-in grid-cols-2 gap-4 duration-500 fade-in slide-in-from-bottom-5 lg:grid-cols-4">
            <SmallStat icon={CheckCircle2} iconClass="text-emerald-500" label="Terminated" note="Contracts exited">
              <p className="font-serif text-2xl font-bold text-foreground">{terminationSummary.terminatedCount}</p>
            </SmallStat>
            <SmallStat icon={DollarSign} iconClass="text-emerald-500" label="Annual Savings" note="Per year">
              <p className="font-serif text-2xl font-bold text-emerald-600">{formatCurrency(terminationSummary.totalAnnualSavings)}</p>
            </SmallStat>
            <SmallStat icon={PiggyBank} iconClass="text-teal-500" label="Cumulative" note="Total saved to date">
              <p className="font-serif text-2xl font-bold text-teal-600">{formatCurrency(terminationSummary.totalCumulativeSavings)}</p>
            </SmallStat>
            <SmallStat icon={Clock} iconClass="text-amber-500" label="Pending" note="In negotiation">
              <p className="font-serif text-2xl font-bold text-foreground">{formatCurrency(terminationSummary.pendingAnnualSavings)}</p>
            </SmallStat>
          </div>

          <Card className="animate-in gap-0 overflow-hidden py-0 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
            <div className="border-b border-border p-6">
              <h2 className="font-serif text-lg font-semibold text-foreground">Contract Terminations</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/30">
                  <tr>
                    <th className={cn(TH, "text-left")}>Vendor</th>
                    <th className={cn(TH, "text-left")}>Contract Type</th>
                    <th className={cn(TH, "text-right")}>Original Cost</th>
                    <th className={cn(TH, "text-right")}>Replacement</th>
                    <th className={cn(TH, "text-right")}>Annual Savings</th>
                    <th className={cn(TH, "text-right")}>Cumulative</th>
                    <th className={cn(TH, "text-center")}>Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {contractTerminations.map((contract) => (
                    <tr key={contract.id} className="transition-colors hover:bg-muted/20">
                      <td className="px-4 py-3">
                        <p className="font-medium text-foreground">{contract.vendorName}</p>
                        <p className="text-xs whitespace-nowrap text-muted-foreground">Terminated: {contract.terminationDate}</p>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="text-xs">
                          {contract.contractType}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm text-rose-600">{formatCurrency(contract.originalAnnualCost)}/yr</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm text-muted-foreground">{formatCurrency(contract.replacementCost)}/yr</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm font-bold text-emerald-600">{formatCurrency(contract.annualSavings)}/yr</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm font-bold text-teal-600">{formatCurrency(contract.cumulativeSavings)}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <StatusBadge status={contract.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-muted/50">
                  <tr>
                    <td colSpan={4} className="px-4 py-3 text-right font-semibold text-foreground">
                      Totals:
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-lg font-bold text-emerald-600">{formatCurrency(terminationSummary.totalAnnualSavings)}/yr</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-lg font-bold text-teal-600">{formatCurrency(terminationSummary.totalCumulativeSavings)}</span>
                    </td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* 2-year trends */}
        <TabsContent value="trends" className="space-y-6">
          <Card className="animate-in gap-0 p-6 duration-500 fade-in slide-in-from-bottom-5">
            <h2 className="mb-4 font-serif text-lg font-semibold text-foreground">24-Month Portfolio Value</h2>
            <div className="h-80">
              <PortfolioValueChart data={valueImpactChartData} />
            </div>
          </Card>
          <Card className="animate-in gap-0 p-6 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
            <h2 className="mb-4 font-serif text-lg font-semibold text-foreground">Baseline vs Actual Spend (Monthly)</h2>
            <div className="h-80">
              <SpendChart data={valueImpactChartData} />
            </div>
          </Card>
          <Card className="animate-in gap-0 p-6 delay-200 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
            <h2 className="mb-4 font-serif text-lg font-semibold text-foreground">Monthly Savings &amp; Ramprate Allocation</h2>
            <div className="h-80">
              <AllocationChart data={valueImpactChartData} feeLabel={valueImpactFeeLabel} />
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
