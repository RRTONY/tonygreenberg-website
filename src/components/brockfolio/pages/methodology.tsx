import Link from "next/link";
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Lightbulb,
  Scale,
  Shield,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  citations,
  correctionalActions,
  epsteinCrisisAssessment,
  frameworkCategories,
  getScoreRange,
  methodologyDescriptions,
  recoveryProjections,
  scoreRanges,
  uhnwFrameworks,
  type UHNWFramework,
} from "@/lib/content/brockfolio/methodology-data";
import {
  dimensionsByWeight,
  methodologyCopy,
  methodologyCurrentRange,
  methodologyScores,
  sentimentByCompound,
} from "@/lib/content/brockfolio/pages/methodology";
import { bf } from "../nav";
import { Button } from "../ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";
import { CollapsibleSection, ExpandGroup, ExpandItem } from "./methodology-client";

// The Manus app's Methodology page (client/src/pages/Methodology.tsx, route "/methodology") as a
// Server Component. Its seven tabs are Radix Tabs around server-rendered panels; only the
// collapsible boxes are client islands (methodology-client.tsx). framer-motion → tw-animate: the
// header slides down, the score banner up, each tab panel fades in when it opens.
// The app's "impact-card" class had no CSS behind it anywhere in the app, so it is left out.
// Score-range and framework-category colors came from data as hex strings set with style={};
// here each known color has its own literal Tailwind classes.

const { composite, preCrisis, maxRecovery, sentiment, totalRecoveryPotential } = methodologyScores;

type RangeClasses = { text: string; dot: string; bar: string; barSoft: string };
const RANGE_CLASSES: Record<string, RangeClasses> = {
  "#10b981": { text: "text-[#10b981]", dot: "bg-[#10b981]", bar: "bg-[#10b981]", barSoft: "bg-[#10b981]/20" },
  "#22c55e": { text: "text-[#22c55e]", dot: "bg-[#22c55e]", bar: "bg-[#22c55e]", barSoft: "bg-[#22c55e]/20" },
  "#eab308": { text: "text-[#eab308]", dot: "bg-[#eab308]", bar: "bg-[#eab308]", barSoft: "bg-[#eab308]/20" },
  "#f97316": { text: "text-[#f97316]", dot: "bg-[#f97316]", bar: "bg-[#f97316]", barSoft: "bg-[#f97316]/20" },
  "#ef4444": { text: "text-[#ef4444]", dot: "bg-[#ef4444]", bar: "bg-[#ef4444]", barSoft: "bg-[#ef4444]/20" },
};
const rangeClasses = (color: string) => RANGE_CLASSES[color] ?? RANGE_CLASSES["#ef4444"];

const CATEGORY_CLASSES: Record<string, { badge: string; border: string; dot: string }> = {
  "impact-return": { badge: "bg-[#00FFD1]/12 text-[#00FFD1]", border: "border-l-[#00FFD1]", dot: "bg-[#00FFD1]" },
  "metrics-catalog": { badge: "bg-[#8B5CF6]/12 text-[#8B5CF6]", border: "border-l-[#8B5CF6]", dot: "bg-[#8B5CF6]" },
  "rating-system": { badge: "bg-[#FF6B6B]/12 text-[#FF6B6B]", border: "border-l-[#FF6B6B]", dot: "bg-[#FF6B6B]" },
  valuation: { badge: "bg-[#F59E0B]/12 text-[#F59E0B]", border: "border-l-[#F59E0B]", dot: "bg-[#F59E0B]" },
  strategic: { badge: "bg-[#3B82F6]/12 text-[#3B82F6]", border: "border-l-[#3B82F6]", dot: "bg-[#3B82F6]" },
};
const categoryClasses = (key: string) => CATEGORY_CLASSES[key] ?? CATEGORY_CLASSES["impact-return"];

const STATUS_PILL: Record<string, string> = {
  completed: "bg-emerald-100 text-emerald-700",
  "in-progress": "bg-amber-100 text-amber-700",
};
const DIFFICULTY_PILL: Record<string, string> = {
  low: "bg-emerald-100 text-emerald-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-rose-100 text-rose-700",
};
const TIER_PILL: Record<number, string> = { 1: "bg-blue-100 text-blue-700", 2: "bg-slate-100 text-slate-700" };
const IMPACT_PILL: Record<string, string> = {
  damaging: "bg-rose-100 text-rose-700",
  beneficial: "bg-emerald-100 text-emerald-700",
};

