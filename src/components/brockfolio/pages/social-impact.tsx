import {
  BarChart3,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Heart,
  Leaf,
  Mail,
  Minus,
  Newspaper,
  Target,
  ThumbsDown,
  ThumbsUp,
  Users,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  dealFlow,
  declinableDeals,
  declineReasons,
  dueDiligenceItems,
  esgDistribution,
  esgScoreRows,
  investmentApplications,
  mediaContact,
  portfolioESG,
  pressWithInvestment,
  socialImpactDealStats as deals,
  socialImpactPrStats as pr,
  socialImpactQuoteAuthor,
  socialImpactQuotes,
  socialImpactTotals as totals,
} from "@/lib/content/brockfolio/pages/social-impact";
import { Badge, Button, Card } from "../ui";
import { Progress, Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";
import { DeclineForm, EsgDistributionChart, EsgScoresChart, MissionQuoteBanner } from "./social-impact-client";

// The Manus app's Social Impact & Deal Flow page (client/src/pages/SocialImpact.tsx, route
// "/social-impact") as a Server Component: every table, card and checklist renders on the server after
// the gate. Client islands: the mission quote banner, the two ESG charts and the decline form
// (social-impact-client.tsx). The app computed an ESG radar data set it never drew; left out.
// framer-motion → CSS: header slide-down, banner zoom-in, sections fade up with the app's delays.
// The app's "executive-card" class had no CSS (no visual change). Phone fix: the 3-, 5- and 6-column
// stat grids, the 4-column checklist, the 6-column criteria row and the 3-column press kit stack to
// fewer columns under md (at 375px the app's fixed grids overflowed or squeezed text to one letter).

export const formatNumber = (num: number): string => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
  return num.toLocaleString();
};

