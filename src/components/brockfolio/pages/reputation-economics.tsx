import Link from "next/link";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Brain,
  DollarSign,
  Eye,
  Flame,
  Gem,
  Globe,
  Handshake,
  Radio,
  Scale,
  Shield,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReputationAction } from "@/lib/content/brockfolio/reputation-economics";
import {
  engagementUniverse,
  liquidityScenarios,
  negativeActions,
  positiveActions,
  repEconActionBars,
  repEconCompound,
  repEconMetrics,
  repEconScenarioBars,
  repEconScenarioIntro,
  repEconStakeholderRadar,
  repEconTimeProjection,
  repEconUniverseSlices,
} from "@/lib/content/brockfolio/pages/reputation-economics";
import { bf } from "../nav";
import { Button } from "../ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";
import {
  ActionDetails,
  ActionSelectionProvider,
  ActionWaterfallChart,
  ScenarioChart,
  ScenarioDetails,
  ScenarioSelectionProvider,
  SelectableActionCard,
  SelectableScenarioCard,
  StakeholderRadarChart,
  TimeProjectionChart,
  UniversePieChart,
} from "./reputation-economics-client";
import { formatShortCurrency as short, formatSignedCurrency as signed } from "./reputation-economics-format";

// The Manus app's Reputation Economics page (client/src/pages/ReputationEconomics.tsx, route
// "/reputation-economics") as a Server Component. The four tabs are Radix Tabs around server-rendered
// panels; the charts and the open-one-card selections are client islands (reputation-economics-client.tsx)
// that only get rows and keys. framer-motion → tw-animate entrances; card hover scale is a CSS hover.
// The engagement groups' emoji icons (💎 🤝 🧠 🌐 📡 ⚖️) are lucide icons here (house rule: no emoji icons).

const GROUP_ICONS: Record<string, LucideIcon> = {
  "Direct Investors": Gem,
  "Strategic Partners": Handshake,
  "Advisory Clients": Brain,
  "Community / Subscribers": Globe,
  "Media Relationships": Radio,
  "Regulatory Contacts": Scale,
};

const RISK_BADGE: Record<string, string> = {
  low: "bg-[#00FFD1]/8 text-[#00FFD1]",
  medium: "bg-[#FBBF24]/8 text-[#FBBF24]",
  high: "bg-[#FF6B6B]/8 text-[#FF6B6B]",
  critical: "bg-[#FF0040]/8 text-[#FF0040]",
};

const STAGGER = ["delay-0", "delay-75", "delay-150", "delay-225", "delay-300", "delay-375", "delay-450"];

function CaseRow({ label, value, className }: { label: string; value: number; className: string }) {
  return (
    <div className="flex justify-between gap-2">
      <span className="text-white/40">{label}</span>
      <span className={cn("font-mono", className)}>{signed(value)}</span>
    </div>
  );
}

