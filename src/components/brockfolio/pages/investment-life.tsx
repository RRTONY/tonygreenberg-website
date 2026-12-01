import {
  Award,
  CheckCircle2,
  Clock,
  Coins,
  DollarSign,
  ExternalLink,
  Flag,
  Globe,
  Heart,
  Landmark,
  MapPin,
  Newspaper,
  Palette,
  Rocket,
  Scale,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Vote,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  artCollection,
  brockFirsts,
  bucketList,
  investmentLifePress,
  investmentLifeSummary as summary,
  lifetimeInvestments,
  loans,
  politicalAffiliations,
  politicalCampaigns,
  politicalHighlights,
} from "@/lib/content/brockfolio/pages/investment-life";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";

// The Manus app's Investment Life page (client/src/pages/InvestmentLife.tsx, route "/investment-life")
// as a Server Component: all eight sections render on the server after the gate. The app's row of
// buttons switching `activeTab` is a Radix Tabs list styled the same (outline buttons, the active one
// with the cyan-to-violet gradient), so only the tab switch runs in the browser.
// framer-motion → CSS: header slide-down, each tab fades in, the Firsts cards slide in with the app's
// 0.1 s stagger. The art cards' 📍 emoji is a MapPin icon (house rule: no emoji icons).

export const formatLifeCurrency = (amount: number) => {
  if (amount >= 1000000000) return `$${(amount / 1000000000).toFixed(1)}B`;
  if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
  if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
  return `$${amount.toLocaleString()}`;
};

export const gradeColor = (grade: string) => {
  if (grade.startsWith("A")) return "text-emerald-400 bg-emerald-500/20 border-emerald-500/30";
  if (grade.startsWith("B")) return "text-cyan-400 bg-cyan-500/20 border-cyan-500/30";
  if (grade.startsWith("C")) return "text-amber-400 bg-amber-500/20 border-amber-500/30";
  if (grade.startsWith("D")) return "text-orange-400 bg-orange-500/20 border-orange-500/30";
  return "text-red-400 bg-red-500/20 border-red-500/30";
};

export const valueScoreColor = (score: number) => {
  if (score >= 5) return "text-emerald-400";
  if (score >= 0) return "text-cyan-400";
  if (score >= -5) return "text-amber-400";
  return "text-red-400";
};

export const valueScoreBox = (score: number) => {
  if (score >= 5) return "border-emerald-500/50 bg-emerald-500/10";
  if (score >= 0) return "border-cyan-500/50 bg-cyan-500/10";
  if (score >= -5) return "border-amber-500/50 bg-amber-500/10";
  return "border-red-500/50 bg-red-500/10";
};

const signed = (n: number, text: string | number) => `${n > 0 ? "+" : ""}${text}`;

const TABS: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: Trophy },
  { id: "investments", label: "All Investments", icon: TrendingUp },
  { id: "firsts", label: "Brock's Firsts", icon: Award },
  { id: "bucketlist", label: "Bucket List", icon: Target },
  { id: "loans", label: "Loans", icon: DollarSign },
  { id: "art", label: "Art Collection", icon: Palette },
  { id: "press", label: "Press Coverage", icon: Newspaper },
  { id: "political", label: "Political History", icon: Vote },
];

// Same look as the app's Button variant="outline" / "default" + gradient, driven by Radix's data-state.
const TAB_TRIGGER =
  "h-9 flex-none gap-2 rounded-md border border-input bg-transparent px-4 py-2 text-sm font-medium shadow-xs hover:bg-accent data-[state=active]:border-transparent data-[state=active]:bg-linear-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-violet-600 data-[state=active]:text-white";

const BUCKET_STATUS = {
  completed: { box: "border-emerald-500/50 bg-emerald-500/10", icon: <CheckCircle2 aria-label="Completed" className="size-5 text-emerald-400" /> },
  in_progress: { box: "border-cyan-500/50 bg-cyan-500/10", icon: <Rocket aria-label="In progress" className="size-5 text-cyan-400" /> },
  planning: { box: "border-amber-500/50 bg-amber-500/10", icon: <Clock aria-label="Planning" className="size-5 text-amber-400" /> },
  not_started: { box: "border-muted bg-muted/10", icon: <Target aria-label="Not started" className="size-5 text-muted-foreground" /> },
};

const BUCKET_CATEGORY: Record<string, LucideIcon> = { investment: Coins, impact: Heart, personal: Star, legacy: Award, adventure: Globe };