function SectionHeader({ icon: Icon, title, subtitle }: { icon: LucideIcon; title: string; subtitle: string }) {
  return (
    <div className="mb-6 flex items-start gap-4">
      <div className="rounded-xl bg-linear-to-br from-teal-500/10 to-cyan-500/10 p-3 text-teal-700">
        <Icon aria-hidden="true" className="size-6" />
      </div>
      <div>
        <h2 className="font-serif text-xl font-bold text-foreground">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}

const TABS = [
  { id: "overview", label: "Framework Overview", icon: BookOpen },
  { id: "dimensions", label: "7 Dimensions", icon: BarChart3 },
  { id: "uhnw", label: "UHNW Frameworks", icon: Target },
  { id: "sentiment", label: "Sentiment Analysis", icon: Scale },
  { id: "crisis", label: "SCCT Crisis Assessment", icon: AlertTriangle },
  { id: "correctional", label: "Correctional Path", icon: TrendingUp },
  { id: "citations", label: "Academic Citations", icon: FileText },
] as const;

const panelClass = "animate-in duration-300 fade-in slide-in-from-bottom-2";

export function MethodologyPage() {
  const currentColors = rangeClasses(methodologyCurrentRange.color);
  return (
    <div className="space-y-8">
      <div className="animate-in fade-in slide-in-from-top-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Credibility Measurement Index</h1>
            <p className="mt-2 text-muted-foreground">Transparent methodology grounded in peer-reviewed academic research</p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href={bf("/reputation")}>
              <Shield aria-hidden="true" className="mr-2 size-4" />
              View Reputation Dashboard
            </Link>
          </Button>
        </div>
      </div>

      <div className="relative animate-in overflow-hidden bg-linear-to-br from-slate-900 to-slate-800 p-6 text-white delay-100 fill-mode-both fade-in slide-in-from-bottom-5">
        <div className="absolute top-0 right-0 size-64 rounded-full bg-linear-to-br from-teal-500/20 to-cyan-500/20 blur-3xl" />
        <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="mb-1 text-xs tracking-wider text-slate-400 uppercase">Composite Score</p>
            <p className={cn("text-5xl font-bold", currentColors.text)}>{composite}</p>
            <p className={cn("mt-1 text-sm", currentColors.text)}>{methodologyCurrentRange.label}</p>
          </div>
          <div>
            <p className="mb-1 text-xs tracking-wider text-slate-400 uppercase">Pre-Crisis Score</p>
            <p className="text-3xl font-bold text-slate-300">{preCrisis}</p>
            <p className="mt-1 text-xs text-slate-500">{methodologyCopy.preCrisisNote}</p>
          </div>
          <div>
            <p className="mb-1 text-xs tracking-wider text-slate-400 uppercase">Max Recovery</p>
            <p className="text-3xl font-bold text-amber-400">{maxRecovery}</p>
            <p className="mt-1 text-xs text-slate-500">With all correctional actions</p>
          </div>
          <div>
            <p className="mb-1 text-xs tracking-wider text-slate-400 uppercase">Media Sentiment</p>
            <p className="text-3xl font-bold text-rose-400">{sentiment.weightedAverageCompound}</p>
            <p className="mt-1 text-xs text-slate-500">VADER weighted avg ({sentiment.totalArticles} articles)</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="gap-8">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-2 rounded-none border-b border-border bg-transparent p-0 pb-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="h-auto flex-none gap-2 rounded-lg border-0 bg-muted/50 px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-muted data-[state=active]:bg-teal-600 data-[state=active]:text-white data-[state=active]:shadow-md"
              >
                <Icon aria-hidden="true" className="size-4" />
                {tab.label}
              </TabsTrigger>
            );
          })}
        </TabsList>
        <TabsContent value="overview" className={panelClass}>
          <OverviewTab />
        </TabsContent>
        <TabsContent value="dimensions" className={panelClass}>
          <DimensionsTab />
        </TabsContent>
        <TabsContent value="uhnw" className={panelClass}>
          <UHNWFrameworksTab />
        </TabsContent>
        <TabsContent value="sentiment" className={panelClass}>
          <SentimentTab />
        </TabsContent>
        <TabsContent value="crisis" className={panelClass}>
          <CrisisTab />
        </TabsContent>
        <TabsContent value="correctional" className={panelClass}>
          <CorrectionalTab />
        </TabsContent>
        <TabsContent value="citations" className={panelClass}>
          <CitationsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ─── Overview ───

