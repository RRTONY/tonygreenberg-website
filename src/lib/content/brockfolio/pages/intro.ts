import "server-only";
import { artCollection, brockFirsts, bucketList, lifetimeInvestments } from "../investment-life-data";

// Figures and copy from the Manus app's Intro page (client/src/pages/Intro.tsx), where they were
// written inline. Kept server-side like the rest of the portfolio data.

export const introJourney = [
  { year: "1992", title: "Child Star", description: "Disney's Mighty Ducks launches acting career", icon: "star" },
  { year: "1999", title: "Tech Pioneer", description: "Founded IGE, first virtual currency company", icon: "rocket" },
  { year: "2013", title: "Crypto Visionary", description: "Co-founded Mastercoin (first ICO ever)", icon: "zap" },
  { year: "2014", title: "Stablecoin Creator", description: "Co-founded Tether, now $100B+ market cap", icon: "target" },
  { year: "2017", title: "Blockchain Capital", description: "$4B raised for EOS/Block.one", icon: "trending" },
  { year: "2020", title: "Presidential Run", description: "First crypto candidate for US President", icon: "crown" },
  { year: "2025", title: "Impact Billionaire", description: "12.4M+ lives impacted, $500M portfolio", icon: "heart" },
] as const;

export type IntroIcon = (typeof introJourney)[number]["icon"];

export const introImpactNumbers = [
  { value: 12.4, prefix: "", suffix: "M", label: "Lives Impacted", sublabel: "Goal: 1 Billion", delay: 0.2, color: "coral" },
  { value: 250, prefix: "$", suffix: "M", label: "Portfolio Value", sublabel: "Across 47 investments", delay: 0.4, color: "cyan" },
  { value: brockFirsts.length, prefix: "", suffix: "", label: "World Firsts", sublabel: "ICO, Stablecoin, VC Fund", delay: 0.6, color: "gold" },
  { value: 4, prefix: "$", suffix: "B+", label: "Capital Raised", sublabel: "EOS/Block.one alone", delay: 0.8, color: "violet" },
] as const;

export const introStats = [
  { value: String(lifetimeInvestments.length), label: "Investments", color: "text-emerald-400" },
  {
    value: `${bucketList.filter((b) => b.status === "in_progress").length}/${bucketList.length}`,
    label: "Bucket List",
    color: "text-amber-400",
  },
  {
    value: `$${(artCollection.reduce((sum, a) => sum + a.currentValue, 0) / 1000000).toFixed(1)}M`,
    label: "Art Collection",
    color: "text-pink-400",
  },
  { value: "100+", label: "Countries Visited", color: "text-cyan-400" },
  { value: "14", label: "Properties", color: "text-violet-400" },
  { value: "$21M+", label: "Charitable Giving", color: "text-rose-400" },
] as const;

export const introCopy = {
  tagline: "The Portfolio of a Visionary",
  quote: "“A billionaire is someone who can positively impact a billion lives.”",
  impactSubtitle: "25+ years of building, investing, and transforming industries",
  journeySubtitle: "From child actor to crypto billionaire",
};
