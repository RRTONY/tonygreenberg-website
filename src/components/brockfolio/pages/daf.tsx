import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  Coins,
  DollarSign,
  FileText,
  Gift,
  Landmark,
  Pause,
  Shield,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { contributionStrategies, dafAccounts, formatCurrency, grantHistory, taxScenarios } from "@/lib/content/brockfolio/daf-data";
import { dafMonthly, dafPieData, dafTotals } from "@/lib/content/brockfolio/pages/daf";
import { Button } from "../ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";
import { BalanceTrendChart, GrantPieChart, MonthlyActivityChart } from "./daf-client";

// The Manus app's DAF Management page (client/src/pages/DAFManagement.tsx, route "/daf") as a Server
// Component: accounts, strategies, the tax comparison and grants render on the server after the gate.
// Only the three recharts charts are a client island (daf-client.tsx). The app's tRPC dafRouter was
// never called by this page (it shows dafData's built-in figures), so neither is anything here.
// framer-motion → CSS: entrances are tw-animate classes; the per-card stagger is a delay class.
// Two layout fixes for phones: the four strategy counters wrap 2 × 2 under md, and the header button
// wraps under the title instead of squeezing it. The "Tax Calculator" button did nothing in the app,
// so it does nothing here.

function StatusIcon({ status }: { status: string }) {
  switch (status) {
    case "recommended":
      return <Sparkles aria-hidden="true" className="size-4 text-cyan-400" />;
    case "in-progress":
      return <Clock aria-hidden="true" className="size-4 text-amber-400" />;
    case "completed":
      return <CheckCircle2 aria-hidden="true" className="size-4 text-emerald-400" />;
    case "deferred":
      return <Pause aria-hidden="true" className="size-4 text-white/40" />;
    default:
      return <AlertCircle aria-hidden="true" className="size-4 text-white/30" />;
  }
}

const STATUS_BADGE: Record<string, string> = {
  recommended: "bg-cyan-500/15 text-cyan-400 border-cyan-500/20",
  "in-progress": "bg-amber-500/15 text-amber-400 border-amber-500/20",
  completed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  deferred: "bg-white/5 text-white/40 border-white/10",
  active: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  scheduled: "bg-violet-500/15 text-violet-400 border-violet-500/20",
};

export function statusBadge(status: string): string {
  return cn(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
    STATUS_BADGE[status] ?? "bg-white/5 text-white/40 border-white/10",
  );
}

function AssetIcon({ type }: { type: string }) {
  switch (type) {
    case "cash":
      return <DollarSign aria-hidden="true" className="size-5 shrink-0 text-emerald-400" />;
    case "appreciated-securities":
      return <TrendingUp aria-hidden="true" className="size-5 shrink-0 text-cyan-400" />;
    case "real-estate":
      return <Building2 aria-hidden="true" className="size-5 shrink-0 text-violet-400" />;
    case "crypto":
      return <Coins aria-hidden="true" className="size-5 shrink-0 text-amber-400" />;
    case "private-stock":
      return <Landmark aria-hidden="true" className="size-5 shrink-0 text-rose-400" />;
    default:
      return <DollarSign aria-hidden="true" className="size-5 shrink-0 text-white/40" />;
  }
}

// grantCategoryColors as full class strings (the app used inline styles with `${color}20`).
const GRANT_ICON: Record<string, { box: string; icon: string }> = {
  education: { box: "bg-[#3B82F6]/12", icon: "text-[#3B82F6]" },
  healthcare: { box: "bg-[#EF4444]/12", icon: "text-[#EF4444]" },
  community: { box: "bg-[#10B981]/12", icon: "text-[#10B981]" },
  environment: { box: "bg-[#22C55E]/12", icon: "text-[#22C55E]" },
  arts: { box: "bg-[#A855F7]/12", icon: "text-[#A855F7]" },
  "disaster-relief": { box: "bg-[#F59E0B]/12", icon: "text-[#F59E0B]" },
  technology: { box: "bg-[#06B6D4]/12", icon: "text-[#06B6D4]" },
};
const GRANT_ICON_FALLBACK = { box: "bg-[#666666]/12", icon: "text-[#666666]" };

const STAGGER = ["delay-0", "delay-100", "delay-200", "delay-300", "delay-400", "delay-500", "delay-600", "delay-700"];
const STAGGER_HALF = ["delay-0", "delay-50", "delay-100", "delay-150", "delay-200", "delay-250", "delay-300", "delay-350", "delay-400", "delay-450", "delay-500"];
const enter = "animate-in fade-in slide-in-from-bottom-5 fill-mode-both duration-500";
const tabTrigger = "text-white/50 data-[state=active]:bg-white/10 data-[state=active]:text-white";

