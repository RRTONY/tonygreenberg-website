import Link from "next/link";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Minus,
  Pause,
  Play,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  dailyScores,
  engagementBaseline,
  optimizationCategories,
  optimizationStatus,
  valueShiftTargets,
} from "@/lib/content/brockfolio/optimization-data";
import { bf } from "../nav";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";
import { OptimizationTrendChart } from "./optimization-client";

// The Manus app's Optimization page (client/src/pages/Optimization.tsx, route "/optimization") as a
// Server Component. Only the trend chart is a client island (optimization-client.tsx).
// framer-motion → CSS: entrances are tw-animate classes; the score ring and progress bars are drawn
// at their final length (the app grew them from zero over 1 s). The app wrapped the whole hero card
// in a link to this same page while it also held links; nested links aren't valid HTML, so the hero
// card is a plain card and its inner tiles keep their links.

export function formatOptimizationCurrency(amount: number): string {
  if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
  if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
  return `$${amount}`;
}

const STATUS: Record<string, { icon: LucideIcon; iconClass: string; pill: string }> = {
  completed: { icon: CheckCircle2, iconClass: "text-emerald-400", pill: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" },
  "in-progress": { icon: Play, iconClass: "text-cyan-400", pill: "bg-cyan-500/15 text-cyan-400 border border-cyan-500/20" },
  blocked: { icon: Pause, iconClass: "text-amber-400", pill: "bg-amber-500/15 text-amber-400 border border-amber-500/20" },
  "not-started": { icon: Clock, iconClass: "text-white/40", pill: "bg-white/5 text-white/50 border border-white/10" },
};
const STATUS_FALLBACK = { icon: AlertCircle, iconClass: "text-white/30", pill: "bg-white/5 text-white/40 border border-white/10" };

export const statusStyle = (status: string) => STATUS[status] ?? STATUS_FALLBACK;

/** The app showed ratio/efficiency/compliance targets as percentages, the rest as money. */
export function formatTargetValue(category: string, value: number): string {
  return category.includes("Ratio") || category.includes("Efficiency") || category.includes("Compliance")
    ? `${value}%`
    : formatOptimizationCurrency(value);
}

const TAB_TRIGGER = "text-white/50 data-[state=active]:bg-white/10 data-[state=active]:text-white";
const TILE = "block h-full cursor-pointer rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-cyan-500/30";

function StatTile({
  href,
  icon: Icon,
  iconClass,
  label,
  value,
  valueClass = "text-white",
  note,
}: {
  href: string;
  icon: LucideIcon;
  iconClass: string;
  label: string;
  value: string;
  valueClass?: string;
  note: string;
}) {
  return (
    <Link href={bf(href)} className={TILE}>
      <div className="mb-2 flex items-center gap-2">
        <Icon aria-hidden="true" className={cn("size-5 shrink-0", iconClass)} />
        <span className="text-sm text-white/50">{label}</span>
      </div>
      <div className={cn("font-display text-3xl font-bold", valueClass)}>{value}</div>
      <div className="mt-1 text-xs text-white/30">{note}</div>
    </Link>
  );
}

export function OptimizationPage() {
  const latestScore = dailyScores[dailyScores.length - 1];
  const s = optimizationStatus;
  const ChangeIcon = s.dailyChange > 0 ? ArrowUp : s.dailyChange < 0 ? ArrowDown : Minus;
  const changeClass = s.dailyChange > 0 ? "text-emerald-400" : s.dailyChange < 0 ? "text-rose-400" : "text-white/40";

  const components = [
    { name: "Documents", value: latestScore.documentCompliance, href: "/documents" },
    { name: "Contracts", value: latestScore.contractOptimization, href: "/documents" },
    { name: "Tax", value: latestScore.taxEfficiency, href: "/tax" },
    { name: "Vendors", value: latestScore.vendorManagement, href: "/risk" },
    { name: "Legal", value: latestScore.legalResolution, href: "/compliance" },
    { name: "Cash Flow", value: latestScore.cashFlowOptimization, href: "/portfolio" },
  ];

  const summary = [
    { value: s.categoriesComplete, label: "Completed", className: "text-emerald-400" },
    { value: s.categoriesInProgress, label: "In Progress", className: "text-cyan-400" },
    { value: s.categoriesBlocked, label: "Blocked", className: "text-amber-400" },
    { value: s.categoriesNotStarted, label: "Not Started", className: "text-white/50" },
  ];

  return (
    <div className="space-y-8">
      <div className="animate-in fade-in slide-in-from-top-5">
        <h1 className="font-display text-3xl font-bold text-white">Optimization Dashboard</h1>
        <p className="mt-2 text-white/50">
          Daily progress toward fully optimized portfolio · Engagement started {engagementBaseline.startDate}
        </p>
      </div>

      {/* Main optimization meter */}
      <div className="glass-card relative animate-in overflow-hidden p-5 delay-100 fill-mode-both fade-in slide-in-from-bottom-5 sm:p-8">
        <div className="absolute top-0 right-0 size-96 rounded-full bg-linear-to-br from-purple-500/20 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 size-64 rounded-full bg-linear-to-br from-cyan-500/15 to-transparent blur-3xl" />

        <div className="relative z-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="flex flex-col items-center justify-center lg:col-span-1">
              <div className="mb-2 text-xs tracking-[0.2em] text-white/40 uppercase">Optimization Score</div>
              <div className="relative">
                <svg className="size-48 -rotate-90" aria-hidden="true">
                  <circle cx="96" cy="96" r="88" stroke="rgba(255,255,255,0.08)" strokeWidth="12" fill="none" />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="url(#optGradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(latestScore.score / 100) * 553} 553`}
                  />
                  <defs>
                    <linearGradient id="optGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00FFD1" />
                      <stop offset="50%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#00FFD1" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-5xl font-bold text-white">{latestScore.score}</span>
                  <span className="text-sm text-white/40">/ 100</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
                <div className="flex items-center gap-1">
                  <ChangeIcon aria-hidden="true" className={cn("size-4", changeClass)} />
                  <span className="text-sm text-white/60">
                    {s.dailyChange > 0 ? "+" : ""}
                    {s.dailyChange} today
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp aria-hidden="true" className="size-4 text-emerald-400" />
                  <span className="text-sm text-white/60">+{s.monthlyChange} this month</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:col-span-2">
              <StatTile
                href="/optimization"
                icon={DollarSign}
                iconClass="text-cyan-400"
                label="Projected Savings"
                value={formatOptimizationCurrency(s.totalProjected)}
                note="Identified during indexing"
              />
              <StatTile
                href="/optimization"
                icon={CheckCircle2}
                iconClass="text-emerald-400"
                label="Realized Savings"
                value={formatOptimizationCurrency(s.totalRealized)}
                valueClass="text-emerald-400"
                note={`${s.overallPercent}% of projected`}
              />
              <StatTile
                href="/deadlines"
                icon={Calendar}
                iconClass="text-violet-400"
                label="Days to Full Optimization"
                value={String(s.daysToFullOptimization)}
                note="At current trajectory"
              />
              <StatTile
                href="/value-impact"
                icon={Zap}
                iconClass="text-amber-400"
                label="Value Shift Target"
                value={formatOptimizationCurrency(engagementBaseline.totalProjectedValueShift)}
                note={`Over ${engagementBaseline.timeToFullOptimization} months`}
              />
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="mb-4 text-sm text-white/40">Component Scores</div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {components.map((item) => (
                <Link
                  href={bf(item.href)}
                  key={item.name}
                  className="block cursor-pointer rounded-lg p-2 text-center transition-colors hover:bg-white/5"
                >
                  <div className="font-display text-2xl font-bold text-white">{item.value}%</div>
                  <div className="text-xs text-white/40">{item.name}</div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-500" style={{ width: `${item.value}%` }} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="categories" className="space-y-6">
        <div className="-mx-4 overflow-x-auto px-4">
          <TabsList className="border border-white/10 bg-white/5">
            <TabsTrigger value="categories" className={TAB_TRIGGER}>
              Optimization Categories
            </TabsTrigger>
            <TabsTrigger value="trends" className={TAB_TRIGGER}>
              Daily Trends
            </TabsTrigger>
            <TabsTrigger value="value-shift" className={TAB_TRIGGER}>
              Value Shift Targets
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="categories">
          <div className="animate-in space-y-4 fade-in">
            <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {summary.map((item) => (
                <Link
                  key={item.label}
                  href={bf("/optimization")}
                  className="glass-card block h-full cursor-pointer p-4 text-center transition-colors hover:border-cyan-500/30"
                >
                  <div className={cn("font-display text-2xl font-bold", item.className)}>{item.value}</div>
                  <div className="text-xs text-white/40">{item.label}</div>
                </Link>
              ))}
            </div>

            {optimizationCategories.map((category, index) => {
              const st = statusStyle(category.status);
              const StatusIcon = st.icon;
              return (
                <Link
                  href={bf("/optimization")}
                  key={category.id}
                  className="glass-card block animate-in cursor-pointer p-4 fill-mode-both fade-in slide-in-from-bottom-5 hover:border-cyan-500/30 sm:p-6"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <StatusIcon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", st.iconClass)} />
                      <div className="min-w-0">
                        <h3 className="font-semibold text-white">{category.name}</h3>
                        <p className="mt-1 text-sm text-white/50">{category.description}</p>
                      </div>
                    </div>
                    <span className={cn("rounded-full px-3 py-1 text-xs font-medium", st.pill)}>{category.status.replace("-", " ")}</span>
                  </div>

                  <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div>
                      <div className="text-xs tracking-wider text-white/40 uppercase">Projected</div>
                      <div className="text-lg font-bold text-white">{formatOptimizationCurrency(category.projectedSavings)}</div>
                    </div>
                    <div>
                      <div className="text-xs tracking-wider text-white/40 uppercase">Realized</div>
                      <div className="text-lg font-bold text-emerald-400">{formatOptimizationCurrency(category.realizedSavings)}</div>
                    </div>
                    <div>
                      <div className="text-xs tracking-wider text-white/40 uppercase">Progress</div>
                      <div className="text-lg font-bold text-cyan-400">{category.percentComplete}%</div>
                    </div>
                    <div>
                      <div className="text-xs tracking-wider text-white/40 uppercase">Target Date</div>
                      <div className="text-lg font-bold text-white/80">{category.targetDate || "TBD"}</div>
                    </div>
                  </div>

                  <div className="mb-3 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-500"
                      style={{ width: `${category.percentComplete}%` }}
                    />
                  </div>

                  {category.notes && (
                    <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-white/60">{category.notes}</div>
                  )}
                </Link>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="trends">
          <Link
            href={bf("/benchmarks")}
            className="glass-card block animate-in cursor-pointer p-4 fade-in hover:border-cyan-500/30 sm:p-6"
          >
            <h3 className="mb-6 font-display text-lg text-white">30-Day Optimization Trend</h3>
            <div className="h-[400px]">
              <OptimizationTrendChart data={dailyScores} />
            </div>
          </Link>
        </TabsContent>

        <TabsContent value="value-shift">
          <div className="animate-in space-y-4 fade-in">
            {valueShiftTargets.map((target) => (
              <Link
                href={bf("/value-impact")}
                key={target.category}
                className="glass-card block cursor-pointer p-4 transition-colors hover:border-cyan-500/30 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-white">{target.category}</h3>
                  <span className="font-display text-2xl font-bold text-cyan-400">{target.percentAchieved}%</span>
                </div>
                <div className="mb-4 grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs tracking-wider text-white/40 uppercase">Baseline</div>
                    <div className="text-lg font-bold text-white/70">{formatTargetValue(target.category, target.baselineValue)}</div>
                  </div>
                  <div>
                    <div className="text-xs tracking-wider text-white/40 uppercase">Current</div>
                    <div className="text-lg font-bold text-cyan-400">{formatTargetValue(target.category, target.currentValue)}</div>
                  </div>
                  <div>
                    <div className="text-xs tracking-wider text-white/40 uppercase">Target</div>
                    <div className="text-lg font-bold text-emerald-400">{formatTargetValue(target.category, target.targetValue)}</div>
                  </div>
                </div>
                <div className="relative h-4 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="absolute h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-500"
                    style={{ width: `${target.percentAchieved}%` }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