function ActionCard({ action }: { action: ReputationAction }) {
  const pos = action.polarity === "positive";
  return (
    <SelectableActionCard id={action.id} polarity={action.polarity}>
      <div className="mb-2 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold text-white">{action.name}</h4>
          <p className="mt-1 text-xs text-white/40">{action.category}</p>
        </div>
        <div className="text-right">
          <p className={cn("font-mono text-lg font-bold", pos ? "text-[#00FFD1]" : "text-[#FF6B6B]")}>{signed(action.liquidityImpact)}</p>
          <p className="text-xs text-white/30">Weight: {action.weight}/100</p>
        </div>
      </div>
      <p className="text-xs leading-relaxed text-white/50">{action.description}</p>

      <ActionDetails id={action.id}>
        <div className="grid grid-cols-2 gap-3">
          <div className={cn("rounded-lg p-3", pos ? "bg-[#00FFD1]/5" : "bg-[#FF6B6B]/5")}>
            <p className={cn("mb-2 flex items-center gap-1 text-xs font-semibold", pos ? "text-[#00FFD1]" : "text-[#FF6B6B]")}>
              {pos ? <ArrowUpRight aria-hidden="true" className="size-3" /> : <AlertTriangle aria-hidden="true" className="size-3" />}
              {pos ? "If Proceed" : "If It Happens"}
            </p>
            <div className="space-y-1 text-xs">
              <CaseRow label="Best" value={action.ifProceed.bestCase} className={pos ? "text-[#00FFD1]" : "text-[#FBBF24]"} />
              <CaseRow label="Likely" value={action.ifProceed.likelyCase} className={pos ? "text-white" : "text-[#FF6B6B]"} />
              <CaseRow label="Worst" value={action.ifProceed.worstCase} className={pos ? "text-white/60" : "text-[#FF0040]"} />
            </div>
          </div>
          <div className="rounded-lg bg-white/5 p-3">
            <p className="mb-2 flex items-center gap-1 text-xs font-semibold text-white/60">
              {pos ? <ArrowDownRight aria-hidden="true" className="size-3" /> : <Shield aria-hidden="true" className="size-3" />}
              {pos ? "If Skip" : "If Mitigated"}
            </p>
            <div className="space-y-1 text-xs">
              <CaseRow label="Best" value={action.ifNotProceed.bestCase} className="text-white/60" />
              <CaseRow label="Likely" value={action.ifNotProceed.likelyCase} className="text-white/60" />
              <CaseRow label="Worst" value={action.ifNotProceed.worstCase} className="text-[#FF6B6B]" />
            </div>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold text-white/50">{pos ? "Stakeholder Confidence Shifts" : "Stakeholder Damage Assessment"}</p>
          <div className="grid grid-cols-3 gap-2">
            {action.stakeholderEffects.map((se) => (
              <div key={se.type} className="rounded bg-white/5 p-2">
                <p className="text-[10px] text-white/40 capitalize">{se.type}</p>
                <p className={cn("font-mono text-sm font-bold", pos && se.confidenceShift > 0 ? "text-[#00FFD1]" : "text-[#FF6B6B]")}>
                  {pos && se.confidenceShift > 0 ? "+" : ""}
                  {se.confidenceShift}%
                </p>
                <p className="text-[10px] text-white/30">LTV: {signed(se.ltv_change)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {action.tags.map((tag) => (
            <span
              key={tag}
              className={cn("rounded-full px-2 py-0.5 text-[10px]", pos ? "bg-[#00FFD1]/10 text-[#00FFD1]" : "bg-[#FF6B6B]/10 text-[#FF6B6B]")}
            >
              {tag}
            </span>
          ))}
        </div>
      </ActionDetails>
    </SelectableActionCard>
  );
}

const tabTrigger = "text-white/60";

export function ReputationEconomicsPage() {
  const m = repEconMetrics;
  const threeYear = repEconTimeProjection[4];
  const allActions = [...positiveActions, ...negativeActions];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="animate-in duration-500 fade-in slide-in-from-top-5">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white">Reputation Economics</h1>
            <p className="mt-2 max-w-2xl text-white/50">
              Every reputation action has a price tag. This engine assigns weighted dollar values to moves — showing exactly how each
              decision increases or decreases liquidity, engagement value, and the compounding trust of the universe around you.
            </p>
          </div>
          <Button asChild variant="outline" className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10">
            <Link href={bf("/reputation")}>
              <Shield aria-hidden="true" className="mr-2 size-4" />
              Reputation Dashboard
            </Link>
          </Button>
        </div>
      </div>

      {/* Hero metrics */}
      <div className="grid animate-in grid-cols-1 gap-4 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card border-l-4 border-l-[#00FFD1] p-5">
          <div className="mb-1 flex items-center gap-2">
            <TrendingUp aria-hidden="true" className="size-4 text-[#00FFD1]" />
            <span className="text-xs tracking-wider text-white/40 uppercase">Upside Potential</span>
          </div>
          <p className="font-mono text-2xl font-bold text-[#00FFD1]">{short(m.totalPositivePotential)}</p>
          <p className="mt-1 text-xs text-white/40">If all positive actions executed</p>
        </div>
        <div className="glass-card border-l-4 border-l-[#FF6B6B] p-5">
          <div className="mb-1 flex items-center gap-2">
            <TrendingDown aria-hidden="true" className="size-4 text-[#FF6B6B]" />
            <span className="text-xs tracking-wider text-white/40 uppercase">Downside Exposure</span>
          </div>
          <p className="font-mono text-2xl font-bold text-[#FF6B6B]">{short(Math.abs(m.totalNegativeExposure))}</p>
          <p className="mt-1 text-xs text-white/40">If all negative events materialize</p>
        </div>
        <div className="glass-card border-l-4 border-l-[#8B5CF6] p-5">
          <div className="mb-1 flex items-center gap-2">
            <Scale aria-hidden="true" className="size-4 text-[#8B5CF6]" />
            <span className="text-xs tracking-wider text-white/40 uppercase">Reputation Leverage</span>
          </div>
          <p className="font-mono text-2xl font-bold text-[#8B5CF6]">{m.reputationLeverage.toFixed(2)}x</p>
          <p className="mt-1 text-xs text-white/40">Upside-to-downside ratio</p>
        </div>
        <div className="glass-card border-l-4 border-l-[#FBBF24] p-5">
          <div className="mb-1 flex items-center gap-2">
            <Eye aria-hidden="true" className="size-4 text-[#FBBF24]" />
            <span className="text-xs tracking-wider text-white/40 uppercase">Universe Sensitivity</span>
          </div>
          <p className="font-mono text-2xl font-bold text-[#FBBF24]">{(m.weightedSensitivity * 100).toFixed(0)}%</p>
          <p className="mt-1 text-xs text-white/40">Weighted reputation sensitivity</p>
        </div>
      </div>

      <Tabs defaultValue="actions" className="space-y-6">
        <TabsList className="h-auto flex-wrap border border-white/10 bg-white/5 p-1">
          <TabsTrigger value="actions" className={cn(tabTrigger, "data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400")}>
            <Zap aria-hidden="true" className="mr-2 size-4" />
            Action Economics
          </TabsTrigger>
          <TabsTrigger value="universe" className={cn(tabTrigger, "data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-400")}>
            <Users aria-hidden="true" className="mr-2 size-4" />
            Engagement Universe
          </TabsTrigger>
          <TabsTrigger value="scenarios" className={cn(tabTrigger, "data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-400")}>
            <Target aria-hidden="true" className="mr-2 size-4" />
            Scenario Modeling
          </TabsTrigger>
          <TabsTrigger value="timeline" className={cn(tabTrigger, "data-[state=active]:bg-rose-500/20 data-[state=active]:text-rose-400")}>
            <Flame aria-hidden="true" className="mr-2 size-4" />
            Time Projections
          </TabsTrigger>
        </TabsList>

        {/* ─── Action economics ─── */}
        <TabsContent value="actions">
          <div className="animate-in space-y-6 fade-in">
            <div className="glass-card p-6">
              <h3 className="mb-2 font-display text-lg text-white">Liquidity Impact Waterfall</h3>
              <p className="mb-6 text-sm text-white/40">
                Each bar represents the likely-case dollar impact on portfolio liquidity. Green flows in. Red flows out. The gap between them
                is where the game is played.
              </p>
              <div className="h-[400px] min-w-0">
                <ActionWaterfallChart data={repEconActionBars} />
              </div>
            </div>

            <ActionSelectionProvider>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <div className="size-3 rounded-full bg-[#00FFD1]" />
                    <h3 className="font-display text-lg text-white">Liquidity Accelerators</h3>
                    <span className="rounded-full bg-[#00FFD1]/10 px-2 py-0.5 text-xs text-[#00FFD1]">{positiveActions.length} actions</span>
                  </div>
                  {positiveActions.map((a) => (
                    <ActionCard key={a.id} action={a} />
                  ))}
                </div>
                <div className="space-y-4">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <div className="size-3 rounded-full bg-[#FF6B6B]" />
                    <h3 className="font-display text-lg text-white">Liquidity Destroyers</h3>
                    <span className="rounded-full bg-[#FF6B6B]/10 px-2 py-0.5 text-xs text-[#FF6B6B]">{negativeActions.length} threats</span>
                  </div>
                  {negativeActions.map((a) => (
                    <ActionCard key={a.id} action={a} />
                  ))}
                </div>
              </div>
            </ActionSelectionProvider>
          </div>
        </TabsContent>

        {/* ─── Engagement universe ─── */}
        <TabsContent value="universe">
          <div className="animate-in space-y-6 fade-in">
            <div className="glass-card p-6">
              <h3 className="mb-2 font-display text-lg text-white">The Engagement Universe</h3>
              <p className="mb-6 text-sm text-white/40">
                Every stakeholder group has a different sensitivity to reputation. A single move ripples differently through investors vs.
                subscribers vs. regulators. Understanding the weighted value of each relationship is the difference between strategy and
                guesswork.
              </p>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="h-[350px] min-w-0">
                  <UniversePieChart data={repEconUniverseSlices} />
                </div>
                <div className="h-[350px] min-w-0">
                  <StakeholderRadarChart data={repEconStakeholderRadar} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {engagementUniverse.map((group, i) => {
                const Icon = GROUP_ICONS[group.category] ?? Users;
                return (
                  <div
                    key={group.category}
                    className={cn("glass-card animate-in p-5 duration-500 fill-mode-both fade-in slide-in-from-bottom-5", STAGGER[i % STAGGER.length])}
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <Icon aria-hidden="true" className="size-6 text-white/80" />
                      <div>
                        <h4 className="text-sm font-semibold text-white">{group.category}</h4>
                        <p className="text-xs text-white/40">{group.currentSize.toLocaleString("en-US")} members</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-white/40">Avg Lifetime Value</span>
                        <span className="font-mono text-white">{short(group.avgLifetimeValue)}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-white/40">Revenue Contribution</span>
                        <span className="font-mono text-[#00FFD1]">{short(group.revenueContribution)}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-white/40">Growth Rate</span>
                        <span className="font-mono text-white">+{group.growthRate}%/mo</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-white/40">Churn Rate</span>
                        <span className={cn("font-mono", group.churnRate > 10 ? "text-[#FF6B6B]" : "text-white/60")}>{group.churnRate}%</span>
                      </div>
                      <div>
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="text-white/40">Reputation Sensitivity</span>
                          <span className="font-mono text-[#FBBF24]">{(group.reputationSensitivity * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                          <div
                            className={cn(
                              "h-full rounded-full bg-linear-to-r from-[#00FFD1] transition-all",
                              group.reputationSensitivity > 0.8 ? "to-[#FF6B6B]" : "to-[#FBBF24]",
                            )}
                            style={{ width: `${group.reputationSensitivity * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TabsContent>

        {/* ─── Scenario modeling ─── */}
        <TabsContent value="scenarios">
          <div className="animate-in space-y-6 fade-in">
            <div className="glass-card p-6">
              <h3 className="mb-2 font-display text-lg text-white">Scenario Comparison</h3>
              <p className="mb-6 text-sm text-white/40">{repEconScenarioIntro}</p>
              <div className="h-[300px] min-w-0">
                <ScenarioChart data={repEconScenarioBars} />
              </div>
            </div>

            <ScenarioSelectionProvider initial={liquidityScenarios[0]?.name ?? ""}>
              <div className="space-y-4">
                {liquidityScenarios.map((scenario, i) => (
                  <SelectableScenarioCard
                    key={scenario.name}
                    id={scenario.name}
                    className={cn("animate-in duration-500 fill-mode-both fade-in slide-in-from-left-5", STAGGER[i % STAGGER.length])}
                  >
                    <div className="flex flex-col items-start justify-between gap-3 sm:flex-row">
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-3">
                          <h4 className="font-display text-lg text-white">{scenario.name}</h4>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase",
                              RISK_BADGE[scenario.riskLevel],
                            )}
                          >
                            {scenario.riskLevel} risk
                          </span>
                          <span className="text-xs text-white/30">{Math.round(scenario.probability * 100)}% probability</span>
                        </div>
                        <p className="text-sm text-white/50">{scenario.description}</p>
                      </div>
                      <div className="text-left sm:ml-6 sm:text-right">
                        <p className={cn("font-mono text-3xl font-bold", scenario.netLiquidityChange >= 0 ? "text-[#00FFD1]" : "text-[#FF6B6B]")}>
                          {signed(scenario.netLiquidityChange)}
                        </p>
                        <p className="mt-1 text-xs text-white/30">{scenario.timeToRealize}</p>
                      </div>
                    </div>

                    {scenario.actions.length > 0 && (
                      <ScenarioDetails id={scenario.name}>
                        <p className="mb-3 text-xs text-white/40">Actions in this scenario:</p>
                        <div className="flex flex-wrap gap-2">
                          {scenario.actions.map((actionId) => {
                            const action = allActions.find((a) => a.id === actionId);
                            if (!action) return null;
                            const pos = action.polarity === "positive";
                            return (
                              <div
                                key={actionId}
                                className={cn(
                                  "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs",
                                  pos ? "bg-[#00FFD1]/10 text-[#00FFD1]" : "bg-[#FF6B6B]/10 text-[#FF6B6B]",
                                )}
                              >
                                {pos ? <ArrowUpRight aria-hidden="true" className="size-3" /> : <ArrowDownRight aria-hidden="true" className="size-3" />}
                                {action.name}
                                <span className="font-mono text-[10px] opacity-70">{signed(action.liquidityImpact)}</span>
                              </div>
                            );
                          })}
                        </div>
                      </ScenarioDetails>
                    )}
                  </SelectableScenarioCard>
                ))}
              </div>
            </ScenarioSelectionProvider>
          </div>
        </TabsContent>

        {/* ─── Time projections ─── */}
        <TabsContent value="timeline">
          <div className="animate-in space-y-6 fade-in">
            <div className="glass-card p-6">
              <h3 className="mb-2 font-display text-lg text-white">Cumulative Value Over Time</h3>
              <p className="mb-6 text-sm text-white/40">
                Reputation compounds. The green area shows cumulative upside from all positive actions. The red shows cumulative damage from
                all threats. The gap widens with time — that&apos;s the compounding cost of inaction.
              </p>
              <div className="h-[400px] min-w-0">
                <TimeProjectionChart data={repEconTimeProjection} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="glass-card border-t-2 border-t-[#00FFD1] p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles aria-hidden="true" className="size-5 text-[#00FFD1]" />
                  <h4 className="text-sm font-semibold text-white">3-Year Upside</h4>
                </div>
                <p className="mb-2 font-mono text-3xl font-bold text-[#00FFD1]">{short(threeYear.positive)}</p>
                <p className="text-xs text-white/40">
                  Cumulative value if all positive reputation actions are executed and compound over 3 years. That&apos;s the price of
                  proactive narrative control.
                </p>
              </div>
              <div className="glass-card border-t-2 border-t-[#FF6B6B] p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Flame aria-hidden="true" className="size-5 text-[#FF6B6B]" />
                  <h4 className="text-sm font-semibold text-white">3-Year Downside</h4>
                </div>
                <p className="mb-2 font-mono text-3xl font-bold text-[#FF6B6B]">{short(Math.abs(threeYear.negative))}</p>
                <p className="text-xs text-white/40">
                  Cumulative damage if all negative events materialize unchecked. This is the cost of silence and inaction compounding over
                  time.
                </p>
              </div>
              <div className="glass-card border-t-2 border-t-[#8B5CF6] p-5">
                <div className="mb-3 flex items-center gap-2">
                  <DollarSign aria-hidden="true" className="size-5 text-[#8B5CF6]" />
                  <h4 className="text-sm font-semibold text-white">The Spread</h4>
                </div>
                <p className="mb-2 font-mono text-3xl font-bold text-[#8B5CF6]">{short(threeYear.positive - threeYear.negative)}</p>
                <p className="text-xs text-white/40">
                  The total distance between best and worst outcomes at 3 years. This is the true economic value of reputation management.
                </p>
              </div>
            </div>

            <div className="glass-card bg-linear-to-br from-[#181D45]/80 to-[#0A0A0F]/80 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-[#8B5CF6]/20">
                  <Sparkles aria-hidden="true" className="size-5 text-[#8B5CF6]" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-white">The Compounding Truth</h3>
                  <p className="text-xs text-white/40">Why reputation economics is non-linear</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-3">
                  <p className="text-sm leading-relaxed text-white/70">
                    Positive actions don&apos;t just add value — they <span className="font-semibold text-[#00FFD1]">multiply</span> the value
                    of every subsequent action. A philanthropic announcement makes the next partnership easier. A successful exit makes the
                    next fundraise faster. Each win compounds.
                  </p>
                  <p className="text-sm leading-relaxed text-white/70">
                    Negative events work the same way, but in reverse. An unaddressed hit piece makes the next one more damaging. A partner
                    exit triggers another. Silence is the most expensive strategy of all — it lets the compound interest of damage run
                    unchecked.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="mb-2 text-xs text-white/40">Average Positive Compound Effect (3yr)</p>
                    <p className="font-mono text-2xl font-bold text-[#00FFD1]">{repEconCompound.positive.toFixed(2)}x</p>
                  </div>
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="mb-2 text-xs text-white/40">Average Negative Compound Effect (3yr)</p>
                    <p className="font-mono text-2xl font-bold text-[#FF6B6B]">{repEconCompound.negative.toFixed(2)}x</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
