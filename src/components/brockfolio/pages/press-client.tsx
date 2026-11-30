"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  Award,
  Brain,
  Building2,
  ExternalLink,
  Search as SearchIcon,
  Target,
  TrendingDown,
  TrendingUp,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PressArticle, PressWriter } from "@/lib/content/brockfolio/pages/press";
import { bf } from "../nav";
import { Button } from "../ui";

// The Press page's article list: search, positive/negative filter, sortable columns and the writer
// profile popup (client/src/pages/Press.tsx). Articles and writer scores arrive as props after the gate.
// The app filled the credibility bar with a text colour class, so the bar never showed; it uses the
// matching background colour here.

type SortField = "date" | "valueScore" | "credibility" | "source";
type SortDirection = "asc" | "desc";
type Filter = "all" | "positive" | "negative";

export function valueColor(score: number): string {
  if (score >= 5) return "text-emerald-400";
  if (score > 0) return "text-emerald-300";
  if (score === 0) return "text-slate-400";
  if (score > -5) return "text-rose-300";
  return "text-rose-400";
}

export function credibilityColor(score: number): { text: string; bg: string } {
  if (score >= 80) return { text: "text-emerald-400", bg: "bg-emerald-400" };
  if (score >= 70) return { text: "text-cyan-400", bg: "bg-cyan-400" };
  if (score >= 60) return { text: "text-amber-400", bg: "bg-amber-400" };
  return { text: "text-rose-400", bg: "bg-rose-400" };
}

export function filterAndSortArticles(
  articles: PressArticle[],
  writers: Record<string, PressWriter>,
  { query, filter, sortField, sortDirection }: { query: string; filter: Filter; sortField: SortField; sortDirection: SortDirection },
): PressArticle[] {
  let list = [...articles];
  if (query) {
    const q = query.toLowerCase();
    list = list.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.source.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q),
    );
  }
  if (filter === "positive") list = list.filter((a) => a.valueScore > 0);
  else if (filter === "negative") list = list.filter((a) => a.valueScore < 0);

  list.sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case "date":
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case "valueScore":
        comparison = a.valueScore - b.valueScore;
        break;
      case "credibility":
        comparison = (writers[a.author]?.overallScore || 50) - (writers[b.author]?.overallScore || 50);
        break;
      case "source":
        comparison = a.source.localeCompare(b.source);
        break;
    }
    return sortDirection === "asc" ? comparison : -comparison;
  });
  return list;
}

const COMPONENTS: { key: keyof PressWriter["components"]; label: string; icon: LucideIcon }[] = [
  { key: "publicationReputation", label: "Publication Rep", icon: Building2 },
  { key: "accuracyHistory", label: "Accuracy", icon: Target },
  { key: "biasScore", label: "Bias Score", icon: Award },
  { key: "influenceReach", label: "Influence", icon: TrendingUp },
  { key: "cryptoExpertise", label: "Crypto Expertise", icon: Brain },
  { key: "investigativeDepth", label: "Investigative", icon: SearchIcon },
];

