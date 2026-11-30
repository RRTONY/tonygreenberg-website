import "server-only";
import { brockfolioThesis, heroQuotes } from "../brock-philosophy";
import { artCollection, brockFirsts, bucketList, lifetimeInvestments, loans, newsArticles, writerCredibility } from "../investment-life-data";

// Figures and copy the Manus app's Dashboard (client/src/pages/Home.tsx, route "/dashboard") wrote
// inline, plus the roll-ups it computed from the data files. Server-only like the rest.

const countGrades = (...grades: string[]) =>
  lifetimeInvestments.filter((i) => grades.includes(i.grades.overallGrade)).length;

export const dashboardTotals = {
  portfolioValue: 500, // $500M
  livesImpacted: 12.4, // 12.4M
  totalReturns: 127,
  investments: lifetimeInvestments.length,
  firsts: brockFirsts.length,
  artValue: artCollection.reduce((sum, a) => sum + a.currentValue, 0) / 1000000,
  loansOut: loans.filter((l) => l.status !== "paid").reduce((sum, l) => sum + (l.amount - l.amountRepaid), 0) / 1000000,
  bucketListProgress: bucketList.filter((b) => b.status === "in_progress" || b.status === "completed").length,
  bucketListTotal: bucketList.length,
  gradeA: countGrades("A+", "A"),
  gradeB: countGrades("B+", "B"),
  gradeC: countGrades("C"),
  gradeLow: countGrades("D", "F"),
};

export const dashboardBanner = {
  summary:
    "DOJ Epstein files (Feb 2026) — deep personal relationship documented, Coinbase investment facilitation, contradicts 2019 public statements. Coverage across Washington Post, NYT, Forbes, The Verge, and 4+ outlets. Combined reach: 200M+.",
  trendStart: 62,
  trendCurrent: 28,
  trendChange: "(-55%)",
  trend: [
    { month: "Sep", score: 62, label: "Sep '25 — Pre-crisis baseline" },
    { month: "Oct", score: 60, label: "Oct '25" },
    { month: "Nov", score: 58, label: "Nov '25" },
    { month: "Dec", score: 45, label: "Dec '25 — Epstein files leaked" },
    { month: "Jan", score: 34, label: "Jan '26 — DOJ unseals records" },
    { month: "Feb", score: 28, label: "Feb '26 — Coinbase link revealed" },
  ],
  trendAxis: ["Sep '25", "Oct", "Nov", "Dec", "Jan", "Feb '26"],
  risks: [
    { issue: "DOJ Epstein Files — Personal Relationship", severity: "9.5", tone: "purple", impact: "-34 pts" },
    { issue: "Coinbase Investment Facilitation via Epstein", severity: "9.0", tone: "purple", impact: "-12 pts" },
    { issue: "PR Tax Decree Under Evaluation", severity: "7.5", tone: "amber", impact: "-8 pts" },
    { issue: "Contradicts 2019 Public Denial Statements", severity: "8.5", tone: "purple", impact: "-6 pts" },
    { issue: "Hospital Humacao Closure & Lawsuits", severity: "7.0", tone: "amber", impact: "-5 pts" },
  ] as { issue: string; severity: string; tone: "purple" | "amber"; impact: string }[],
  activeThreats: "11",
  urgentActions: "9",
  taxDecree: "AT RISK",
  recoveryCeiling: "57",
  recoveryGain: "(+29)",
};

export const dashboardHero = {
  firstsSublabel: "ICO, Stablecoin, VC Fund",
  livesGoal: "Goal: 1 Billion",
  quoteAuthor: "— Brock Pierce",
  /** The app's hero quote pool; the first always shows first, the rest are shuffled per browser session. */
  quotes: heroQuotes.map((q) => ({ id: q.id, quote: q.quote })),
};

export const dashboardRollups = {
  assets: [
    { label: "Art Collection", value: `$${dashboardTotals.artValue.toFixed(1)}M`, color: "text-pink-400" },
    { label: "Loans Out", value: `$${dashboardTotals.loansOut.toFixed(1)}M`, color: "text-cyan-400" },
    { label: "Real Estate", value: "$57.7M", color: "text-violet-400" },
    { label: "Crypto/Equity", value: "$185M", color: "text-emerald-400" },
  ],
  bucket: [
    { label: "In Progress", value: `${dashboardTotals.bucketListProgress}/${dashboardTotals.bucketListTotal}`, color: "text-violet-400" },
    { label: "Countries Visited", value: "100+", color: "text-cyan-400" },
    { label: "Charitable Given", value: "$21M+", color: "text-rose-400" },
    { label: "Foundations", value: "3", color: "text-amber-400" },
  ],
  performance: [
    { label: "vs S&P 500", value: "+85%", color: "text-emerald-400" },
    { label: "vs Bitcoin", value: "+12%", color: "text-amber-400" },
    { label: "Sharpe Ratio", value: "1.85", color: "text-cyan-400" },
    { label: "Alpha", value: "+28.5%", color: "text-violet-400" },
  ],
  benchmarksSub: "vs S&P, BTC",
  frameworksSub: "4 frameworks",
};

type DashboardArticle = {
  id: string;
  url: string;
  title: string;
  source: string;
  author: string;
  valueScore: number;
  cred?: { score: number; title: string };
};

function toArticle(a: (typeof newsArticles)[number]): DashboardArticle {
  const w = writerCredibility[a.author];
  return {
    id: a.id,
    url: a.url,
    title: a.title,
    source: a.source,
    author: a.author,
    valueScore: a.valueScore,
    cred: w
      ? {
          score: w.overallScore,
          title: `Pub: ${w.components.publicationReputation}/10 | Accuracy: ${w.components.accuracyHistory}/10 | Bias: ${w.components.biasScore}/10 | Reach: ${w.components.influenceReach}/10 | Crypto: ${w.components.cryptoExpertise}/10 | Depth: ${w.components.investigativeDepth}/10`,
        }
      : undefined,
  };
}

export const dashboardNews = {
  harmful: [...newsArticles].sort((a, b) => a.valueScore - b.valueScore).slice(0, 5).map(toArticle),
  beneficial: [...newsArticles].sort((a, b) => b.valueScore - a.valueScore).slice(0, 5).map(toArticle),
};

export const dashboardThesis = brockfolioThesis.coreBeliefs[0];
