import "server-only";
import { newsArticles, writerCredibility } from "../investment-life-data";

// What the Manus app's Press page (client/src/pages/Press.tsx, route "/press") read from
// investmentLifeData, trimmed to the fields it showed. Server-only; reaches the browser as props
// after the gate.

export type PressArticle = {
  id: string;
  date: string;
  title: string;
  summary: string;
  author: string;
  source: string;
  url: string;
  valueScore: number;
};

export type PressWriter = {
  publication: string;
  overallScore: number;
  components: {
    publicationReputation: number;
    accuracyHistory: number;
    biasScore: number;
    influenceReach: number;
    cryptoExpertise: number;
    investigativeDepth: number;
  };
};

export const pressArticles: PressArticle[] = newsArticles.map((a) => ({
  id: a.id,
  date: a.date,
  title: a.title,
  summary: a.summary,
  author: a.author,
  source: a.source,
  url: a.url,
  valueScore: a.valueScore,
}));

export const pressWriters: Record<string, PressWriter> = Object.fromEntries(
  Object.entries(writerCredibility).map(([name, w]) => [
    name,
    { publication: w.publication, overallScore: w.overallScore, components: { ...w.components } },
  ]),
);

const total = newsArticles.length;
export const pressStats = {
  total,
  positive: newsArticles.filter((a) => a.valueScore > 0).length,
  negative: newsArticles.filter((a) => a.valueScore < 0).length,
  neutral: newsArticles.filter((a) => a.valueScore === 0).length,
  avgScore: total ? newsArticles.reduce((sum, a) => sum + a.valueScore, 0) / total : 0,
};

/** The writer profile's "Articles about …" line names the portfolio's subject. */
export const pressSubject = "Brock Pierce";