function Rule({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-emerald-400" />
      {children}
    </li>
  );
}

function Row({ label, value, valueClass }: { label: string; value: string; valueClass: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-sm text-white/50">{label}</span>
      <span className={cn("text-sm font-bold", valueClass)}>{value}</span>
    </div>
  );
}

export function DafPage() {
  const scenario = taxScenarios[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="animate-in duration-500 fade-in slide-in-from-top-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-white">DAF Management</h1>
            <p className="mt-2 text-white/50">Donor-Advised Fund tax reduction and charitable giving optimization</p>
          </div>
          <Button type="button" className="bg-linear-to-r from-cyan-500 to-violet-500 text-white hover:from-cyan-400 hover:to-violet-400">
            <Calculator aria-hidden="true" className="mr-2 size-4" />
            Tax Calculator
          </Button>
        </div>
      </div>

      {/* Hero stats */}
      <div className={cn("glass-card relative overflow-hidden p-8 delay-100", enter)}>
        <div className="absolute top-0 right-0 size-96 rounded-full bg-linear-to-br from-emerald-500/15 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 size-64 rounded-full bg-linear-to-br from-violet-500/10 to-transparent blur-3xl" />
        <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <DollarSign aria-hidden="true" className="size-5 text-emerald-400" />
              <span className="text-sm text-white/50">Total DAF Balance</span>
            </div>
            <div className="font-display text-4xl font-bold text-white">{formatCurrency(dafTotals.balance)}</div>
            <div className="mt-1 text-xs text-white/30">Across {dafAccounts.length} accounts</div>
          </div>
          <div>
            <div className="mb-2 flex items-center gap-2">
              <ArrowUpRight aria-hidden="true" className="size-5 text-cyan-400" />
              <span className="text-sm text-white/50">YTD Contributions</span>
            </div>
            <div className="font-display text-4xl font-bold text-cyan-400">{formatCurrency(dafTotals.ytdContributions)}</div>
            <div className="mt-1 text-xs text-white/30">Tax-deductible giving</div>
          </div>
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Gift aria-hidden="true" className="size-5 text-violet-400" />
              <span className="text-sm text-white/50">YTD Grants</span>
            </div>
            <div className="font-display text-4xl font-bold text-violet-400">{formatCurrency(dafTotals.ytdGrants)}</div>
            <div className="mt-1 text-xs text-white/30">Distributed to charities</div>
          </div>
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Shield aria-hidden="true" className="size-5 text-amber-400" />
              <span className="text-sm text-white/50">Est. Tax Savings</span>
            </div>
            <div className="font-display text-4xl font-bold text-amber-400">{formatCurrency(dafTotals.estimatedSavings)}</div>
            <div className="mt-1 text-xs text-white/30">From all strategies</div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="accounts" className="space-y-6">
        <div className="max-w-full overflow-x-auto">
          <TabsList className="border border-white/10 bg-white/5">
            <TabsTrigger value="accounts" className={tabTrigger}>
              DAF Accounts
            </TabsTrigger>
            <TabsTrigger value="strategies" className={tabTrigger}>
              Tax Strategies
            </TabsTrigger>
            <TabsTrigger value="tax-impact" className={tabTrigger}>
              Tax Impact
            </TabsTrigger>
            <TabsTrigger value="grants" className={tabTrigger}>
              Grant History
            </TabsTrigger>
            <TabsTrigger value="trends" className={tabTrigger}>
              Balance Trends
            </TabsTrigger>
          </TabsList>
        </div>

        {/* DAF accounts */}
        <TabsContent value="accounts">
          <div className="animate-in space-y-4 fade-in">
            {dafAccounts.map((account, index) => (
              <div key={account.id} className={cn("glass-card p-6", enter, STAGGER[index % STAGGER.length])}>
                <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-white">{account.name}</h3>
                      <span className={statusBadge(account.status)}>{account.status}</span>
                    </div>
                    <p className="text-sm text-white/40">
                      {account.custodian} · {account.accountNumber} · Since {account.createdDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-2xl font-bold text-white">{formatCurrency(account.currentBalance)}</div>
                    <div className="text-xs text-white/30">Current Balance</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="mb-1 text-xs text-white/40">Total Contributed</div>
                    <div className="text-lg font-bold text-white">{formatCurrency(account.totalContributed)}</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="mb-1 text-xs text-white/40">Total Granted</div>
                    <div className="text-lg font-bold text-violet-400">{formatCurrency(account.totalGranted)}</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="mb-1 text-xs text-white/40">Investment Growth</div>
                    <div className="text-lg font-bold text-emerald-400">{formatCurrency(account.investmentGrowth)}</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="mb-1 text-xs text-white/40">YTD Contributions</div>
                    <div className="text-lg font-bold text-cyan-400">{formatCurrency(account.yearToDateContributions)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Tax strategies */}
        <TabsContent value="strategies">
          <div className="animate-in space-y-4 fade-in">
            <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {(["recommended", "in-progress", "completed", "deferred"] as const).map((status) => {
                const matching = contributionStrategies.filter((s) => s.status === status);
                const total = matching.reduce((sum, s) => sum + s.estimatedTaxSavings, 0);
                return (
                  <div key={status} className="glass-card p-4 text-center">
                    <div className="font-display text-2xl font-bold text-white">{matching.length}</div>
                    <div className="text-xs text-white/40 capitalize">{status.replace("-", " ")}</div>
                    <div className="mt-1 text-sm font-bold text-cyan-400">{formatCurrency(total)}</div>
                  </div>
                );
              })}
            </div>

            {contributionStrategies.map((strategy, index) => (
              <div key={strategy.id} className={cn("glass-card p-6", enter, STAGGER_HALF[index % STAGGER_HALF.length])}>
                <div className="mb-4 flex items-start gap-3">
                  <AssetIcon type={strategy.assetType} />
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap items-center gap-3">
                      <h3 className="font-semibold text-white">{strategy.name}</h3>
                      <span className={statusBadge(strategy.status)}>
                        <StatusIcon status={strategy.status} />
                        <span className="ml-1 capitalize">{strategy.status.replace("-", " ")}</span>
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-white/50">{strategy.description}</p>
                  </div>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-5">
                  <div>
                    <div className="text-xs tracking-wider text-white/40 uppercase">Est. Contribution</div>
                    <div className="text-lg font-bold text-white">{formatCurrency(strategy.estimatedContribution)}</div>
                  </div>
                  <div>
                    <div className="text-xs tracking-wider text-white/40 uppercase">Tax Savings</div>
                    <div className="text-lg font-bold text-emerald-400">{formatCurrency(strategy.estimatedTaxSavings)}</div>
                  </div>
                  <div>
                    <div className="text-xs tracking-wider text-white/40 uppercase">Max AGI Deduction</div>
                    <div className="text-lg font-bold text-cyan-400">{strategy.maxAGIDeduction}%</div>
                  </div>
                  <div>
                    <div className="text-xs tracking-wider text-white/40 uppercase">Cap Gains Avoided</div>
                    <div className="text-lg font-bold text-white">
                      {strategy.capitalGainsSaved ? <span className="text-emerald-400">Yes</span> : <span className="text-white/40">No</span>}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs tracking-wider text-white/40 uppercase">Complexity</div>
                    <div className="text-lg font-bold text-white capitalize">{strategy.complexity}</div>
                  </div>
                </div>

                <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-white/60">
                  <span className="mr-2 text-xs tracking-wider text-white/40 uppercase">Notes:</span>
                  {strategy.notes}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Tax impact */}
        <TabsContent value="tax-impact">
          <div className="animate-in space-y-6 fade-in">
            <div className="glass-card p-8">
              <h3 className="mb-6 font-display text-xl font-bold text-white">{scenario.label} — Tax Impact Comparison</h3>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <TrendingDown aria-hidden="true" className="size-5 text-rose-400" />
                    <h4 className="font-semibold text-rose-400">Without DAF Strategy</h4>
                  </div>
                  <div className="space-y-3">
                    <Row label="Estimated AGI" value={formatCurrency(scenario.estimatedAGI)} valueClass="text-white" />
                    <Row label="Federal Tax" value={formatCurrency(scenario.withoutDAF.federalTax)} valueClass="text-rose-400" />
                    <Row label="Capital Gains Tax" value={formatCurrency(scenario.withoutDAF.capitalGainsTax)} valueClass="text-rose-400" />
                    <Row label="NIIT (3.8%)" value={formatCurrency(scenario.withoutDAF.niitTax)} valueClass="text-rose-400" />
                    <div className="flex justify-between border-t border-rose-500/20 pt-3">
                      <span className="text-sm font-semibold text-white">Total Tax</span>
                      <span className="text-lg font-bold text-rose-400">{formatCurrency(scenario.withoutDAF.totalTax)}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <TrendingUp aria-hidden="true" className="size-5 text-emerald-400" />
                    <h4 className="font-semibold text-emerald-400">With DAF Strategy</h4>
                  </div>
                  <div className="space-y-3">
                    <Row label="DAF Contribution" value={`-${formatCurrency(scenario.withDAF.dafContribution)}`} valueClass="text-cyan-400" />
                    <Row label="Federal Tax" value={formatCurrency(scenario.withDAF.federalTax)} valueClass="text-emerald-400" />
                    <Row label="Capital Gains Tax" value={formatCurrency(scenario.withDAF.capitalGainsTax)} valueClass="text-emerald-400" />
                    <Row label="NIIT (3.8%)" value={formatCurrency(scenario.withDAF.niitTax)} valueClass="text-emerald-400" />
                    <div className="flex justify-between border-t border-emerald-500/20 pt-3">
                      <span className="text-sm font-semibold text-white">Total Tax</span>
                      <span className="text-lg font-bold text-emerald-400">{formatCurrency(scenario.withDAF.totalTax)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-cyan-500/20 bg-linear-to-br from-cyan-500/10 to-violet-500/10 p-6 text-center">
                  <Shield aria-hidden="true" className="mb-4 size-12 text-cyan-400" />
                  <div className="mb-2 text-xs tracking-wider text-white/40 uppercase">Total Tax Savings</div>
                  <div className="mb-2 font-display text-5xl font-bold text-white">{formatCurrency(scenario.savings)}</div>
                  <div className="text-sm text-cyan-400">{scenario.effectiveRateReduction}% effective rate reduction</div>
                  <div className="mt-4 text-xs leading-relaxed text-white/30">
                    By contributing appreciated assets to DAF, you eliminate capital gains tax and reduce taxable income simultaneously.
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-white">
                <FileText aria-hidden="true" className="size-5 text-cyan-400" />
                DAF Tax Deduction Rules (2026)
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                  <h4 className="mb-2 text-sm font-semibold text-white">Cash Contributions</h4>
                  <ul className="space-y-2 text-sm text-white/60">
                    <Rule>Deductible up to 60% of AGI</Rule>
                    <Rule>5-year carryforward for excess</Rule>
                    <Rule>Immediate deduction upon contribution</Rule>
                  </ul>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                  <h4 className="mb-2 text-sm font-semibold text-white">Appreciated Assets</h4>
                  <ul className="space-y-2 text-sm text-white/60">
                    <Rule>Deductible up to 30% of AGI (FMV)</Rule>
                    <Rule>Zero capital gains tax on transfer</Rule>
                    <Rule>Must be held 12+ months (long-term)</Rule>
                    <Rule>Qualified appraisal required for gifts over $5K</Rule>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Grant history */}
        <TabsContent value="grants">
          <div className="animate-in space-y-6 fade-in">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="space-y-3 lg:col-span-2">
                {grantHistory.map((grant, index) => {
                  const tone = GRANT_ICON[grant.category] ?? GRANT_ICON_FALLBACK;
                  return (
                    <div
                      key={grant.id}
                      className={cn(
                        "glass-card flex animate-in items-center gap-4 p-4 duration-500 fill-mode-both fade-in slide-in-from-left-5",
                        STAGGER_HALF[index % STAGGER_HALF.length],
                      )}
                    >
                      <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", tone.box)}>
                        <Gift aria-hidden="true" className={cn("size-5", tone.icon)} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-0.5 flex items-center gap-2">
                          <h4 className="truncate text-sm font-semibold text-white">{grant.recipientName}</h4>
                          <span className={statusBadge(grant.status)}>{grant.status}</span>
                        </div>
                        <p className="truncate text-xs text-white/40">{grant.notes}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-lg font-bold text-white">{formatCurrency(grant.amount)}</div>
                        <div className="text-xs text-white/30">{grant.date}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="glass-card p-6">
                <h3 className="mb-4 font-semibold text-white">Grant Distribution</h3>
                <div className="h-[300px]">
                  <GrantPieChart data={dafPieData} />
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Balance trends */}
        <TabsContent value="trends">
          <div className="animate-in space-y-6 fade-in">
            <div className="glass-card p-6">
              <h3 className="mb-6 font-display text-lg text-white">DAF Balance Trend (9 Months)</h3>
              <div className="h-[400px]">
                <BalanceTrendChart data={dafMonthly} />
              </div>
            </div>
            <div className="glass-card p-6">
              <h3 className="mb-6 font-display text-lg text-white">Monthly Activity</h3>
              <div className="h-[300px]">
                <MonthlyActivityChart data={dafMonthly} />
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
