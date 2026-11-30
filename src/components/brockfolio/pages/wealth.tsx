import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Minus,
  PiggyBank,
  Receipt,
  Shield,
  ThumbsDown,
  ThumbsUp,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  assetClassMarkets,
  calculateCashFlowSummary,
  calculateRebalanceSummary,
  calculateTaxSummary,
  cashRequirements,
  incomeStreams,
  investmentMarketConditions,
  netWorthSummary,
  ppliPolicies,
  rebalanceRecommendations,
  staffLoans,
  taxEstimates,
  type MarketDirection,
  type MarketSentiment,
} from "@/lib/content/brockfolio/wealth-data";
import { Badge, Card } from "../ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";

// The Manus app's Wealth page (client/src/pages/Wealth.tsx, route "/wealth") as a Server Component:
// the six tabs are Radix Tabs wrapping server-rendered panels, so no figure ships as browser code.
// framer-motion mount fades → tw-animate classes. Phone fixes (CONTRIBUTING rule 20): the app's
// fixed 3/4-column stat grids and the six-tab bar overflowed at 375px; they now wrap (2 columns /
// wrapping tab bar) on small screens and keep the app's columns from md up. The app's
// "executive-card" class had no CSS, so it's dropped.

export const formatCurrency = (value: number) => {
  if (Math.abs(value) >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value.toLocaleString()}`;
};

const formatFullCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);

function DirectionIcon({ direction }: { direction: MarketDirection }) {
  if (direction === "up") return <ThumbsUp aria-label="Up" className="size-6 text-emerald-500" />;
  if (direction === "down") return <ThumbsDown aria-label="Down" className="size-6 text-rose-500" />;
  return <Minus aria-label="Neutral" className="size-6 text-amber-500" />;
}

const SENTIMENT: Record<MarketSentiment, string> = {
  Bullish: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Neutral: "bg-amber-100 text-amber-700 border-amber-200",
  Bearish: "bg-rose-100 text-rose-700 border-rose-200",
};

function SentimentBadge({ sentiment }: { sentiment: MarketSentiment }) {
  return <span className={cn("rounded-full border px-2 py-0.5 text-xs font-medium", SENTIMENT[sentiment])}>{sentiment}</span>;
}

/** -100…100 score as a bar growing left or right from the middle. */
export function MarketScoreBar({ score }: { score: number }) {
  const normalized = (score + 100) / 2;
  const color = score > 30 ? "bg-emerald-500" : score > -30 ? "bg-amber-500" : "bg-rose-500";
  return (
    <div className="relative h-2 overflow-hidden rounded-full bg-muted">
      <div className="absolute inset-0 flex">
        <div className="w-1/2 border-r border-muted-foreground/20" />
        <div className="w-1/2" />
      </div>
      <div
        className={cn("absolute h-full transition-all duration-500", color)}
        style={{ width: `${normalized}%`, left: score < 0 ? `${normalized}%` : "50%", right: score < 0 ? "50%" : "auto" }}
      />
    </div>
  );
}

function ApprovalBadge({ approved, completed }: { approved: boolean | null; completed: boolean }) {
  if (completed)
    return (
      <Badge className="border-emerald-200 bg-emerald-100 text-emerald-700">
        <CheckCircle2 aria-hidden="true" className="mr-1 size-3" />
        Completed
      </Badge>
    );
  if (approved === true)
    return (
      <Badge className="border-teal-200 bg-teal-100 text-teal-700">
        <CheckCircle2 aria-hidden="true" className="mr-1 size-3" />
        Approved
      </Badge>
    );
  if (approved === false)
    return (
      <Badge className="border-rose-200 bg-rose-100 text-rose-700">
        <XCircle aria-hidden="true" className="mr-1 size-3" />
        Declined
      </Badge>
    );
  return (
    <Badge className="border-amber-200 bg-amber-100 text-amber-700">
      <Clock aria-hidden="true" className="mr-1 size-3" />
      Pending
    </Badge>
  );
}

const scoreClass = (score: number) => (score > 0 ? "text-emerald-600" : score < 0 ? "text-rose-600" : "text-amber-600");

const PRIORITY: Record<string, string> = {
  Critical: "bg-rose-100 text-rose-700",
  High: "bg-amber-100 text-amber-700",
  Medium: "bg-teal-100 text-teal-700",
};
const RELIABILITY: Record<string, string> = {
  Guaranteed: "bg-emerald-100 text-emerald-700",
  Expected: "bg-teal-100 text-teal-700",
  Projected: "bg-amber-100 text-amber-700",
};
const RECOMMENDATION: Record<string, string> = {
  "Strong Buy": "bg-emerald-600 text-white",
  Buy: "bg-emerald-100 text-emerald-700",
  Hold: "bg-amber-100 text-amber-700",
  Sell: "bg-rose-100 text-rose-700",
};
const ACTION: Record<string, string> = {
  Buy: "bg-emerald-100 text-emerald-700",
  Add: "bg-emerald-100 text-emerald-700",
  Sell: "bg-rose-100 text-rose-700",
  Exit: "bg-rose-100 text-rose-700",
  Trim: "bg-amber-100 text-amber-700",
};
const URGENCY: Record<string, string> = {
  Immediate: "border-rose-300 text-rose-700",
  "This Quarter": "border-amber-300 text-amber-700",
};

const enter = "animate-in duration-500 fill-mode-both fade-in slide-in-from-bottom-5";
const th = "px-4 py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase";

function StatCard({ icon: Icon, iconClass, label, value, valueClass = "text-foreground", note }: {
  icon: LucideIcon;
  iconClass: string;
  label: string;
  value: ReactNode;
  valueClass?: string;
  note?: string;
}) {
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center gap-2">
        <Icon aria-hidden="true" className={cn("size-5", iconClass)} />
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
      </div>
      <p className={cn("font-serif text-2xl font-bold", valueClass)}>{value}</p>
      {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
    </Card>
  );
}

function TableCard({ title, delayClass, children }: { title: string; delayClass?: string; children: ReactNode }) {
  return (
    <div className={cn(enter, delayClass)}>
      <Card className="gap-0 overflow-hidden py-0">
        <div className="border-b border-border p-6">
          <h2 className="font-serif text-lg font-semibold text-foreground">{title}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">{children}</table>
        </div>
      </Card>
    </div>
  );
}

export function WealthPage() {
  const taxSummary = calculateTaxSummary();
  const cashFlowSummary = calculateCashFlowSummary();
  const rebalanceSummary = calculateRebalanceSummary();
  const sortedCash = [...cashRequirements].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  const sortedConditions = [...investmentMarketConditions].sort((a, b) => b.score - a.score);

  const headline = [
    { icon: Wallet, iconClass: "text-teal-500", tag: "Total", value: formatCurrency(netWorthSummary.netWorth), label: "Net Worth", valueClass: "text-foreground" },
    {
      icon: DollarSign,
      iconClass: "text-emerald-500",
      tag: "Liquid",
      value: formatCurrency(netWorthSummary.cashOnHand + netWorthSummary.publicSecurities),
      label: "Cash + Securities",
      valueClass: "text-foreground",
    },
    { icon: Receipt, iconClass: "text-rose-500", tag: "2026", value: formatCurrency(taxSummary.totalTax), label: "Est. Tax Liability", valueClass: "text-foreground" },
    { icon: PiggyBank, iconClass: "text-cyan-500", tag: "Saved", value: formatCurrency(taxSummary.taxSaved), label: "Tax Optimization", valueClass: "text-emerald-600" },
  ];

  return (
    <div className="space-y-8">
      <div className="animate-in duration-500 fade-in slide-in-from-top-5">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Wealth Management</h1>
        <p className="mt-1 font-sans text-muted-foreground">Tax planning, cash flow, market conditions, and portfolio rebalancing</p>
      </div>

      <div className={cn("grid grid-cols-2 gap-4 delay-100 md:grid-cols-4", enter)}>
        {headline.map((h) => (
          <Card key={h.label} className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h.icon aria-hidden="true" className={cn("size-5", h.iconClass)} />
              <span className="text-xs text-muted-foreground">{h.tag}</span>
            </div>
            <p className={cn("font-serif text-2xl font-bold", h.valueClass)}>{h.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{h.label}</p>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="taxes" className="space-y-6">
        <TabsList className="h-auto flex-wrap bg-muted/50 p-1">
          <TabsTrigger value="taxes" className="font-sans">Tax Planning</TabsTrigger>
          <TabsTrigger value="cashflow" className="font-sans">Cash Flow</TabsTrigger>
          <TabsTrigger value="markets" className="font-sans">Market Conditions</TabsTrigger>
          <TabsTrigger value="rebalance" className="font-sans">Rebalancing</TabsTrigger>
          <TabsTrigger value="loans" className="font-sans">Staff Loans</TabsTrigger>
          <TabsTrigger value="ppli" className="font-sans">PPLI</TabsTrigger>
        </TabsList>

        {/* TAX PLANNING */}
        <TabsContent value="taxes" className="space-y-6">
          <div className={enter}>
            <Card className="p-6">
              <h2 className="mb-4 font-serif text-lg font-semibold text-foreground">2026 Tax Estimates by Quarter</h2>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {["Q1", "Q2", "Q3", "Q4"].map((quarter) => (
                  <div key={quarter} className="rounded-lg bg-muted/30 p-4">
                    <p className="text-sm font-medium text-muted-foreground">{quarter} 2026</p>
                    <p className="mt-1 font-serif text-xl font-bold text-foreground">
                      {formatCurrency(taxSummary.byQuarter[`2026 ${quarter}`] || 0)}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <TableCard title="Tax Estimates by Investment" delayClass="delay-100">
            <thead className="bg-muted/30">
              <tr>
                <th className={cn(th, "text-left")}>Investment</th>
                <th className={cn(th, "text-left")}>Category</th>
                <th className={cn(th, "text-left")}>Tax Advantage</th>
                <th className={cn(th, "text-right")}>Basis</th>
                <th className={cn(th, "text-right")}>Gain/Loss</th>
                <th className={cn(th, "text-right")}>Est. Tax</th>
                <th className={cn(th, "text-center")}>Due Date</th>
                <th className={cn(th, "text-center")}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {taxEstimates.map((tax) => (
                <tr key={tax.id} className="transition-colors hover:bg-muted/20">
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-foreground">{tax.investmentName}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">{tax.category}</span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={tax.taxAdvantage === "Standard" ? "secondary" : "default"}
                      className={tax.taxAdvantage !== "Standard" ? "bg-emerald-100 text-emerald-700" : undefined}
                    >
                      {tax.taxAdvantage}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm font-medium text-foreground">{formatCurrency(tax.basisAmount)}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className={cn("text-sm font-medium", tax.gainAmount >= 0 ? "text-emerald-600" : "text-rose-600")}>
                      {tax.gainAmount >= 0 ? "+" : ""}
                      {formatCurrency(tax.gainAmount)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm font-bold text-foreground">{formatCurrency(tax.estimatedTax)}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="text-sm text-muted-foreground">{tax.dueDate}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge
                      variant={tax.status === "Deferred" ? "default" : "secondary"}
                      className={tax.status === "Deferred" ? "bg-teal-100 text-teal-700" : undefined}
                    >
                      {tax.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-muted/50">
              <tr>
                <td colSpan={5} className="px-4 py-3 text-right font-semibold text-foreground">
                  Total Estimated Tax:
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-lg font-bold text-foreground">{formatCurrency(taxSummary.totalTax)}</span>
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </TableCard>
        </TabsContent>

        {/* CASH FLOW */}
        <TabsContent value="cashflow" className="space-y-6">
          <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-3", enter)}>
            <StatCard
              icon={TrendingUp}
              iconClass="text-emerald-500"
              label="Income (Annual)"
              value={formatCurrency(cashFlowSummary.annualizedIncome)}
              valueClass="text-emerald-600"
              note={`${formatCurrency(cashFlowSummary.guaranteedIncome)} guaranteed`}
            />
            <StatCard
              icon={TrendingDown}
              iconClass="text-rose-500"
              label="Cash Required"
              value={formatCurrency(cashFlowSummary.totalCashOut)}
              valueClass="text-rose-600"
              note="2026 obligations"
            />
            <StatCard
              icon={DollarSign}
              iconClass="text-teal-500"
              label="Net Cash Flow"
              value={`${cashFlowSummary.netCashFlow >= 0 ? "+" : ""}${formatCurrency(cashFlowSummary.netCashFlow)}`}
              valueClass={cashFlowSummary.netCashFlow >= 0 ? "text-emerald-600" : "text-rose-600"}
              note="Projected annual"
            />
          </div>

          <TableCard title="Cash Required by Date" delayClass="delay-100">
            <thead className="bg-muted/30">
              <tr>
                <th className={cn(th, "text-left")}>Due Date</th>
                <th className={cn(th, "text-left")}>Description</th>
                <th className={cn(th, "text-left")}>Category</th>
                <th className={cn(th, "text-left")}>Source</th>
                <th className={cn(th, "text-right")}>Amount</th>
                <th className={cn(th, "text-center")}>Priority</th>
                <th className={cn(th, "text-center")}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sortedCash.map((req) => (
                <tr key={req.id} className="transition-colors hover:bg-muted/20">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Calendar aria-hidden="true" className="size-4 text-muted-foreground" />
                      <span className="text-sm font-medium whitespace-nowrap text-foreground">{req.dueDate}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-foreground">{req.description}</p>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-xs">
                      {req.category}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">{req.source}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm font-bold text-foreground">{formatCurrency(req.amount)}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge className={PRIORITY[req.priority] ?? "bg-muted text-muted-foreground"}>{req.priority}</Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={req.status === "Paid" ? "default" : "secondary"}>{req.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </TableCard>

          <TableCard title="Income Streams" delayClass="delay-200">
            <thead className="bg-muted/30">
              <tr>
                <th className={cn(th, "text-left")}>Source</th>
                <th className={cn(th, "text-left")}>Type</th>
                <th className={cn(th, "text-right")}>Amount</th>
                <th className={cn(th, "text-center")}>Frequency</th>
                <th className={cn(th, "text-center")}>Next Payment</th>
                <th className={cn(th, "text-center")}>Reliability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {incomeStreams.map((income) => (
                <tr key={income.id} className="transition-colors hover:bg-muted/20">
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-foreground">{income.source}</p>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-xs">
                      {income.type}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm font-bold text-emerald-600">{formatCurrency(income.amount)}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="text-sm text-muted-foreground">{income.frequency}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="text-sm text-muted-foreground">{income.nextPaymentDate}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge className={RELIABILITY[income.reliability] ?? "bg-rose-100 text-rose-700"}>{income.reliability}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </TableCard>
        </TabsContent>

        {/* MARKET CONDITIONS */}
        <TabsContent value="markets" className="space-y-6">
          <div className={enter}>
            <Card className="p-6">
              <h2 className="mb-4 font-serif text-lg font-semibold text-foreground">Asset Class Market Conditions</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {assetClassMarkets.map((market) => (
                  <div key={market.assetClass} className="rounded-lg bg-muted/30 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <DirectionIcon direction={market.direction} />
                        <div>
                          <h3 className="font-semibold text-foreground">{market.assetClass}</h3>
                          <SentimentBadge sentiment={market.sentiment} />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={cn("text-2xl font-bold", scoreClass(market.score))}>
                          {market.score > 0 ? "+" : ""}
                          {market.score}
                        </p>
                      </div>
                    </div>
                    <MarketScoreBar score={market.score} />
                    <p className="mt-3 text-sm text-muted-foreground">{market.trend}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      <strong>6-Mo Outlook:</strong> {market.outlook6Mo}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <TableCard title="Individual Investment Outlook" delayClass="delay-100">
            <thead className="bg-muted/30">
              <tr>
                <th className={cn(th, "w-16 text-center")}>Direction</th>
                <th className={cn(th, "text-left")}>Investment</th>
                <th className={cn(th, "text-left")}>Asset Class</th>
                <th className={cn(th, "text-center")}>Sentiment</th>
                <th className={cn(th, "text-center")}>Score</th>
                <th className={cn(th, "text-left")}>Price Target</th>
                <th className={cn(th, "text-center")}>Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sortedConditions.map((inv) => (
                <tr key={inv.investmentId} className="transition-colors hover:bg-muted/20">
                  <td className="px-4 py-3 text-center">
                    <DirectionIcon direction={inv.direction} />
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-foreground">{inv.investmentName}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">{inv.assetClass}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <SentimentBadge sentiment={inv.sentiment} />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn("text-lg font-bold", scoreClass(inv.score))}>
                      {inv.score > 0 ? "+" : ""}
                      {inv.score}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">{inv.priceTarget}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge className={RECOMMENDATION[inv.recommendation] ?? "bg-rose-600 text-white"}>{inv.recommendation}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </TableCard>
        </TabsContent>

        {/* REBALANCING */}
        <TabsContent value="rebalance" className="space-y-6">
          <div className={cn("grid grid-cols-2 gap-4 md:grid-cols-4", enter)}>
            <StatCard icon={Clock} iconClass="text-amber-500" label="Pending" value={rebalanceSummary.pending} />
            <StatCard icon={CheckCircle2} iconClass="text-teal-500" label="Approved" value={rebalanceSummary.approved} />
            <StatCard
              icon={TrendingUp}
              iconClass="text-emerald-500"
              label="To Deploy"
              value={formatCurrency(rebalanceSummary.totalBuyAmount)}
              valueClass="text-emerald-600"
            />
            <StatCard
              icon={TrendingDown}
              iconClass="text-rose-500"
              label="To Exit"
              value={formatCurrency(rebalanceSummary.totalSellAmount)}
              valueClass="text-rose-600"
            />
          </div>

          <TableCard title="Rebalance Recommendations" delayClass="delay-100">
            <thead className="bg-muted/30">
              <tr>
                <th className={cn(th, "text-left")}>Investment</th>
                <th className={cn(th, "text-center")}>Action</th>
                <th className={cn(th, "text-center")}>Allocation</th>
                <th className={cn(th, "text-right")}>Amount</th>
                <th className={cn(th, "text-left")}>Rationale</th>
                <th className={cn(th, "text-center")}>Urgency</th>
                <th className={cn(th, "text-center")}>Completed</th>
                <th className={cn(th, "text-center")}>Approved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rebalanceRecommendations.map((rec) => (
                <tr key={rec.id} className="transition-colors hover:bg-muted/20">
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-foreground">{rec.investmentName}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge className={ACTION[rec.action] ?? "bg-muted text-muted-foreground"}>{rec.action}</Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-1 text-sm">
                      <span className="text-muted-foreground">{rec.currentAllocation}%</span>
                      <ArrowRight aria-hidden="true" className="size-3 text-muted-foreground" />
                      <span className="font-medium text-foreground">{rec.targetAllocation}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className={cn("text-sm font-bold", rec.dollarAmount >= 0 ? "text-emerald-600" : "text-rose-600")}>
                      {rec.dollarAmount >= 0 ? "+" : ""}
                      {formatCurrency(rec.dollarAmount)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="max-w-xs truncate text-xs text-muted-foreground">{rec.rationale}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant="outline" className={URGENCY[rec.urgency] ?? "border-muted-foreground/30"}>
                      {rec.urgency}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {rec.completed ? (
                      <CheckCircle2 aria-label="Completed" className="mx-auto size-5 text-emerald-500" />
                    ) : (
                      <XCircle aria-label="Not completed" className="mx-auto size-5 text-muted-foreground/30" />
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <ApprovalBadge approved={rec.approved} completed={rec.completed} />
                  </td>
                </tr>
              ))}
            </tbody>
          </TableCard>
        </TabsContent>

        {/* STAFF LOANS */}
        <TabsContent value="loans" className="space-y-6">
          <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-3", enter)}>
            <StatCard icon={Users} iconClass="text-teal-500" label="Active Loans" value={staffLoans.length} />
            <StatCard icon={DollarSign} iconClass="text-amber-500" label="Outstanding" value={formatCurrency(cashFlowSummary.totalLoansOutstanding)} />
            <StatCard
              icon={TrendingUp}
              iconClass="text-emerald-500"
              label="Monthly Payments"
              value={formatCurrency(cashFlowSummary.monthlyLoanPayments)}
              valueClass="text-emerald-600"
            />
          </div>

          <TableCard title="Staff Loan Portfolio" delayClass="delay-100">
            <thead className="bg-muted/30">
              <tr>
                <th className={cn(th, "text-left")}>Borrower</th>
                <th className={cn(th, "text-right")}>Principal</th>
                <th className={cn(th, "text-right")}>Outstanding</th>
                <th className={cn(th, "text-center")}>Rate</th>
                <th className={cn(th, "text-right")}>Monthly</th>
                <th className={cn(th, "text-left")}>Purpose</th>
                <th className={cn(th, "text-center")}>Maturity</th>
                <th className={cn(th, "text-center")}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {staffLoans.map((loan) => (
                <tr key={loan.id} className="transition-colors hover:bg-muted/20">
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-foreground">{loan.borrowerName}</p>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm text-muted-foreground">{formatCurrency(loan.principalAmount)}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm font-bold text-foreground">{formatCurrency(loan.outstandingBalance)}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="text-sm text-muted-foreground">{loan.interestRate}%</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm text-emerald-600">{formatCurrency(loan.monthlyPayment)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="max-w-xs truncate text-xs text-muted-foreground">{loan.purpose}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="text-sm text-muted-foreground">{loan.maturityDate}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge className={loan.status === "Current" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}>{loan.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </TableCard>
        </TabsContent>

        {/* PPLI */}
        <TabsContent value="ppli" className="space-y-6">
          <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-3", enter)}>
            <StatCard
              icon={Shield}
              iconClass="text-teal-500"
              label="Death Benefit"
              value={formatCurrency(ppliPolicies.reduce((sum, p) => sum + p.deathBenefit, 0))}
            />
            <StatCard
              icon={Wallet}
              iconClass="text-emerald-500"
              label="Cash Value"
              value={formatCurrency(cashFlowSummary.totalPPLICashValue)}
              valueClass="text-emerald-600"
            />
            <StatCard icon={Receipt} iconClass="text-amber-500" label="Annual Premium" value={formatCurrency(cashFlowSummary.totalPPLIPremiums)} />
          </div>

          {ppliPolicies.map((policy) => (
            <div key={policy.id} className={cn("delay-100", enter)}>
              <Card className="p-6">
                <div className="mb-6 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-lg font-semibold text-foreground">{policy.carrier}</h2>
                    <p className="text-sm text-muted-foreground">Policy #{policy.policyNumber}</p>
                  </div>
                  <Badge className="bg-teal-100 text-teal-700">Active</Badge>
                </div>

                <div className="mb-6 grid grid-cols-2 gap-6 md:grid-cols-4">
                  <div>
                    <p className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Death Benefit</p>
                    <p className="text-xl font-bold text-foreground">{formatFullCurrency(policy.deathBenefit)}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Cash Value</p>
                    <p className="text-xl font-bold text-emerald-600">{formatFullCurrency(policy.cashValue)}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Annual Premium</p>
                    <p className="text-xl font-bold text-foreground">{formatFullCurrency(policy.annualPremium)}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Next Premium Due</p>
                    <p className="text-xl font-bold text-amber-600">{policy.nextPremiumDue}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-xs tracking-wider text-muted-foreground uppercase">Assets Held in Policy</p>
                    <div className="space-y-1">
                      {policy.assetsHeld.map((asset) => (
                        <p key={asset} className="text-sm text-foreground">
                          • {asset}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-xs tracking-wider text-muted-foreground uppercase">Beneficiaries</p>
                    <div className="space-y-1">
                      {policy.beneficiaries.map((ben) => (
                        <p key={ben} className="text-sm text-foreground">
                          • {ben}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-lg bg-muted/30 p-4">
                  <p className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Tax Benefit</p>
                  <p className="text-sm text-foreground">{policy.taxBenefit}</p>
                </div>
              </Card>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