const LOAN_STATUS = {
  current: { border: "border-l-emerald-500", text: "Current", color: "text-emerald-400 bg-emerald-500/20" },
  paid: { border: "border-l-cyan-500", text: "Paid", color: "text-cyan-400 bg-cyan-500/20" },
  overdue: { border: "border-l-amber-500", text: "Overdue", color: "text-amber-400 bg-amber-500/20" },
  defaulted: { border: "border-l-red-500", text: "Defaulted", color: "text-red-400 bg-red-500/20" },
  restructured: { border: "border-l-violet-500", text: "Restructured", color: "text-violet-400 bg-violet-500/20" },
};

const SENTIMENT = {
  positive: "bg-emerald-500/20 text-emerald-400",
  negative: "bg-red-500/20 text-red-400",
  neutral: "bg-gray-500/20 text-gray-400",
  mixed: "bg-amber-500/20 text-amber-400",
};

const RESULT = { won: "bg-emerald-500/20 text-emerald-400", lost: "bg-amber-500/20 text-amber-400", withdrew: "bg-gray-500/20 text-gray-400" };

const ALIGNMENT = {
  libertarian: "bg-amber-500/20 text-amber-400",
  independent: "bg-violet-500/20 text-violet-400",
  "crypto-focused": "bg-cyan-500/20 text-cyan-400",
  philanthropic: "bg-emerald-500/20 text-emerald-400",
};

const FIRST_DELAYS = ["delay-0", "delay-100", "delay-200", "delay-300", "delay-400", "delay-500", "delay-600", "delay-700", "delay-800", "delay-900", "delay-1000", "delay-1100"];

const TAB_PANEL = "animate-in duration-300 fade-in";

function GradeBox({ label, grade, big }: { label: string; grade: string; big?: boolean }) {
  return (
    <div className={cn("rounded border text-center", big ? "min-w-[70px] px-3 py-2" : "min-w-[60px] px-3 py-1", gradeColor(grade))}>
      <div className="text-xs opacity-70">{label}</div>
      <div className={cn("font-bold", big && "text-xl")}>{grade}</div>
    </div>
  );
}

function SectionHeading({ title, sub, titleClass }: { title: string; sub: React.ReactNode; titleClass?: string }) {
  return (
    <div className="mb-6 text-center">
      <h2 className={cn("text-2xl font-bold", titleClass)}>{title}</h2>
      <p className="text-muted-foreground">{sub}</p>
    </div>
  );
}

