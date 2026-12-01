import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Hash,
  Camera,
  Briefcase,
  MessageSquare,
  Minus,
  Radio,
  Scale,
  Shield,
  ThumbsDown,
  ThumbsUp,
  TrendingDown,
  TrendingUp,
  AtSign,
  Users,
  PlaySquare,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PressItem, SourcePlatform } from "@/lib/content/brockfolio/reputation-data";
import { reputationCrisis, reputationView } from "@/lib/content/brockfolio/pages/reputation";
import { bf } from "../nav";
import { Button } from "../ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";
import { AllTabTrigger, PlatformFilterItem, PlatformFilterProvider, PlatformRow } from "./reputation-client";

// The Manus app's Reputation page (client/src/pages/Reputation.tsx, route "/reputation") as a Server
// Component. Its light card styling is kept as it was. The platform filter (click a table row, the
// "All" list narrows) is the only state: reputation-client.tsx, which only ever sees platform keys.
// This lucide version has no brand logos, so X/Twitter, YouTube, LinkedIn and Instagram use generic
// icons (AtSign, PlaySquare, Briefcase, Camera).
// framer-motion → CSS: card entrances are tw-animate classes with the app's delays. The impact
// meters' grow-from-zero bars are drawn at their final width.

const PLATFORM_ICONS: Record<SourcePlatform, LucideIcon> = {
  mainstream_media: Globe,
  crypto_media: Radio,
  reddit: MessageSquare,
  "4chan": Hash,
  twitter: AtSign,
  youtube: PlaySquare,
  podcast: Radio,
  linkedin: Briefcase,
  instagram: Camera,
  legal: Scale,
  government: Building,
  academic: FileText,
};

function PlatformIcon({ platform }: { platform: SourcePlatform }) {
  const Icon = PLATFORM_ICONS[platform];
  return <Icon aria-hidden="true" className="size-4" />;
}

const SENTIMENT_COLORS = {
  very_positive: "bg-emerald-500",
  positive: "bg-teal-500",
  neutral: "bg-slate-400",
  negative: "bg-amber-500",
  very_negative: "bg-rose-500",
};

const RISK_COLORS = {
  low: "text-emerald-600 bg-emerald-50",
  medium: "text-amber-600 bg-amber-50",
  high: "text-rose-600 bg-rose-50",
  critical: "text-rose-700 bg-rose-100",
};

const signClass = (v: number) => (v > 0 ? "text-emerald-600" : v < 0 ? "text-rose-600" : "text-slate-500");
const signed = (v: number) => `${v > 0 ? "+" : ""}${v.toFixed(1)}`;

function TrendIcon({ trend, className }: { trend: string; className?: string }) {
  if (trend === "improving") return <TrendingUp aria-hidden="true" className={cn("size-4 text-emerald-500", className)} />;
  if (trend === "declining") return <TrendingDown aria-hidden="true" className={cn("size-4 text-rose-500", className)} />;
  return <Minus aria-hidden="true" className={cn("size-4 text-slate-400", className)} />;
}