export function OverviewTab() {
  return (
    <div className="space-y-6">
      <SectionHeader icon={BookOpen} title="Framework Overview" subtitle="How we measure credibility — and why it matters" />
      <div className="p-6">
        <p className="leading-relaxed text-foreground">{methodologyDescriptions.overview}</p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <CollapsibleSection title="Composite Score Methodology" defaultOpen>
          <p className="text-sm leading-relaxed text-muted-foreground">{methodologyDescriptions.compositeScore}</p>
        </CollapsibleSection>
        <CollapsibleSection title="Sentiment Analysis Methodology" defaultOpen>
          <p className="text-sm leading-relaxed text-muted-foreground">{methodologyDescriptions.sentimentAnalysis}</p>
        </CollapsibleSection>
        <CollapsibleSection title="Crisis Assessment Methodology" defaultOpen>
          <p className="text-sm leading-relaxed text-muted-foreground">{methodologyDescriptions.crisisAssessment}</p>
        </CollapsibleSection>
        <CollapsibleSection title="Correctional Path Methodology" defaultOpen>
          <p className="text-sm leading-relaxed text-muted-foreground">{methodologyDescriptions.correctionalPath}</p>
        </CollapsibleSection>
      </div>

      <div className="border-l-4 border-teal-500 p-6">
        <h3 className="mb-2 flex items-center gap-2 font-semibold text-foreground">
          <Scale aria-hidden="true" className="size-4 text-teal-600" />
          Balance Statement
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{methodologyDescriptions.balanceStatement}</p>
      </div>

      <div className="bg-muted/30 p-6">
        <h3 className="mb-2 flex items-center gap-2 font-semibold text-foreground">
          <AlertTriangle aria-hidden="true" className="size-4 text-amber-600" />
          Limitations & Disclaimers
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{methodologyDescriptions.limitations}</p>
      </div>

      <div className="p-6">
        <h3 className="mb-4 font-semibold text-foreground">Score Interpretation Scale (RepTrak-Adapted)</h3>
        <div className="space-y-3">
          {scoreRanges.map((range) => {
            const c = rangeClasses(range.color);
            return (
              <div key={range.label} className="flex items-center gap-4">
                <div className="w-20 shrink-0 text-right">
                  <span className={cn("font-mono text-sm font-bold", c.text)}>
                    {range.min}-{range.max}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <div className={cn("size-3 rounded-full", c.dot)} />
                    <span className={cn("text-sm font-semibold", c.text)}>{range.label}</span>
                    {composite >= range.min && composite <= range.max && (
                      <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-700">← Current</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{range.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── 7 Dimensions ───

export function DimensionsTab() {
  return (
    <div className="space-y-6">
      <SectionHeader
        icon={BarChart3}
        title="7 Reputation Dimensions"
        subtitle="Adapted from RepTrak Model (Fombrun et al., 2015) + Harris Poll RQ (Fombrun et al., 2000)"
      />
      <div className="p-6">
        <h3 className="mb-4 font-semibold text-foreground">Dimension Weights in Composite Score</h3>
        <div className="space-y-3">
          {dimensionsByWeight.map((dim) => {
            const c = rangeClasses(getScoreRange(dim.currentScore).color);
            return (
              <div key={dim.id} className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-foreground">{dim.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{dim.weight}% weight</span>
                    <span className={cn("font-bold", c.text)}>{dim.currentScore}/100</span>
                  </div>
                </div>
                <div className="relative h-3 overflow-hidden rounded-full bg-muted">
                  <div className={cn("h-full rounded-full transition-all duration-500", c.barSoft)} style={{ width: `${dim.preCrisisScore}%` }} />
                  <div
                    className={cn("absolute top-0 left-0 h-full rounded-full transition-all duration-500", c.bar)}
                    style={{ width: `${dim.currentScore}%` }}
                  />
                </div>
                <div className="flex flex-wrap justify-between gap-x-3 text-xs text-muted-foreground">
                  <span>
                    Crisis impact: {dim.crisisImpact > 0 ? "+" : ""}
                    {dim.crisisImpact} pts
                  </span>
                  <span>Recovery potential: +{dim.correctionalPotential} pts</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        {dimensionsByWeight.map((dim) => {
          const range = getScoreRange(dim.currentScore);
          const c = rangeClasses(range.color);
          return (
            <CollapsibleSection key={dim.id} title={`${dim.name} — ${dim.currentScore}/100 (${range.label})`}>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">{dim.description}</p>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  <div className="rounded-lg bg-muted/30 p-3 text-center">
                    <p className={cn("text-2xl font-bold", c.text)}>{dim.currentScore}</p>
                    <p className="text-xs text-muted-foreground">Current Score</p>
                  </div>
                  <div className="rounded-lg bg-muted/30 p-3 text-center">
                    <p className="text-2xl font-bold text-slate-500">{dim.preCrisisScore}</p>
                    <p className="text-xs text-muted-foreground">Pre-Crisis</p>
                  </div>
                  <div className="rounded-lg bg-muted/30 p-3 text-center">
                    <p className="text-2xl font-bold text-rose-500">{dim.crisisImpact}</p>
                    <p className="text-xs text-muted-foreground">Crisis Impact</p>
                  </div>
                  <div className="rounded-lg bg-muted/30 p-3 text-center">
                    <p className="text-2xl font-bold text-emerald-500">+{dim.correctionalPotential}</p>
                    <p className="text-xs text-muted-foreground">Recovery Potential</p>
                  </div>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Academic Source</p>
                  <p className="text-sm text-foreground">{dim.source}</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Attributes Measured</p>
                  <div className="flex flex-wrap gap-2">
                    {dim.attributes.map((attr) => (
                      <span key={attr} className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                        {attr}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-border pt-3">
                  <p className="mb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Scoring Rationale</p>
                  <p className="text-sm leading-relaxed text-foreground">{dim.rationale}</p>
                </div>
              </div>
            </CollapsibleSection>
          );
        })}
      </div>
    </div>
  );
}

// ─── Sentiment ───

export function SentimentTab() {
  return (
    <div className="space-y-6">
      <SectionHeader icon={Scale} title="VADER Sentiment Analysis" subtitle="Media sentiment scoring based on Hutto & Gilbert (2014)" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <div className="p-4 text-center">
          <p className="text-3xl font-bold text-foreground">{sentiment.totalArticles}</p>
          <p className="text-xs text-muted-foreground">Articles Analyzed</p>
        </div>
        <div className="p-4 text-center">
          <p className="text-3xl font-bold text-rose-500">{sentiment.weightedAverageCompound}</p>
          <p className="text-xs text-muted-foreground">Weighted Avg Compound</p>
        </div>
        <div className="p-4 text-center">
          <p className="text-3xl font-bold text-rose-500">{sentiment.damagingCount}</p>
          <p className="text-xs text-muted-foreground">Damaging ({sentiment.damagingRatio}%)</p>
        </div>
        <div className="p-4 text-center">
          <p className="text-3xl font-bold text-emerald-500">{sentiment.beneficialCount}</p>
          <p className="text-xs text-muted-foreground">Beneficial</p>
        </div>
        <div className="p-4 text-center">
          <p className="text-3xl font-bold text-slate-500">{sentiment.neutralCount}</p>
          <p className="text-xs text-muted-foreground">Neutral</p>
        </div>
      </div>

      <div className="border-l-4 border-cyan-500 p-6">
        <h3 className="mb-2 font-semibold text-foreground">How VADER Scoring Works</h3>
        <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
          VADER (Valence Aware Dictionary and sEntiment Reasoner) is a lexicon and rule-based sentiment analysis tool from Georgia Tech. It
          produces four scores for each text: positive, negative, neutral (proportions summing to 1.0), and a compound score (-1.0 to +1.0)
          that normalizes the overall sentiment. Thresholds: Positive ≥ 0.05, Neutral between -0.05 and 0.05, Negative ≤ -0.05.
        </p>
        <p className="text-xs text-muted-foreground">
          Source: Hutto, C.J. & Gilbert, E.E. (2014). &ldquo;VADER: A Parsimonious Rule-based Model for Sentiment Analysis of Social Media
          Text.&rdquo; AAAI ICWSM.
          <a
            href="https://github.com/cjhutto/vaderSentiment"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 text-teal-600"
          >
            GitHub <ExternalLink aria-hidden="true" className="size-3" />
          </a>
        </p>
      </div>

      <div className="overflow-hidden">
        <div className="border-b border-border px-6 py-4">
          <h3 className="font-semibold text-foreground">Article-Level Sentiment Scores</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/30 text-left">
                <th className="px-4 py-3 font-medium text-muted-foreground">Article</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Source (Tier)</th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">Compound</th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">Pos</th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">Neg</th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">Impact</th>
              </tr>
            </thead>
            <tbody>
              {sentimentByCompound.map((article) => (
                <tr key={article.articleId} className="border-b border-border hover:bg-muted/20">
                  <td className="px-4 py-3">
                    <p className="text-xs leading-tight font-medium text-foreground">{article.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {article.date} · {article.topic}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs">{article.source}</span>
                    <span className={cn("ml-1 rounded-full px-1.5 py-0.5 text-xs", TIER_PILL[article.sourceTier] ?? "bg-gray-100 text-gray-600")}>
                      T{article.sourceTier}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={cn(
                        "font-mono font-bold",
                        article.vaderCompound <= -0.05 ? "text-rose-600" : article.vaderCompound >= 0.05 ? "text-emerald-600" : "text-slate-500",
                      )}
                    >
                      {article.vaderCompound > 0 ? "+" : ""}
                      {article.vaderCompound.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center text-xs text-emerald-600">{article.vaderPositive.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-xs text-rose-600">{article.vaderNegative.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn("rounded-full px-2 py-0.5 text-xs", IMPACT_PILL[article.reputationImpact] ?? "bg-slate-100 text-slate-600")}>
                      {article.reputationImpact}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-6">
        <h3 className="mb-3 font-semibold text-foreground">Source Credibility Tiers</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-blue-50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">T1</span>
              <span className="text-sm font-semibold text-blue-900">Tier 1 — 3x Weight</span>
            </div>
            <p className="text-xs text-blue-800">{methodologyCopy.sourceTiers.t1}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">T2</span>
              <span className="text-sm font-semibold text-slate-900">Tier 2 — 2x Weight</span>
            </div>
            <p className="text-xs text-slate-700">{methodologyCopy.sourceTiers.t2}</p>
          </div>
          <div className="rounded-lg bg-gray-50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs font-bold text-gray-600">T3</span>
              <span className="text-sm font-semibold text-gray-800">Tier 3 — 1x Weight</span>
            </div>
            <p className="text-xs text-gray-600">{methodologyCopy.sourceTiers.t3}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SCCT crisis ───

const roseUpper = "rounded-full bg-rose-100 px-3 py-1 text-sm font-bold text-rose-700 uppercase";

export function CrisisTab() {
  const a = epsteinCrisisAssessment;
  return (
    <div className="space-y-6">
      <SectionHeader icon={AlertTriangle} title="SCCT Crisis Assessment" subtitle="Situational Crisis Communication Theory (Coombs, 2007)" />
      <div className="border-l-4 border-rose-500 p-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Crisis Classification</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs tracking-wider text-muted-foreground uppercase">Crisis Type</p>
                <p className="text-sm font-medium text-foreground">{a.crisisType}</p>
              </div>
              <div>
                <p className="text-xs tracking-wider text-muted-foreground uppercase">SCCT Cluster</p>
                <span className={roseUpper}>{a.cluster}</span>
              </div>
              <div>
                <p className="text-xs tracking-wider text-muted-foreground uppercase">Attribution Level</p>
                <span className={roseUpper}>{a.attributionLevel}</span>
              </div>
              <div>
                <p className="text-xs tracking-wider text-muted-foreground uppercase">Reputational Threat</p>
                <span className={roseUpper}>{a.reputationalThreat}</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Amplifying Factors</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs tracking-wider text-muted-foreground uppercase">Crisis History</p>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-sm font-bold",
                    a.crisisHistory ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700",
                  )}
                >
                  {a.crisisHistory ? "Yes — Intensifies Threat" : "No"}
                </span>
              </div>
              <div>
                <p className="mt-2 text-xs tracking-wider text-muted-foreground uppercase">Crisis History Details</p>
                <p className="text-sm text-foreground">{a.crisisHistoryDetails}</p>
              </div>
              <div>
                <p className="text-xs tracking-wider text-muted-foreground uppercase">Prior Relational Reputation</p>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-700 capitalize">{a.priorRelationalReputation}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="mb-3 font-semibold text-foreground">SCCT-Recommended Response Strategy</h3>
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-teal-50 p-4">
            <p className="mb-1 text-xs tracking-wider text-teal-600 uppercase">Primary Strategy</p>
            <p className="text-lg font-bold text-teal-800 uppercase">{a.recommendedPrimaryStrategy}</p>
            <p className="mt-1 text-xs text-teal-700">Full responsibility, compensation, corrective action</p>
          </div>
          <div className="rounded-lg bg-cyan-50 p-4">
            <p className="mb-1 text-xs tracking-wider text-cyan-600 uppercase">Secondary Strategy</p>
            <p className="text-lg font-bold text-cyan-800 uppercase">{a.recommendedSecondaryStrategy}</p>
            <p className="mt-1 text-xs text-cyan-700">Remind of past good works, ingratiation, victimage</p>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{a.strategyRationale}</p>
      </div>

      <div className="p-6">
        <h3 className="mb-4 font-semibold text-foreground">Prescribed Response Actions</h3>
        <div className="space-y-4">
          {a.responseActions.map((action) => (
            <div key={action.action} className="rounded-lg border border-border p-4">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-bold uppercase",
                      action.strategy === "rebuild" ? "bg-teal-100 text-teal-700" : "bg-cyan-100 text-cyan-700",
                    )}
                  >
                    {action.strategy}
                  </span>
                  <h4 className="text-sm font-semibold text-foreground">{action.action}</h4>
                </div>
                <span className={cn("rounded-full px-2 py-0.5 text-xs", STATUS_PILL[action.status] ?? "bg-slate-100 text-slate-600")}>
                  {action.status}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{action.description}</p>
              <p className="mt-2 text-xs font-medium text-teal-600">Estimated Impact: {action.impactEstimate}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-muted/20 p-6">
        <h3 className="mb-4 font-semibold text-foreground">SCCT Decision Framework</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-emerald-50 p-4 text-center">
            <p className="font-bold text-emerald-800">Victim Cluster</p>
            <p className="mt-1 text-xs text-emerald-700">Natural disaster, rumor, workplace violence</p>
            <p className="mt-2 text-xs text-emerald-600">Mild threat → Deny/Diminish</p>
          </div>
          <div className="rounded-lg bg-amber-50 p-4 text-center">
            <p className="font-bold text-amber-800">Accidental Cluster</p>
            <p className="mt-1 text-xs text-amber-700">Technical error, product harm, challenges</p>
            <p className="mt-2 text-xs text-amber-600">Moderate threat → Diminish/Rebuild</p>
          </div>
          <div className="rounded-lg border-2 border-rose-300 bg-rose-50 p-4 text-center">
            <p className="font-bold text-rose-800">Intentional Cluster ← CURRENT</p>
            <p className="mt-1 text-xs text-rose-700">Organizational misdeed, human error, deception</p>
            <p className="mt-2 text-xs text-rose-600">Severe threat → REBUILD required</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Correctional path ───

const CORRECTIONAL_CATEGORIES = [
  { id: "transparency", label: "Transparency", icon: Lightbulb },
  { id: "accountability", label: "Accountability", icon: Shield },
  { id: "positive-impact", label: "Positive Impact", icon: Target },
  { id: "third-party-validation", label: "Third-Party Validation", icon: CheckCircle2 },
  { id: "governance-reform", label: "Governance Reform", icon: Scale },
];

export function CorrectionalTab() {
  const n = methodologyCopy.correctionalCount;
  return (
    <div className="space-y-6">
      <SectionHeader
        icon={TrendingUp}
        title="Correctional Path Framework"
        subtitle="Evidence-based actions for reputation recovery (SCCT + Benoit Image Repair Theory)"
      />
      <div className="p-6">
        <h3 className="mb-4 font-semibold text-foreground">3-Year Recovery Projection</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/30 text-left">
                <th className="px-4 py-3 font-medium text-muted-foreground">Timeline</th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">Natural Recovery</th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">With Actions</th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">Without Actions</th>
              </tr>
            </thead>
            <tbody>
              {recoveryProjections.map((proj) => (
                <tr key={proj.month} className="border-b border-border">
                  <td className="px-4 py-3 font-medium text-foreground">{proj.label}</td>
                  <td className="px-4 py-3 text-center">
                    <span className="font-mono text-slate-600">{proj.baselineScore}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="font-mono font-bold text-emerald-600">{proj.withActionsScore}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="font-mono text-rose-600">{proj.withoutActionsScore}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Projections based on SCCT crisis recovery timelines and RepTrak longitudinal studies. &ldquo;Natural Recovery&rdquo; assumes no new
          crises and normal media cycle decay. &ldquo;With Actions&rdquo; assumes implementation of all {n} correctional actions. &ldquo;Without
          Actions&rdquo; assumes continued inaction with potential for new revelations.
        </p>
      </div>

      <div className="bg-linear-to-r from-teal-50 to-cyan-50 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-foreground">Total Recovery Potential</h3>
            <p className="text-sm text-muted-foreground">If all {n} correctional actions are implemented</p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold text-teal-700">+{totalRecoveryPotential}</p>
            <p className="text-sm text-teal-600">points to composite score</p>
          </div>
        </div>
      </div>

      {CORRECTIONAL_CATEGORIES.map((cat) => {
        const actions = correctionalActions.filter((a) => a.category === cat.id);
        if (actions.length === 0) return null;
        const Icon = cat.icon;
        return (
          <div key={cat.id} className="space-y-3">
            <div className="flex items-center gap-2">
              <Icon aria-hidden="true" className="size-5 text-teal-600" />
              <h3 className="font-semibold text-foreground">{cat.label} Actions</h3>
              <span className="text-xs text-muted-foreground">({actions.length} actions)</span>
            </div>
            {actions.map((action) => (
              <div key={action.id} className="p-5">
                <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-foreground">{action.title}</h4>
                  <div className="flex items-center gap-2">
                    <span className={cn("rounded-full px-2 py-0.5 text-xs", DIFFICULTY_PILL[action.difficulty])}>{action.difficulty} difficulty</span>
                    <span className="rounded-full bg-teal-100 px-2 py-0.5 text-xs font-bold text-teal-700">+{action.estimatedImpact} pts</span>
                  </div>
                </div>
                <p className="mb-3 text-sm text-muted-foreground">{action.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock aria-hidden="true" className="size-3" /> {action.timeframe}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target aria-hidden="true" className="size-3" /> Affects: {action.affectedDimensions.join(", ")}
                  </span>
                </div>
                <div className="mt-2 border-t border-border pt-2">
                  <p className="text-xs text-teal-700 italic">{action.academicBasis}</p>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

// ─── Citations ───

const OPEN_SOURCE_TOOLS = [
  { label: "VADER", href: "https://github.com/cjhutto/vaderSentiment", text: "github.com/cjhutto/vaderSentiment" },
  { label: "GDELT", href: "https://www.gdeltproject.org", text: "gdeltproject.org" },
  { label: "MSCI ESG", href: "https://www.msci.com/esg-ratings-methodology", text: "msci.com/esg-ratings-methodology" },
];

export function CitationsTab() {
  return (
    <div className="space-y-6">
      <SectionHeader icon={FileText} title="Academic Citations" subtitle="Peer-reviewed sources underpinning this framework" />
      <div className="space-y-4">
        {citations.map((cite) => (
          <div key={cite.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="rounded-full bg-teal-100 px-2 py-0.5 text-xs font-bold text-teal-700">{cite.shortName}</span>
                  <span className="text-xs text-muted-foreground">{cite.year}</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{cite.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{cite.authors}</p>
                <p className="mt-1 text-xs text-muted-foreground italic">
                  {cite.journal}
                  {cite.volume && `, ${cite.volume}`}
                  {cite.pages && `, pp. ${cite.pages}`}
                </p>
              </div>
              <div className="flex gap-2">
                {cite.doi && (
                  <a
                    href={`https://doi.org/${cite.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`DOI for ${cite.shortName}`}
                    className="text-teal-600 hover:text-teal-700"
                  >
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                )}
                {cite.url && (
                  <a
                    href={cite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Source for ${cite.shortName}`}
                    className="text-teal-600 hover:text-teal-700"
                  >
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-muted/20 p-6">
        <h3 className="mb-2 font-semibold text-foreground">Open Source Tools Referenced</h3>
        <div className="space-y-3">
          {OPEN_SOURCE_TOOLS.map((tool) => (
            <div key={tool.label} className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700">{tool.label}</span>
              <a href={tool.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-teal-600 hover:underline">
                {tool.text} <ExternalLink aria-hidden="true" className="size-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── UHNW frameworks ───

function MetricsAndStrengths({ framework }: { framework: UHNWFramework }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <h4 className="mb-2 text-sm font-semibold text-foreground">Key Metrics</h4>
        <ul className="space-y-1">
          {framework.keyMetrics.map((metric) => (
            <li key={metric} className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="size-1.5 shrink-0 rounded-full bg-teal-500" />
              {metric}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="mb-2 text-sm font-semibold text-foreground">Strengths</h4>
        <ul className="space-y-1">
          {framework.strengths.map((s) => (
            <li key={s} className="flex items-start gap-2 text-xs text-muted-foreground">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-emerald-500" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Relevance({ text }: { text: string }) {
  return (
    <div className="rounded-lg border border-teal-200 bg-teal-50 p-4">
      <h4 className="mb-1 flex items-center gap-2 text-sm font-semibold text-teal-700">
        <Lightbulb aria-hidden="true" className="size-4" />
        Relevance to This Portfolio
      </h4>
      <p className="text-sm leading-relaxed text-teal-600">{text}</p>
    </div>
  );
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <span className={cn("rounded-full px-2 py-0.5 text-xs font-bold", categoryClasses(category).badge)}>{frameworkCategories[category]?.label}</span>
  );
}

const STAGGER = ["", "delay-50", "delay-100", "delay-150", "delay-200", "delay-250", "delay-300"];

export function UHNWFrameworksTab() {
  const featured = uhnwFrameworks.filter((f) => f.id === methodologyCopy.featuredFrameworkId);
  const others = uhnwFrameworks.filter((f) => f.id !== methodologyCopy.featuredFrameworkId);
  return (
    <div className="space-y-6">
      <SectionHeader
        icon={Target}
        title="UHNW Impact Measurement Frameworks"
        subtitle="Industry-standard tools used by ultra-high-net-worth family offices to measure social and environmental impact"
      />
      <div className="p-4">
        <div className="flex flex-wrap gap-3">
          {Object.entries(frameworkCategories).map(([key, cat]) => (
            <div key={key} className="flex items-center gap-2">
              <div className={cn("size-3 rounded-full", categoryClasses(key).dot)} />
              <span className="text-xs text-muted-foreground">{cat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {featured.map((framework) => (
        <div
          key={framework.id}
          className={cn("animate-in border-l-4 p-6 fade-in slide-in-from-bottom-5", categoryClasses(framework.category).border)}
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <CategoryBadge category={framework.category} />
                <span className="text-xs text-muted-foreground">Est. {framework.year}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground">{framework.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{framework.developer}</p>
            </div>
            <a
              href={framework.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${framework.shortName} website`}
              className="text-teal-600 transition-colors hover:text-teal-500"
            >
              <ExternalLink aria-hidden="true" className="size-5" />
            </a>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-foreground/80">{framework.description}</p>
          <div className="mb-4 rounded-lg bg-muted/30 p-4">
            <h4 className="mb-2 text-sm font-semibold text-foreground">Methodology</h4>
            <p className="text-sm leading-relaxed text-muted-foreground">{framework.methodology}</p>
          </div>
          <div className="mb-4">
            <MetricsAndStrengths framework={framework} />
          </div>
          <Relevance text={framework.relevanceToPortfolio} />
          <div className="mt-3 text-xs text-muted-foreground italic">{framework.citation}</div>
        </div>
      ))}

      <ExpandGroup>
        <div className="space-y-4">
          {others.map((framework, index) => (
            <ExpandItem
              key={framework.id}
              id={framework.id}
              className={cn("animate-in overflow-hidden fill-mode-both fade-in slide-in-from-bottom-5", STAGGER[index] ?? "delay-300")}
              header={
                <>
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <CategoryBadge category={framework.category} />
                    <span className="text-xs text-muted-foreground">
                      {framework.developer} · {framework.year}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-foreground">{framework.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{framework.description}</p>
                </>
              }
              body={
                <>
                  <div className="rounded-lg bg-muted/30 p-4">
                    <h4 className="mb-2 text-sm font-semibold text-foreground">Methodology</h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">{framework.methodology}</p>
                  </div>
                  <MetricsAndStrengths framework={framework} />
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-foreground">Limitations</h4>
                      <ul className="space-y-1">
                        {framework.limitations.map((l) => (
                          <li key={l} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <AlertTriangle aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-amber-500" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-foreground">Use Case</h4>
                      <p className="text-sm leading-relaxed text-muted-foreground">{framework.useCase}</p>
                    </div>
                  </div>
                  <Relevance text={framework.relevanceToPortfolio} />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground italic">{framework.citation}</span>
                    <a
                      href={framework.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-teal-600 hover:underline"
                    >
                      Learn more <ExternalLink aria-hidden="true" className="size-3" />
                    </a>
                  </div>
                </>
              }
            />
          ))}
        </div>
      </ExpandGroup>

      <div className="border-l-4 border-teal-500 p-6">
        <h3 className="mb-2 flex items-center gap-2 font-semibold text-foreground">
          <Scale aria-hidden="true" className="size-4 text-teal-600" />
          Framework Integration Strategy
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{methodologyCopy.integrationNote}</p>
      </div>
    </div>
  );
}