export function InvestmentLifePage() {
  const avgScore = parseFloat(summary.avgNewsValueScore);

  return (
    <div className="space-y-6 p-0 md:p-6">
      <div className="mb-8 animate-in text-center duration-500 fade-in slide-in-from-top-5">
        <h1 className="mb-2 text-4xl font-bold text-foreground">
          <span className="neon-cyan">Investment Life</span> of Brock Pierce
        </h1>
        <p className="text-lg text-muted-foreground">Complete narrative, grades, and legacy tracking</p>
      </div>

      <Tabs defaultValue="overview" className="gap-0">
        <TabsList className="mb-8 flex h-auto w-full flex-wrap justify-center gap-2 bg-transparent p-0">
          {TABS.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className={TAB_TRIGGER}>
              <tab.icon aria-hidden="true" className="size-4" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className={cn(TAB_PANEL, "space-y-6")}>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="neon-card p-6 text-center">
              <p className="metric-label">Total Invested</p>
              <p className="neon-cyan text-3xl font-bold">{formatLifeCurrency(summary.totalInvested)}</p>
            </div>
            <div className="neon-card p-6 text-center">
              <p className="metric-label">Current Value</p>
              <p className="neon-violet text-3xl font-bold">{formatLifeCurrency(summary.totalCurrentValue)}</p>
            </div>
            <div className="neon-card p-6 text-center">
              <p className="metric-label">Overall Return</p>
              <p className="text-3xl font-bold text-emerald-400">+{summary.overallReturn}%</p>
            </div>
            <div className="neon-card p-6 text-center">
              <p className="metric-label">Lives Impacted</p>
              <p className="text-3xl font-bold text-amber-400">{(summary.totalLivesImpacted / 1000000).toFixed(0)}M+</p>
            </div>
          </div>

          <div className="neon-card p-6">
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold">
              <Star aria-hidden="true" className="neon-cyan size-5" />
              Investment Grade Distribution
            </h3>
            <div className="flex flex-wrap gap-3">
              {Object.entries(summary.gradeDistribution).map(([grade, count]) => (
                <div key={grade} className={cn("rounded-lg border px-4 py-2 font-bold", gradeColor(grade))}>
                  {grade}: {count}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="neon-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <Award aria-hidden="true" className="neon-cyan size-5" />
                <span className="text-sm text-muted-foreground">Firsts Achieved</span>
              </div>
              <p className="text-2xl font-bold">{summary.firstsCount}</p>
            </div>
            <div className="neon-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <Palette aria-hidden="true" className="neon-violet size-5" />
                <span className="text-sm text-muted-foreground">Art Collection</span>
              </div>
              <p className="text-2xl font-bold">{formatLifeCurrency(summary.artValue)}</p>
            </div>
            <div className="neon-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <DollarSign aria-hidden="true" className="size-5 text-amber-400" />
                <span className="text-sm text-muted-foreground">Loans Outstanding</span>
              </div>
              <p className="text-2xl font-bold">{formatLifeCurrency(summary.loansOutstanding)}</p>
            </div>
            <div className="neon-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <Newspaper aria-hidden="true" className="size-5 text-rose-400" />
                <span className="text-sm text-muted-foreground">Avg Press Score</span>
              </div>
              <p className={cn("text-2xl font-bold", valueScoreColor(avgScore))}>{signed(avgScore, summary.avgNewsValueScore)}</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="investments" className={cn(TAB_PANEL, "space-y-4")}>
          <div className="grid gap-4">
            {lifetimeInvestments.map((inv) => (
              <div key={inv.id} className="neon-card p-5">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-foreground">{inv.name}</h3>
                      <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground uppercase">{inv.type}</span>
                      <span className="rounded bg-cyan-500/20 px-2 py-0.5 text-xs text-cyan-400">{inv.sector}</span>
                    </div>
                    <p className="mb-3 text-sm text-muted-foreground">{inv.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span>
                        <span className="text-muted-foreground">Invested:</span> <span className="font-medium">{formatLifeCurrency(inv.initialInvestment)}</span>
                      </span>
                      <span>
                        <span className="text-muted-foreground">Current:</span>{" "}
                        <span className={cn("font-medium", inv.currentValue > inv.initialInvestment ? "text-emerald-400" : "text-red-400")}>
                          {formatLifeCurrency(inv.currentValue)}
                        </span>
                      </span>
                      <span>
                        <span className="text-muted-foreground">Return:</span>{" "}
                        <span className={cn("font-medium", inv.returnMultiple >= 1 ? "text-emerald-400" : "text-red-400")}>{inv.returnMultiple}x</span>
                      </span>
                      {inv.livesImpacted ? (
                        <span>
                          <span className="text-muted-foreground">Lives:</span>{" "}
                          <span className="font-medium text-amber-400">
                            {inv.livesImpacted >= 1000000 ? `${(inv.livesImpacted / 1000000).toFixed(0)}M` : `${(inv.livesImpacted / 1000).toFixed(0)}K`}
                          </span>
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <GradeBox label="Impact" grade={inv.grades.impactScore} />
                    <GradeBox label="Money" grade={inv.grades.moneyMade} />
                    <GradeBox label="Liquidity" grade={inv.grades.timeToLiquidity} />
                    <GradeBox label="Overall" grade={inv.grades.overallGrade} big />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="firsts" className={cn(TAB_PANEL, "space-y-4")}>
          <SectionHeading title="Pioneering Achievements" sub="Industry firsts that shaped crypto and tech" titleClass="neon-cyan" />
          <div className="grid gap-4 md:grid-cols-2">
            {brockFirsts.map((first, index) => (
              <div
                key={first.id}
                className={cn("neon-card animate-in p-5 fill-mode-both fade-in slide-in-from-left-5", FIRST_DELAYS[index] ?? "delay-1000")}
              >
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-cyan-500 to-violet-500 text-lg font-bold text-white">
                    #{index + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm text-cyan-400">{first.year}</span>
                      <span className="rounded bg-violet-500/20 px-2 py-0.5 text-xs text-violet-400 uppercase">{first.category}</span>
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-foreground">{first.achievement}</h3>
                    <p className="mb-2 text-sm text-muted-foreground">{first.description}</p>
                    <p className="text-sm text-emerald-400">
                      <Zap aria-hidden="true" className="mr-1 inline size-4" />
                      {first.impact}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="bucketlist" className={cn(TAB_PANEL, "space-y-4")}>
          <SectionHeading title="Things to Conquer Next" sub="The future roadmap" titleClass="neon-violet" />
          <div className="grid gap-4 md:grid-cols-2">
            {bucketList.map((item) => {
              const status = BUCKET_STATUS[item.status];
              const CategoryIcon = BUCKET_CATEGORY[item.category] ?? Star;
              return (
                <div key={item.id} className={cn("neon-card border-l-4 p-5", status.box)}>
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {status.icon}
                      <span className="flex items-center gap-1 rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground uppercase">
                        <CategoryIcon aria-hidden="true" className="size-4" />
                        {item.category}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">{item.timeframe}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">{item.goal}</h3>
                  {item.potentialValue && <p className="mb-1 text-sm text-emerald-400">Potential: {item.potentialValue}</p>}
                  {item.notes && <p className="text-sm text-muted-foreground">{item.notes}</p>}
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="loans" className={cn(TAB_PANEL, "space-y-4")}>
          <SectionHeading
            title="Loans to Friends & Associates"
            sub={`Outstanding: ${formatLifeCurrency(summary.loansOutstanding)}`}
            titleClass="text-amber-400"
          />
          <div className="space-y-4">
            {loans.map((loan) => {
              const status = LOAN_STATUS[loan.status];
              return (
                <div key={loan.id} className={cn("neon-card border-l-4 p-5", status.border)}>
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <h3 className="font-bold text-foreground">{loan.borrower}</h3>
                        <span className={cn("rounded px-2 py-0.5 text-xs", status.color)}>{status.text}</span>
                      </div>
                      <p className="mb-1 text-sm text-muted-foreground">{loan.relationship}</p>
                      {loan.notes && <p className="text-xs text-muted-foreground">{loan.notes}</p>}
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Amount:</span> <span className="font-bold">{formatLifeCurrency(loan.amount)}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Repaid:</span>{" "}
                        <span className="font-bold text-emerald-400">{formatLifeCurrency(loan.amountRepaid)}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Rate:</span> <span className="font-bold">{loan.interestRate}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Due:</span> <span className="font-bold">{loan.dueDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="art" className={cn(TAB_PANEL, "space-y-4")}>
          <SectionHeading title="Art Collection" sub={`Total Value: ${formatLifeCurrency(summary.artValue)}`} titleClass="neon-violet" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {artCollection.map((art) => (
              <div key={art.id} className="neon-card p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Palette aria-hidden="true" className="neon-violet size-5" />
                  <span className="rounded bg-violet-500/20 px-2 py-0.5 text-xs text-violet-400 uppercase">{art.category}</span>
                </div>
                <h3 className="mb-1 font-bold text-foreground">{art.title}</h3>
                <p className="mb-2 text-sm text-cyan-400">{art.artist}</p>
                <p className="mb-3 text-xs text-muted-foreground">
                  {art.medium} • {art.yearCreated}
                </p>
                <div className="flex flex-wrap justify-between gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Purchased:</span> <span className="font-medium">{formatLifeCurrency(art.purchasePrice)}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Current:</span>{" "}
                    <span className={cn("font-medium", art.currentValue >= art.purchasePrice ? "text-emerald-400" : "text-red-400")}>
                      {formatLifeCurrency(art.currentValue)}
                    </span>
                  </div>
                </div>
                <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin aria-hidden="true" className="size-3" />
                  {art.location}
                </p>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="press" className={cn(TAB_PANEL, "space-y-4")}>
          <SectionHeading
            title="Press Coverage"
            sub={
              <>
                Value Score: <span className={valueScoreColor(avgScore)}>{signed(avgScore, summary.avgNewsValueScore)}</span> average
              </>
            }
          />
          <div className="space-y-4">
            {investmentLifePress.map((article) => (
              <div key={article.id} className="neon-card p-5">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-cyan-400">{article.source}</span>
                      <span className="text-xs text-muted-foreground">{article.date}</span>
                      <span className={cn("rounded px-2 py-0.5 text-xs", SENTIMENT[article.sentiment])}>{article.sentiment}</span>
                    </div>
                    <h3 className="mb-2 font-bold text-foreground">{article.title}</h3>
                    <p className="mb-2 text-sm text-muted-foreground">{article.summary}</p>
                    <div className="flex flex-wrap gap-2">
                      {article.topics.map((topic) => (
                        <span key={topic} className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={cn("rounded-lg border px-4 py-2 text-center", valueScoreBox(article.valueScore))}>
                      <div className="mb-1 text-xs text-muted-foreground">Value Score</div>
                      <div className={cn("text-2xl font-bold", valueScoreColor(article.valueScore))}>{signed(article.valueScore, article.valueScore)}</div>
                    </div>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open article: ${article.title}`}
                      className="rounded p-2 transition-colors hover:bg-muted"
                    >
                      <ExternalLink aria-hidden="true" className="size-5 text-muted-foreground" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="political" className={cn(TAB_PANEL, "space-y-6")}>
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold">Political History &amp; Affiliations</h2>
            <p className="mt-2 text-muted-foreground">
              {politicalHighlights.partyAffiliation} • {politicalHighlights.politicalPhilosophy}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="neon-card p-4 text-center">
              <Vote aria-hidden="true" className="mx-auto mb-2 size-8 text-violet-400" />
              <div className="text-2xl font-bold text-white">{politicalHighlights.totalCampaigns}</div>
              <div className="text-xs text-muted-foreground">Campaigns</div>
            </div>
            <div className="neon-card p-4 text-center">
              <Landmark aria-hidden="true" className="mx-auto mb-2 size-8 text-cyan-400" />
              <div className="text-2xl font-bold text-white">{politicalHighlights.highestOffice}</div>
              <div className="text-xs text-muted-foreground">Highest Office Sought</div>
            </div>
            <div className="neon-card p-4 text-center">
              <Flag aria-hidden="true" className="mx-auto mb-2 size-8 text-emerald-400" />
              <div className="text-2xl font-bold text-white">{politicalHighlights.ballotAccessStates}</div>
              <div className="text-xs text-muted-foreground">States on Ballot (2020)</div>
            </div>
            <div className="neon-card p-4 text-center">
              <Users aria-hidden="true" className="mx-auto mb-2 size-8 text-amber-400" />
              <div className="text-2xl font-bold text-white">{politicalHighlights.totalVotes.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Total Votes (2020)</div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Vote aria-hidden="true" className="size-5 text-violet-400" />
              Political Campaigns
            </h3>
            {politicalCampaigns.map((campaign) => (
              <div key={campaign.id} className="neon-card p-5">
                <div className="mb-2 flex items-center gap-3">
                  <span className="text-2xl font-bold text-white">{campaign.year}</span>
                  <span className={cn("rounded px-2 py-0.5 text-xs font-semibold", RESULT[campaign.result])}>{campaign.result.toUpperCase()}</span>
                </div>
                <h4 className="text-lg font-semibold text-white">{campaign.office}</h4>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span>{campaign.party}</span>
                  {campaign.runningMate && (
                    <>
                      <span>•</span>
                      <span>Running Mate: {campaign.runningMate}</span>
                    </>
                  )}
                </div>
                {campaign.votes ? (
                  <div className="mt-2 text-sm">
                    <span className="font-semibold text-cyan-400">{campaign.votes.toLocaleString()}</span>
                    <span className="text-muted-foreground"> votes</span>
                    {campaign.ballotAccessStates ? <span className="text-muted-foreground"> • {campaign.ballotAccessStates} states</span> : null}
                  </div>
                ) : null}
                <div className="mt-3">
                  <div className="mb-2 text-xs text-muted-foreground">Campaign Themes:</div>
                  <div className="flex flex-wrap gap-2">
                    {campaign.campaignThemes.map((theme) => (
                      <span key={theme} className="rounded-full bg-violet-500/20 px-2 py-1 text-xs text-violet-400">
                        {theme}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-3">
                  <div className="mb-2 text-xs text-muted-foreground">Key Positions:</div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {campaign.keyPositions.map((position) => (
                      <li key={position} className="flex items-start gap-2">
                        <Scale aria-hidden="true" className="mt-1 size-3 shrink-0 text-cyan-400" />
                        {position}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="neon-card p-5">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <Flag aria-hidden="true" className="size-5 text-emerald-400" />
              2020 State-by-State Results
            </h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {politicalHighlights.stateVoteTotals.map((state) => (
                <div key={state.state} className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <div className="text-sm font-medium text-white">{state.state}</div>
                  <div className="text-lg font-bold text-cyan-400">{state.votes.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">{state.party}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Landmark aria-hidden="true" className="size-5 text-cyan-400" />
              Political Affiliations
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {politicalAffiliations.map((affiliation) => (
                <div key={affiliation.organization} className="neon-card p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-white">{affiliation.organization}</h4>
                      <div className="text-sm text-cyan-400">{affiliation.role}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{affiliation.years}</div>
                    </div>
                    <span className={cn("rounded px-2 py-1 text-xs font-semibold", ALIGNMENT[affiliation.alignment])}>{affiliation.alignment}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{affiliation.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="neon-card p-5">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <Scale aria-hidden="true" className="size-5 text-amber-400" />
              Core Political Issues
            </h3>
            <div className="flex flex-wrap gap-2">
              {politicalHighlights.keyIssues.map((issue) => (
                <span key={issue} className="rounded-lg border border-violet-500/30 bg-linear-to-r from-violet-500/20 to-cyan-500/20 px-3 py-2 text-sm text-white">
                  {issue}
                </span>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