export const formatSocialCurrency = (value: number) => {
  if (Math.abs(value) >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value.toLocaleString()}`;
};

export const scoreColor = (score: number) => (score >= 80 ? "text-emerald-600" : score >= 60 ? "text-amber-600" : "text-rose-600");

const ESG_RATING: Record<string, string> = {
  AAA: "bg-emerald-600 text-white",
  AA: "bg-emerald-500 text-white",
  A: "bg-teal-500 text-white",
  BBB: "bg-amber-500 text-white",
  BB: "bg-orange-500 text-white",
  B: "bg-orange-600 text-white",
  CCC: "bg-rose-600 text-white",
};

const DEAL_STATUS: Record<string, string> = {
  Pipeline: "bg-blue-100 text-blue-700",
  "Due Diligence": "bg-amber-100 text-amber-700",
  Negotiation: "bg-purple-100 text-purple-700",
  Closed: "bg-emerald-100 text-emerald-700",
  Declined: "bg-rose-100 text-rose-700",
  "Kicked Back": "bg-orange-100 text-orange-700",
};

const GRADE: Record<string, string> = {
  A: "bg-emerald-600 text-white",
  B: "bg-teal-500 text-white",
  C: "bg-amber-500 text-white",
  D: "bg-orange-500 text-white",
  F: "bg-rose-600 text-white",
};

const DD_STATUS: Record<string, string> = {
  Complete: "bg-emerald-100 text-emerald-700",
  "In Progress": "bg-amber-100 text-amber-700",
};

export function SentimentBadge({ sentiment }: { sentiment: string }) {
  if (sentiment === "Positive")
    return (
      <Badge className="bg-emerald-100 text-emerald-700">
        <ThumbsUp aria-hidden="true" className="mr-1 size-3" />
        Positive
      </Badge>
    );
  if (sentiment === "Negative")
    return (
      <Badge className="bg-rose-100 text-rose-700">
        <ThumbsDown aria-hidden="true" className="mr-1 size-3" />
        Negative
      </Badge>
    );
  return (
    <Badge className="bg-slate-100 text-slate-700">
      <Minus aria-hidden="true" className="mr-1 size-3" />
      Neutral
    </Badge>
  );
}

const TH = "px-4 py-3 text-xs font-semibold text-muted-foreground uppercase";
const FADE = "animate-in duration-500 fill-mode-both fade-in slide-in-from-bottom-5";

function SectionCard({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <Card className={cn("p-6", className)}>
      <h2 className="mb-4 font-serif text-lg font-semibold text-foreground">{title}</h2>
      {children}
    </Card>
  );
}

const CHECKLISTS: { title: string; icon: LucideIcon; iconClass: string; items: string[] }[] = [
  {
    title: "Legal & Corporate",
    icon: FileText,
    iconClass: "text-indigo-500",
    items: ["Certificate of Incorporation", "Bylaws/Operating Agreement", "Board Minutes", "Shareholder Agreements", "Stock Option Plans", "Cap Table"],
  },
  {
    title: "Financial",
    icon: BarChart3,
    iconClass: "text-emerald-500",
    items: ["Audited Financials", "Tax Returns (3 Years)", "Bank Statements", "Debt Schedule", "Revenue Projections", "Burn Rate Analysis"],
  },
  {
    title: "Operations",
    icon: Building2,
    iconClass: "text-amber-500",
    items: ["Customer Contracts", "Vendor Agreements", "Employee Contracts", "IP Assignments", "Patents/Trademarks", "409A Valuation"],
  },
  {
    title: "ESG Compliance",
    icon: Leaf,
    iconClass: "text-teal-500",
    items: ["ESG Policy", "Carbon Footprint Report", "Diversity Metrics", "Governance Structure", "Impact Measurement", "Data Privacy Compliance"],
  },
];

const PRESS_KIT: { title: string; text: string; icon: LucideIcon; iconClass: string; action: string }[] = [
  { title: "Portfolio Overview", text: "High-level summary of investments and impact", icon: FileText, iconClass: "text-teal-500", action: "Download PDF" },
  { title: "Impact Report", text: "ESG metrics, people affected, carbon credits", icon: BarChart3, iconClass: "text-emerald-500", action: "Download PDF" },
  { title: "Founder Bio", text: "Background, philosophy, and mission", icon: Users, iconClass: "text-amber-500", action: "Download PDF" },
  { title: "Investment Thesis", text: "Criteria, focus areas, and approach", icon: Globe, iconClass: "text-indigo-500", action: "Download PDF" },
  { title: "Press Releases", text: "Recent announcements and news", icon: Newspaper, iconClass: "text-rose-500", action: "View All" },
  { title: "Logo & Brand Assets", text: "High-res logos and brand guidelines", icon: Target, iconClass: "text-cyan-500", action: "Download ZIP" },
];

export function SocialImpactPage() {
  return (
    <div className="space-y-8">
      <div className="animate-in duration-500 fade-in slide-in-from-top-5">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Social Impact &amp; Deal Flow</h1>
        <p className="mt-1 font-sans text-muted-foreground">ESG framework, reputation tracking, and investment pipeline</p>
      </div>

      <div className="animate-in duration-600 fade-in zoom-in-98">
        <MissionQuoteBanner quotes={socialImpactQuotes} author={socialImpactQuoteAuthor} />
      </div>

      <div className={cn(FADE, "delay-100")}>
        <Card className="border-0 bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 p-6 md:p-8">
          <div className="text-center">
            <p className="mb-2 text-sm tracking-widest text-emerald-100 uppercase">Social Impact Billionaire</p>
            <p className="font-serif text-6xl font-bold text-white md:text-7xl">{formatNumber(totals.peopleAffected)}</p>
            <p className="mt-2 text-2xl text-emerald-100">Lives Positively Impacted</p>
            <div className="mt-6 flex flex-wrap justify-center gap-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-white">{formatNumber(totals.carbonCredits)}</p>
                <p className="text-sm text-emerald-200">Carbon Credits</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">{totals.investments}</p>
                <p className="text-sm text-emerald-200">Impact Investments</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">{totals.avgEsg}</p>
                <p className="text-sm text-emerald-200">Avg ESG Score</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="esg" className="space-y-6">
        <TabsList className="h-auto flex-wrap bg-muted/50 p-1">
          <TabsTrigger value="esg" className="font-sans">ESG Framework</TabsTrigger>
          <TabsTrigger value="pr" className="font-sans">PR &amp; Reputation</TabsTrigger>
          <TabsTrigger value="dealflow" className="font-sans">Deal Flow</TabsTrigger>
          <TabsTrigger value="duediligence" className="font-sans">Due Diligence</TabsTrigger>
          <TabsTrigger value="applications" className="font-sans">Applications</TabsTrigger>
          <TabsTrigger value="marketing" className="font-sans">Portfolio Marketing</TabsTrigger>
        </TabsList>

        {/* ESG FRAMEWORK */}
        <TabsContent value="esg" className="space-y-6">
          <div className={cn(FADE, "grid grid-cols-1 gap-4 sm:grid-cols-3")}>
            <Card className="border-emerald-200 bg-linear-to-br from-emerald-50 to-green-50 p-6">
              <div className="mb-3 flex items-center gap-3">
                <Leaf aria-hidden="true" className="size-8 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-emerald-600">Environmental</p>
                  <p className="font-serif text-3xl font-bold text-emerald-700">{totals.environmental}</p>
                </div>
              </div>
              <p className="text-sm text-emerald-600">Primary focus investments</p>
            </Card>
            <Card className="border-amber-200 bg-linear-to-br from-amber-50 to-orange-50 p-6">
              <div className="mb-3 flex items-center gap-3">
                <Heart aria-hidden="true" className="size-8 text-amber-600" />
                <div>
                  <p className="text-sm font-medium text-amber-600">Social</p>
                  <p className="font-serif text-3xl font-bold text-amber-700">{totals.social}</p>
                </div>
              </div>
              <p className="text-sm text-amber-600">Primary focus investments</p>
            </Card>
            <Card className="border-indigo-200 bg-linear-to-br from-indigo-50 to-purple-50 p-6">
              <div className="mb-3 flex items-center gap-3">
                <Building2 aria-hidden="true" className="size-8 text-indigo-600" />
                <div>
                  <p className="text-sm font-medium text-indigo-600">Governance</p>
                  <p className="font-serif text-3xl font-bold text-indigo-700">{totals.governance}</p>
                </div>
              </div>
              <p className="text-sm text-indigo-600">Primary focus investments</p>
            </Card>
          </div>

          <div className={cn(FADE, "grid grid-cols-1 gap-6 delay-100 md:grid-cols-2")}>
            <SectionCard title="ESG Distribution">
              <div className="h-64">
                <EsgDistributionChart data={esgDistribution} />
              </div>
            </SectionCard>
            <SectionCard title="Portfolio ESG Scores">
              <div className="h-64">
                <EsgScoresChart data={esgScoreRows} />
              </div>
            </SectionCard>
          </div>

          <div className={cn(FADE, "delay-200")}>
            <SectionCard title="Investment ESG Mapping">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className={cn(TH, "text-left")}>Investment</th>
                      <th className={cn(TH, "text-center")}>Rating</th>
                      <th className={cn(TH, "text-center")}>E</th>
                      <th className={cn(TH, "text-center")}>S</th>
                      <th className={cn(TH, "text-center")}>G</th>
                      <th className={cn(TH, "text-center")}>Primary</th>
                      <th className={cn(TH, "text-right")}>People Affected</th>
                      <th className={cn(TH, "text-right")}>Carbon Credits</th>
                      <th className={cn(TH, "text-left")}>Value to Universe</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolioESG.map((inv) => (
                      <tr key={inv.investmentId} className="border-b border-border/50 hover:bg-muted/30">
                        <td className="px-4 py-4">
                          <p className="font-medium text-foreground">{inv.investmentName}</p>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Badge className={ESG_RATING[inv.esg.rating] ?? "bg-gray-500"}>{inv.esg.rating}</Badge>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="font-medium text-emerald-600">{inv.esg.environmental}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="font-medium text-amber-600">{inv.esg.social}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="font-medium text-indigo-600">{inv.esg.governance}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Badge variant="outline">{inv.esg.primaryCategory}</Badge>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="font-semibold text-teal-600">{formatNumber(inv.esg.peopleAffected)}</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-emerald-600">{formatNumber(inv.esg.carbonCredits || 0)}</span>
                        </td>
                        <td className="max-w-xs px-4 py-4 text-left">
                          <p className="truncate text-sm text-muted-foreground">{inv.esg.valueToUniverse}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          </div>
        </TabsContent>

        {/* PR & REPUTATION */}
        <TabsContent value="pr" className="space-y-6">
          <div className={cn(FADE, "grid grid-cols-2 gap-4 md:grid-cols-5")}>
            <Card className="p-5 text-center">
              <Newspaper aria-hidden="true" className="mx-auto mb-2 size-6 text-slate-500" />
              <p className="font-serif text-3xl font-bold text-foreground">{pr.total}</p>
              <p className="text-sm text-muted-foreground">Total Articles</p>
            </Card>
            <Card className="border-emerald-200 bg-emerald-50 p-5 text-center">
              <ThumbsUp aria-hidden="true" className="mx-auto mb-2 size-6 text-emerald-600" />
              <p className="font-serif text-3xl font-bold text-emerald-700">{pr.positive}</p>
              <p className="text-sm text-emerald-600">Positive</p>
            </Card>
            <Card className="border-rose-200 bg-rose-50 p-5 text-center">
              <ThumbsDown aria-hidden="true" className="mx-auto mb-2 size-6 text-rose-600" />
              <p className="font-serif text-3xl font-bold text-rose-700">{pr.negative}</p>
              <p className="text-sm text-rose-600">Negative</p>
            </Card>
            <Card className="p-5 text-center">
              <Globe aria-hidden="true" className="mx-auto mb-2 size-6 text-teal-500" />
              <p className="font-serif text-3xl font-bold text-foreground">{formatNumber(pr.totalReach)}</p>
              <p className="text-sm text-muted-foreground">Total Reach</p>
            </Card>
            <Card className="border-amber-200 bg-amber-50 p-5 text-center">
              <Target aria-hidden="true" className="mx-auto mb-2 size-6 text-amber-600" />
              <p className="font-serif text-3xl font-bold text-amber-700">{pr.curatedCount}</p>
              <p className="text-sm text-amber-600">Curated</p>
            </Card>
          </div>

          <div className={cn(FADE, "delay-100")}>
            <SectionCard title="Press Coverage">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className={cn(TH, "text-left")}>Article</th>
                      <th className={cn(TH, "text-left")}>Publication</th>
                      <th className={cn(TH, "text-left")}>Investment</th>
                      <th className={cn(TH, "text-center")}>Sentiment</th>
                      <th className={cn(TH, "text-right")}>Reach</th>
                      <th className={cn(TH, "text-center")}>Curated</th>
                      <th className={cn(TH, "text-left")}>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pressWithInvestment.map((article) => (
                      <tr key={article.id} className="border-b border-border/50 hover:bg-muted/30">
                        <td className="min-w-64 px-4 py-4">
                          <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 font-medium text-foreground hover:text-primary"
                          >
                            {article.title}
                            <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
                          </a>
                          <p className="mt-1 text-xs text-muted-foreground">{article.excerpt}</p>
                        </td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">{article.publication}</td>
                        <td className="px-4 py-4 text-sm">{article.investmentName}</td>
                        <td className="px-4 py-4 text-center">
                          <SentimentBadge sentiment={article.sentiment} />
                        </td>
                        <td className="px-4 py-4 text-right text-sm font-medium">{formatNumber(article.reach)}</td>
                        <td className="px-4 py-4 text-center">
                          {article.curated ? (
                            <CheckCircle2 aria-label="Curated" className="mx-auto size-5 text-emerald-500" />
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-sm whitespace-nowrap text-muted-foreground">{article.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          </div>
        </TabsContent>

        {/* DEAL FLOW */}
        <TabsContent value="dealflow" className="space-y-6">
          <div className={cn(FADE, "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6")}>
            <Card className="p-5 text-center">
              <p className="font-serif text-3xl font-bold text-foreground">{deals.total}</p>
              <p className="text-sm text-muted-foreground">Total Deals</p>
            </Card>
            <Card className="border-blue-200 bg-blue-50 p-5 text-center">
              <p className="font-serif text-3xl font-bold text-blue-700">{deals.pipeline}</p>
              <p className="text-sm text-blue-600">Pipeline</p>
            </Card>
            <Card className="border-amber-200 bg-amber-50 p-5 text-center">
              <p className="font-serif text-3xl font-bold text-amber-700">{deals.dueDiligence}</p>
              <p className="text-sm text-amber-600">Due Diligence</p>
            </Card>
            <Card className="border-purple-200 bg-purple-50 p-5 text-center">
              <p className="font-serif text-3xl font-bold text-purple-700">{deals.negotiation}</p>
              <p className="text-sm text-purple-600">Negotiation</p>
            </Card>
            <Card className="border-emerald-200 bg-emerald-50 p-5 text-center">
              <p className="font-serif text-3xl font-bold text-emerald-700">{deals.closed}</p>
              <p className="text-sm text-emerald-600">Closed</p>
            </Card>
            <Card className="border-rose-200 bg-rose-50 p-5 text-center">
              <p className="font-serif text-3xl font-bold text-rose-700">{deals.declined + deals.kickedBack}</p>
              <p className="text-sm text-rose-600">Declined/Kicked</p>
            </Card>
          </div>

          <div className={cn(FADE, "delay-100")}>
            <SectionCard title="Deal Pipeline">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className={cn(TH, "text-left")}>Company</th>
                      <th className={cn(TH, "text-left")}>Sector</th>
                      <th className={cn(TH, "text-left")}>Stage</th>
                      <th className={cn(TH, "text-right")}>Ask</th>
                      <th className={cn(TH, "text-right")}>Valuation</th>
                      <th className={cn(TH, "text-center")}>ESG</th>
                      <th className={cn(TH, "text-center")}>Criteria</th>
                      <th className={cn(TH, "text-center")}>Status</th>
                      <th className={cn(TH, "text-left")}>Source</th>
                      <th className={cn(TH, "text-left")}>Decline Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dealFlow.map((deal) => (
                      <tr key={deal.id} className="border-b border-border/50 hover:bg-muted/30">
                        <td className="px-4 py-4">
                          <p className="font-medium text-foreground">{deal.companyName}</p>
                          <p className="text-xs text-muted-foreground">{deal.leadContact}</p>
                        </td>
                        <td className="px-4 py-4 text-sm">{deal.sector}</td>
                        <td className="px-4 py-4">
                          <Badge variant="outline">{deal.stage}</Badge>
                        </td>
                        <td className="px-4 py-4 text-right font-medium">{formatSocialCurrency(deal.askAmount)}</td>
                        <td className="px-4 py-4 text-right text-sm text-muted-foreground">{formatSocialCurrency(deal.proposedValuation)}</td>
                        <td className="px-4 py-4 text-center">
                          {deal.esgScore ? <span className={cn("font-medium", scoreColor(deal.esgScore))}>{deal.esgScore}</span> : "-"}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={cn("font-medium", scoreColor(deal.criteriaScore))}>{deal.criteriaScore}%</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Badge className={DEAL_STATUS[deal.status] ?? "bg-gray-100"}>{deal.status}</Badge>
                        </td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">{deal.source}</td>
                        <td className="px-4 py-4 text-sm">
                          {deal.declineReason ? (
                            <div>
                              <Badge variant="outline" className="border-rose-200 text-rose-600">
                                {deal.declineReason}
                              </Badge>
                              {deal.declineNotes && <p className="mt-1 text-xs text-muted-foreground">{deal.declineNotes}</p>}
                            </div>
                          ) : (
                            "-"
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          </div>

          <div className={cn(FADE, "delay-200")}>
            <SectionCard title="Decline Investment Form">
              <DeclineForm deals={declinableDeals} reasons={declineReasons} />
            </SectionCard>
          </div>
        </TabsContent>

        {/* DUE DILIGENCE */}
        <TabsContent value="duediligence" className="space-y-6">
          <div className={FADE}>
            <SectionCard title="Due Diligence Checklist Template">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {CHECKLISTS.map((list) => (
                  <div key={list.title}>
                    <h3 className="mb-3 flex items-center gap-2 font-semibold text-foreground">
                      <list.icon aria-hidden="true" className={cn("size-4", list.iconClass)} />
                      {list.title}
                    </h3>
                    <div className="space-y-2">
                      {list.items.map((item) => (
                        <label key={item} className="flex items-center gap-2 text-sm">
                          <input type="checkbox" className="rounded border-gray-300" />
                          {item}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className={cn(FADE, "delay-100")}>
            <SectionCard title="Active Due Diligence">
              {dueDiligenceItems.map((item) => (
                <div key={item.investmentId} className="mb-4 rounded-lg border border-border p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{item.investmentName}</h3>
                      <p className="text-sm text-muted-foreground">
                        Assigned to: {item.assignedTo} | Due: {item.dueDate}
                      </p>
                    </div>
                    <Badge className={DD_STATUS[item.status] ?? "bg-rose-100 text-rose-700"}>{item.status}</Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <Progress value={item.completionPercent} className="h-3" aria-label={`${item.investmentName} completion`} />
                    </div>
                    <span className="text-sm font-medium">{item.completionPercent}%</span>
                  </div>
                  {item.notes.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs text-muted-foreground">Notes:</p>
                      <ul className="list-inside list-disc text-sm text-muted-foreground">
                        {item.notes.map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </SectionCard>
          </div>
        </TabsContent>

        {/* APPLICATIONS */}
        <TabsContent value="applications" className="space-y-6">
          <div className={FADE}>
            <SectionCard title="Investment Applications">
              <div className="space-y-4">
                {investmentApplications.map((app) => (
                  <div key={app.id} className="rounded-lg border border-border p-4">
                    <div className="flex flex-col items-start justify-between gap-4 md:flex-row">
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-3">
                          <h3 className="text-lg font-semibold text-foreground">{app.companyName}</h3>
                          <Badge className={cn(GRADE[app.criteriaGrade], "px-3 py-1 text-lg")}>{app.criteriaGrade}</Badge>
                          <Badge variant="outline">{app.status}</Badge>
                        </div>
                        <p className="mb-2 text-sm text-muted-foreground">
                          {app.foundersNames} | {app.sector} | {app.stage}
                        </p>
                        <p className="mb-3 text-sm">{app.problemSolved}</p>
                        <div className="mb-3 grid grid-cols-3 gap-2 md:grid-cols-6">
                          {(
                            [
                              ["Team", app.criteriaScores.teamQuality],
                              ["Market", app.criteriaScores.marketOpportunity],
                              ["Product", app.criteriaScores.productFit],
                              ["Financial", app.criteriaScores.financialViability],
                              ["ESG", app.criteriaScores.esgAlignment],
                              ["Synergy", app.criteriaScores.portfolioSynergy],
                            ] as const
                          ).map(([label, value]) => (
                            <div key={label} className="rounded bg-muted/50 p-2 text-center">
                              <p className="text-xs text-muted-foreground">{label}</p>
                              <p className="font-semibold">{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="text-left md:text-right">
                        <p className="font-serif text-2xl font-bold text-foreground">{formatSocialCurrency(app.askAmount)}</p>
                        <p className="text-sm text-muted-foreground">Ask Amount</p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
                      <Button type="button" size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                        <CheckCircle2 aria-hidden="true" className="mr-1 size-4" />
                        Approve
                      </Button>
                      <Button type="button" size="sm" variant="outline" className="border-rose-200 text-rose-600 hover:bg-rose-50">
                        <XCircle aria-hidden="true" className="mr-1 size-4" />
                        Decline
                      </Button>
                      <Button type="button" size="sm" variant="outline">
                        <Mail aria-hidden="true" className="mr-1 size-4" />
                        Request Info
                      </Button>
                      <Button type="button" size="sm" variant="outline">
                        <Clock aria-hidden="true" className="mr-1 size-4" />
                        Schedule Interview
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </TabsContent>

        {/* PORTFOLIO MARKETING */}
        <TabsContent value="marketing" className="space-y-6">
          <div className={FADE}>
            <SectionCard title="Press Kit & Marketing Materials">
              <p className="mb-6 text-muted-foreground">Downloadable materials for reporters, partners, and interested parties</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {PRESS_KIT.map((item) => (
                  <Card key={item.title} className="cursor-pointer border-2 border-dashed border-border p-4 transition-colors hover:border-primary">
                    <item.icon aria-hidden="true" className={cn("mb-3 size-8", item.iconClass)} />
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.text}</p>
                    <Button type="button" size="sm" variant="outline" className="mt-3">
                      {item.action}
                    </Button>
                  </Card>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className={cn(FADE, "delay-100")}>
            <SectionCard title="Media Inquiries" className="bg-linear-to-r from-slate-50 to-slate-100">
              <p className="mb-4 text-muted-foreground">For press inquiries, interview requests, or additional information, please contact:</p>
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <p className="font-semibold">{mediaContact.team}</p>
                  <p className="text-muted-foreground">{mediaContact.email}</p>
                </div>
                <Button type="button">
                  <Mail aria-hidden="true" className="mr-2 size-4" />
                  Contact Press Team
                </Button>
              </div>
            </SectionCard>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