function ImpactMeter({ value, label }: { value: number; label: string }) {
  const percentage = (Math.abs(value) / 10) * 100;
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#926F89]">{label}</span>
        <span className={cn("font-semibold", signClass(value))}>{signed(value)}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div className="flex h-full">
          <div className="flex w-1/2 justify-end">
            {value < 0 && <div className="h-full rounded-l-full bg-rose-500" style={{ width: `${percentage}%` }} />}
          </div>
          <div className="w-px bg-slate-400" />
          <div className="w-1/2">
            {value > 0 && <div className="h-full rounded-r-full bg-emerald-500" style={{ width: `${percentage}%` }} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function PressCard({ item }: { item: PressItem }) {
  return (
    <div className="animate-in rounded-xl border border-[#D9C0B9]/30 bg-white p-4 transition-shadow duration-500 fade-in slide-in-from-bottom-2 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#F0E1DC] p-1.5 text-[#5670A3]">
              <PlatformIcon platform={item.platform} />
            </span>
            <span className="text-xs text-[#926F89]">{item.source}</span>
            <span className="text-xs text-[#926F89]">•</span>
            <span className="text-xs text-[#926F89]">{item.date}</span>
            <span className={cn("rounded-full px-2 py-0.5 text-xs", RISK_COLORS[item.riskLevel])}>{item.riskLevel}</span>
          </div>
          <h3 className="mb-2 line-clamp-2 font-semibold text-[#181D45]">{item.title}</h3>
          <p className="mb-3 line-clamp-2 text-sm text-[#926F89]">{item.snippet}</p>
          <div className="grid grid-cols-2 gap-3">
            <ImpactMeter value={item.portfolioImpact} label="Portfolio Impact" />
            <ImpactMeter value={item.reputationImpact} label="Reputation Impact" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-[#D9C0B9]/20 pt-3">
            <div className="flex items-center gap-1 text-xs text-[#926F89]">
              <Eye aria-hidden="true" className="size-3" />
              <span>{(item.reach / 1000).toFixed(0)}K reach</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-[#926F89]">
              <Users aria-hidden="true" className="size-3" />
              <span>{item.amplification} shares</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-[#926F89]">
              <Shield aria-hidden="true" className="size-3" />
              <span>{item.sourceCredibility}/10 credibility</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className={cn("size-3 rounded-full", SENTIMENT_COLORS[item.sentiment])} />
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open article"
            className="rounded-lg p-2 text-[#5670A3] transition-colors hover:bg-[#F0E1DC]"
          >
            <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      {item.actionRequired && item.suggestedResponse && (
        <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3">
          <div className="flex items-start gap-2">
            <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-600" />
            <div>
              <p className="mb-1 text-xs font-semibold text-amber-700">Action Required</p>
              <p className="text-xs text-amber-600">{item.suggestedResponse}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-3 rounded-lg bg-[#F0E1DC]/30 p-3">
        <p className="text-xs text-[#926F89]">
          <span className="font-semibold text-[#181D45]">Key Takeaway:</span> {item.keyTakeaway}
        </p>
      </div>
    </div>
  );
}

const SENTIMENT_BAR = [
  { key: "veryPositive", label: "Very Positive", color: "bg-emerald-500" },
  { key: "positive", label: "Positive", color: "bg-teal-500" },
  { key: "neutral", label: "Neutral", color: "bg-slate-400" },
  { key: "negative", label: "Negative", color: "bg-amber-500" },
  { key: "veryNegative", label: "Very Negative", color: "bg-rose-500" },
] as const;

const TH = "px-4 py-3 text-xs font-semibold tracking-wider text-[#926F89] uppercase";

export function ReputationPage() {
  const { metrics, platforms, pressItems, weightedImpact, actionItems, highRiskItems } = reputationView;
  const c = reputationCrisis;

  return (
    <PlatformFilterProvider>
      <div className="space-y-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-[#181D45]">Press & Reputation Intelligence</h1>
            <p className="mt-2 text-[#926F89]">Comprehensive media monitoring across all platforms with impact analysis</p>
          </div>
          <Button asChild variant="outline" size="sm" className="border-teal-300 text-teal-700 hover:bg-teal-50">
            <Link href={bf("/methodology")}>
              <BookOpen aria-hidden="true" className="mr-2 size-4" />
              View Methodology
            </Link>
          </Button>
        </div>

        {/* SCCT crisis alert */}
        <div className="animate-in rounded-xl border border-rose-200 bg-linear-to-r from-rose-50 to-amber-50 p-5 duration-500 fade-in slide-in-from-bottom-2">
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-rose-100 p-2">
              <AlertTriangle aria-hidden="true" className="size-5 text-rose-600" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="mb-1 font-semibold text-rose-800">{c.title}</h3>
              <p className="mb-2 text-sm text-rose-700">
                {c.bodyStart} <strong>{c.cluster}</strong> {c.bodyMiddle} <strong>{c.attribution}</strong>
                {c.bodyEnd}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <span className="rounded-full bg-rose-100 px-2 py-1 font-bold text-rose-700">{c.threat}</span>
                <span className="rounded-full bg-amber-100 px-2 py-1 font-bold text-amber-700">{c.history}</span>
                <Link href={bf("/methodology")} className="inline-flex items-center gap-1 text-teal-600 underline hover:text-teal-700">
                  View full SCCT assessment <ArrowRight aria-hidden="true" className="size-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Overall scores */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="animate-in rounded-xl bg-linear-to-br from-[#181D45] to-[#5670A3] p-6 text-white duration-500 fade-in slide-in-from-bottom-5">
            <p className="mb-1 text-sm text-[#D9C0B9]">Overall Reputation Score</p>
            <p className="text-4xl font-bold">{metrics.overallReputationScore}</p>
            <p className="mt-2 text-xs text-[#D9C0B9]">Out of 100</p>
            <div className="mt-2 flex items-center gap-1">
              <TrendIcon
                trend={metrics.thirtyDayTrend}
                className={
                  metrics.thirtyDayTrend === "declining"
                    ? "text-rose-400"
                    : metrics.thirtyDayTrend === "improving"
                      ? "text-emerald-400"
                      : "text-slate-400"
                }
              />
              <span className="text-xs text-[#D9C0B9]">{metrics.thirtyDayTrend} (30d)</span>
            </div>
          </div>

          <div className="animate-in rounded-xl border border-[#D9C0B9]/30 bg-white p-6 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
            <p className="mb-1 text-sm text-[#926F89]">Portfolio Credibility</p>
            <p className="text-4xl font-bold text-[#181D45]">{metrics.portfolioCredibilityScore}</p>
            <p className="mt-2 text-xs text-[#926F89]">Weighted by source credibility</p>
            <div className="mt-2">
              <ImpactMeter value={weightedImpact.portfolioImpact} label="Net Impact" />
            </div>
          </div>

          <div className="animate-in rounded-xl border border-[#D9C0B9]/30 bg-white p-6 delay-200 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
            <p className="mb-1 text-sm text-[#926F89]">Active Threats</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-bold text-rose-600">{metrics.activeThreats}</p>
              <span className="text-sm text-[#926F89]">high risk</span>
            </div>
            <p className="mt-2 text-xs text-[#926F89]">{metrics.monitoringItems} items monitoring</p>
            <div className="mt-2 flex items-center gap-2">
              <span className={cn("rounded-full px-2 py-0.5 text-xs", RISK_COLORS[metrics.currentRiskLevel])}>
                {metrics.currentRiskLevel} risk
              </span>
            </div>
          </div>

          <div className="animate-in rounded-xl border border-[#D9C0B9]/30 bg-white p-6 delay-300 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
            <p className="mb-1 text-sm text-[#926F89]">Actions Required</p>
            <p className="text-4xl font-bold text-amber-600">{metrics.urgentActions}</p>
            <p className="mt-2 text-xs text-[#926F89]">{metrics.pendingResponses} pending responses</p>
            <Button size="sm" className="mt-2 bg-amber-500 text-white hover:bg-amber-600">
              View Actions
            </Button>
          </div>
        </div>

        {/* Sentiment distribution */}
        <div className="animate-in rounded-xl border border-[#D9C0B9]/30 bg-white p-6 delay-400 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
          <h2 className="mb-4 text-lg font-semibold text-[#181D45]">Sentiment Distribution</h2>
          <div className="flex h-8 items-center gap-1 overflow-hidden rounded-lg">
            {SENTIMENT_BAR.map((s) => (
              <div
                key={s.key}
                className={cn("flex h-full items-center justify-center text-xs font-semibold text-white", s.color)}
                style={{ width: `${metrics.sentimentBreakdown[s.key]}%` }}
              >
                {metrics.sentimentBreakdown[s.key]}%
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#926F89]">
            {SENTIMENT_BAR.map((s) => (
              <div key={s.key} className="flex items-center gap-2">
                <div className={cn("size-3 rounded-full", s.color)} />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform analysis */}
        <div className="animate-in rounded-xl border border-[#D9C0B9]/30 bg-white p-6 delay-500 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
          <h2 className="mb-4 text-lg font-semibold text-[#181D45]">Platform Analysis</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#D9C0B9]/30">
                  <th className={cn(TH, "text-left")}>Platform</th>
                  <th className={cn(TH, "text-center")}>Mentions</th>
                  <th className={cn(TH, "text-center")}>Sentiment</th>
                  <th className={cn(TH, "text-center")}>Portfolio Impact</th>
                  <th className={cn(TH, "text-center")}>Reputation Impact</th>
                  <th className={cn(TH, "text-center")}>Credibility</th>
                  <th className={cn(TH, "text-center")}>Trend</th>
                  <th className={cn(TH, "text-center")}>Risk</th>
                </tr>
              </thead>
              <tbody>
                {platforms.map((p) => (
                  <PlatformRow
                    key={p.platform}
                    platform={p.platform}
                    className="cursor-pointer border-b border-[#D9C0B9]/10 hover:bg-[#F0E1DC]/20"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-[#F0E1DC] p-1.5 text-[#5670A3]">
                          <PlatformIcon platform={p.platform} />
                        </span>
                        <span className="font-medium whitespace-nowrap text-[#181D45]">{p.platformName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="font-semibold text-[#181D45]">{p.totalMentions}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {p.avgSentiment > 0 ? (
                          <ThumbsUp aria-hidden="true" className="size-4 text-emerald-500" />
                        ) : p.avgSentiment < 0 ? (
                          <ThumbsDown aria-hidden="true" className="size-4 text-rose-500" />
                        ) : (
                          <Minus aria-hidden="true" className="size-4 text-slate-400" />
                        )}
                        <span className={signClass(p.avgSentiment)}>{signed(p.avgSentiment)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={signClass(p.avgPortfolioImpact)}>{signed(p.avgPortfolioImpact)}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={signClass(p.avgReputationImpact)}>{signed(p.avgReputationImpact)}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center">
                        <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full rounded-full bg-[#5670A3]" style={{ width: `${p.credibilityWeight * 10}%` }} />
                        </div>
                        <span className="ml-2 text-xs text-[#926F89]">{p.credibilityWeight}/10</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <TrendIcon trend={p.trend} className="mx-auto" />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("rounded-full px-2 py-0.5 text-xs", RISK_COLORS[p.riskLevel])}>{p.riskLevel}</span>
                    </td>
                  </PlatformRow>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Narratives */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="animate-in rounded-xl border border-[#D9C0B9]/30 bg-white p-6 delay-600 duration-500 fill-mode-both fade-in slide-in-from-left-5">
            <div className="mb-4 flex items-center gap-2">
              <ThumbsUp aria-hidden="true" className="size-5 text-emerald-500" />
              <h2 className="text-lg font-semibold text-[#181D45]">Positive Narratives</h2>
            </div>
            <ul className="space-y-3">
              {metrics.positiveNarratives.map((n) => (
                <li key={n} className="flex items-start gap-2">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  <span className="text-sm text-[#181D45]">{n}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-in rounded-xl border border-[#D9C0B9]/30 bg-white p-6 delay-600 duration-500 fill-mode-both fade-in slide-in-from-right-5">
            <div className="mb-4 flex items-center gap-2">
              <ThumbsDown aria-hidden="true" className="size-5 text-rose-500" />
              <h2 className="text-lg font-semibold text-[#181D45]">Negative Narratives</h2>
            </div>
            <ul className="space-y-3">
              {metrics.negativeNarratives.map((n) => (
                <li key={n} className="flex items-start gap-2">
                  <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-rose-500" />
                  <span className="text-sm text-[#181D45]">{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recommendations */}
        <div className="animate-in rounded-xl bg-linear-to-r from-[#5670A3] to-[#181D45] p-6 text-white delay-700 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
          <h2 className="mb-4 text-lg font-semibold">Strategic Recommendations</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {metrics.recommendations.map((rec, i) => (
              <div key={rec} className="flex items-start gap-3 rounded-lg bg-white/10 p-4">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">{i + 1}</span>
                <span className="text-sm text-white/90">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Press items */}
        <Tabs defaultValue="all" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-[#181D45]">Recent Press Coverage</h2>
            <TabsList className="h-auto max-w-full flex-wrap bg-[#F0E1DC]">
              <AllTabTrigger>All</AllTabTrigger>
              <TabsTrigger value="action">Action Required ({actionItems.length})</TabsTrigger>
              <TabsTrigger value="risk">High Risk ({highRiskItems.length})</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="all" className="space-y-4">
            {pressItems.map((item) => (
              <PlatformFilterItem key={item.id} platform={item.platform}>
                <PressCard item={item} />
              </PlatformFilterItem>
            ))}
          </TabsContent>
          <TabsContent value="action" className="space-y-4">
            {actionItems.map((item) => (
              <PressCard key={item.id} item={item} />
            ))}
          </TabsContent>
          <TabsContent value="risk" className="space-y-4">
            {highRiskItems.map((item) => (
              <PressCard key={item.id} item={item} />
            ))}
          </TabsContent>
        </Tabs>

        <div className="border-t border-[#D9C0B9]/30 py-6 text-center">
          <p className="text-xs text-[#926F89]">
            © 2025 SIE Portfolio Intelligence™. All Rights Reserved.
            <br />
            Press monitoring powered by multi-source intelligence aggregation.
          </p>
        </div>
      </div>
    </PlatformFilterProvider>
  );
}