function WriterProfileModal({
  author,
  writer,
  articleCount,
  subject,
  onClose,
}: {
  author: string;
  writer: PressWriter;
  articleCount: number;
  subject: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const c = credibilityColor(writer.overallScore);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-label={author} className="relative max-h-full w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X aria-hidden="true" className="size-5" />
        </button>

        <div className="mb-6 flex items-center gap-4">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-cyan-500 to-violet-500">
            <User aria-hidden="true" className="size-8 text-white" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xl font-bold text-white">{author}</h3>
            <p className="text-slate-400">{writer.publication}</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-slate-400">Overall Credibility</span>
            <span className={cn("text-2xl font-bold", c.text)}>{writer.overallScore}/100</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-700">
            <div
              className={cn("h-full", writer.overallScore >= 70 ? "bg-linear-to-r from-cyan-500 to-emerald-500" : "bg-amber-500")}
              style={{ width: `${writer.overallScore}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {COMPONENTS.map(({ key, label, icon: Icon }) => (
            <Link
              key={key}
              href={bf("/reputation")}
              className="block cursor-pointer rounded-lg bg-slate-800/50 p-3 transition-colors hover:border-cyan-500/30"
            >
              <div className="mb-1 flex items-center gap-2 text-sm text-slate-400">
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                {label}
              </div>
              <div className="text-lg font-semibold text-white">{writer.components[key]}/10</div>
            </Link>
          ))}
        </div>

        <div className="mt-6 border-t border-slate-700 pt-4">
          <p className="text-sm text-slate-400">
            Articles about {subject}: <span className="font-semibold text-white">{articleCount}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function PressArticles({
  articles,
  writers,
  subject,
}: {
  articles: PressArticle[];
  writers: Record<string, PressWriter>;
  subject: string;
}) {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWriter, setSelectedWriter] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<Filter>("all");

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const list = useMemo(
    () => filterAndSortArticles(articles, writers, { query: searchQuery, filter: filterType, sortField, sortDirection }),
    [articles, writers, searchQuery, filterType, sortField, sortDirection],
  );

  const selected = selectedWriter ? writers[selectedWriter] : undefined;

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative min-w-[200px] flex-1">
          <SearchIcon aria-hidden="true" className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            aria-label="Search articles"
            placeholder="Search articles, authors, sources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 py-2 pr-4 pl-10 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filterType === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterType("all")}
            className={filterType === "all" ? "bg-cyan-600" : ""}
          >
            All
          </Button>
          <Button
            variant={filterType === "positive" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterType("positive")}
            className={filterType === "positive" ? "bg-emerald-600" : ""}
          >
            <TrendingUp aria-hidden="true" className="mr-2 size-4" />
            Positive
          </Button>
          <Button
            variant={filterType === "negative" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterType("negative")}
            className={filterType === "negative" ? "bg-rose-600" : ""}
          >
            <TrendingDown aria-hidden="true" className="mr-2 size-4" />
            Negative
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-800/50">
        <div className="grid grid-cols-12 gap-4 border-b border-slate-700 px-4 py-3 text-xs font-semibold text-slate-400">
          <button type="button" className="col-span-4 flex cursor-pointer items-center gap-1 text-left" onClick={() => handleSort("date")}>
            Date <ArrowUpDown aria-hidden="true" className="size-3" />
          </button>
          <div className="col-span-4">Article</div>
          <button type="button" className="col-span-1 flex cursor-pointer items-center gap-1 text-left" onClick={() => handleSort("valueScore")}>
            Score <ArrowUpDown aria-hidden="true" className="size-3" />
          </button>
          <button type="button" className="col-span-2 flex cursor-pointer items-center gap-1 text-left" onClick={() => handleSort("credibility")}>
            Writer Cred. <ArrowUpDown aria-hidden="true" className="size-3" />
          </button>
          <div className="col-span-1">Link</div>
        </div>

        <div className="divide-y divide-slate-700/50">
          {list.map((article) => {
            const cred = writers[article.author];
            const score = cred?.overallScore || 0;
            const c = credibilityColor(score);
            const Trend = article.valueScore > 0 ? TrendingUp : TrendingDown;
            return (
              <div key={article.id} className="grid grid-cols-12 items-start gap-4 px-4 py-4">
                <div className="col-span-4 text-sm text-slate-300 md:col-span-1">{article.date}</div>
                <div className="col-span-8 min-w-0 md:col-span-6">
                  <p className="mb-1 font-semibold text-white">{article.title}</p>
                  <p className="mb-2 text-sm text-slate-400">{article.summary}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                    <button
                      type="button"
                      className="cursor-pointer font-semibold text-cyan-400 hover:underline"
                      onClick={() => setSelectedWriter(article.author)}
                    >
                      {article.author}
                    </button>
                    <span>@ {article.source}</span>
                  </div>
                </div>
                <div className={cn("col-span-4 flex items-center gap-1 text-lg font-bold md:col-span-1", valueColor(article.valueScore))}>
                  <Trend aria-hidden="true" className="size-4" />
                  {article.valueScore > 0 ? "+" : ""}
                  {article.valueScore}
                </div>
                <div className="col-span-4 md:col-span-2">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-full rounded-full bg-slate-700">
                      <div className={cn("h-2.5 rounded-full", c.bg)} style={{ width: `${score}%` }} />
                    </div>
                    <span className={cn("font-bold", c.text)}>{cred?.overallScore || "N/A"}</span>
                  </div>
                </div>
                <div className="col-span-4 flex items-center justify-end md:col-span-2">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open article: ${article.title}`}
                    className="text-cyan-400 transition-colors hover:text-cyan-300"
                  >
                    <ExternalLink aria-hidden="true" className="size-5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedWriter && selected && (
        <WriterProfileModal
          author={selectedWriter}
          writer={selected}
          subject={subject}
          articleCount={articles.filter((a) => a.author === selectedWriter).length}
          onClose={() => setSelectedWriter(null)}
        />
      )}
    </>
  );
}
