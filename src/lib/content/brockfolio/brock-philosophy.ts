import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/brockPhilosophy.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * BROCK PIERCE INVESTMENT PHILOSOPHY
 * 
 * Curated quotes and principles that define the investment thesis
 * These guide the grading criteria for portfolio evaluation
 * 
 * © 2025 Brockfolio™. All Rights Reserved.
 */

export interface PhilosophyQuote {
  id: string;
  quote: string;
  context: string;
  category: "impact" | "vision" | "execution" | "transformation" | "values";
  gradeWeight: number; // How much this principle affects the investment grade (1-10)
}

export interface InvestmentCriterion {
  id: string;
  name: string;
  description: string;
  weight: number;
  linkedQuotes: string[];
  gradingScale: {
    score: number;
    label: string;
    description: string;
  }[];
}

export interface ThesisFramework {
  name: string;
  tagline: string;
  coreBeliefs: string[];
  investmentPillars: InvestmentCriterion[];
}

// Core Philosophy Quotes
export const brockQuotes: PhilosophyQuote[] = [
  // IMPACT PHILOSOPHY
  {
    id: "impact-1",
    quote: "A billionaire is someone who can positively impact a billion lives.",
    context: "Redefining wealth measurement",
    category: "impact",
    gradeWeight: 10,
  },
  {
    id: "impact-2",
    quote: "I care about how many people's lives I've positively impacted. That's the unit of measurement I measure myself by.",
    context: "Personal success metric",
    category: "impact",
    gradeWeight: 10,
  },
  {
    id: "impact-3",
    quote: "A unicorn is a community that's positively impacted the lives of a billion people.",
    context: "Redefining startup success",
    category: "impact",
    gradeWeight: 9,
  },
  {
    id: "impact-4",
    quote: "I'm here on this planet to live in service to humanity.",
    context: "Core mission statement",
    category: "impact",
    gradeWeight: 10,
  },
  
  // VISION & TRANSFORMATION
  {
    id: "vision-1",
    quote: "The blockchain is going to change everything more than the Internet has.",
    context: "Technology thesis",
    category: "vision",
    gradeWeight: 8,
  },
  {
    id: "vision-2",
    quote: "I call the blockchain 'the Internet of value' and 'the Internet of trust.' Because everything becomes trustless.",
    context: "Blockchain definition",
    category: "vision",
    gradeWeight: 8,
  },
  {
    id: "vision-3",
    quote: "Security tokens are going to give birth to a quadrillion dollar market. This is because we will see the tokenization of the world's fiat money, debt market, real estate, equities, and art.",
    context: "Market opportunity thesis",
    category: "vision",
    gradeWeight: 9,
  },
  {
    id: "vision-4",
    quote: "Every smart person that I admire in the world, and those I semi-fear, is focused on this concept of crypto for a reason. They understand that this is the driving force of the fourth industrial revolution.",
    context: "Industry conviction",
    category: "vision",
    gradeWeight: 8,
  },
  {
    id: "vision-5",
    quote: "The right way to think about the blockchain is that it's going to replace the entire Internet.",
    context: "Long-term vision",
    category: "vision",
    gradeWeight: 7,
  },
  
  // EXECUTION & ENTREPRENEURSHIP
  {
    id: "execution-1",
    quote: "Entrepreneurism is simply taking nothing, applying talent, brains, financial creativity and hustle, and turning that into something.",
    context: "Definition of entrepreneurship",
    category: "execution",
    gradeWeight: 7,
  },
  {
    id: "execution-2",
    quote: "When you start working as an Internet entrepreneur, the world is moving at a million miles an hour and is changing rapidly.",
    context: "Speed of execution",
    category: "execution",
    gradeWeight: 6,
  },
  {
    id: "execution-3",
    quote: "I believe everyone is capable of just about anything if you commit yourself to it.",
    context: "Belief in potential",
    category: "execution",
    gradeWeight: 7,
  },
  {
    id: "execution-4",
    quote: "Before Blockchain Capital, I was cranking out startups like an incubator.",
    context: "Builder mentality",
    category: "execution",
    gradeWeight: 6,
  },
  
  // TRANSFORMATION & REBUILDING
  {
    id: "transformation-1",
    quote: "When you have to start over from scratch, you can do it very differently than if you have this big thing that's kinda been built.",
    context: "Opportunity in disruption",
    category: "transformation",
    gradeWeight: 8,
  },
  {
    id: "transformation-2",
    quote: "The real problem with Puerto Rico is that it keeps losing its best and brightest. It keeps losing its leaders and its future leaders.",
    context: "Brain drain problem",
    category: "transformation",
    gradeWeight: 7,
  },
  {
    id: "transformation-3",
    quote: "We're going to rebuild Puerto Rico with money that we saved from the IRS in a Robin Hood fashion.",
    context: "Economic development thesis",
    category: "transformation",
    gradeWeight: 8,
  },
  
  // VALUES & PHILOSOPHY
  {
    id: "values-1",
    quote: "If you take the MY out of money, you're left with ONE.",
    context: "Unity philosophy",
    category: "values",
    gradeWeight: 6,
  },
  {
    id: "values-2",
    quote: "I don't care about money. If I need money, I just make a token.",
    context: "Relationship with wealth",
    category: "values",
    gradeWeight: 5,
  },
  {
    id: "values-3",
    quote: "VCs invest in innovation and disruption, but how often do they innovate themselves?",
    context: "Challenging status quo",
    category: "values",
    gradeWeight: 7,
  },
  {
    id: "values-4",
    quote: "It's often lost in most Silicon Valley startups, the importance of storytelling.",
    context: "Narrative importance",
    category: "values",
    gradeWeight: 6,
  },
  {
    id: "values-5",
    quote: "I don't need to amass a ton of wealth for myself.",
    context: "Selfless wealth philosophy",
    category: "values",
    gradeWeight: 7,
  },
  {
    id: "values-6",
    quote: "I did commit to giving my first billion away.",
    context: "Philanthropic commitment",
    category: "values",
    gradeWeight: 8,
  },

  // FUTURE & COLLECTIVE VISION
  {
    id: "future-1",
    quote: "The future will either be built by all of us, or none of us.",
    context: "Collective responsibility for the future",
    category: "impact",
    gradeWeight: 10,
  },
  {
    id: "future-2",
    quote: "Most people are playing the game of compounding interest, which is self interest. I play a different game. A game I call 'compounding impact.' How do you make a positive impact in the world?",
    context: "Compounding impact philosophy",
    category: "impact",
    gradeWeight: 10,
  },
  {
    id: "future-3",
    quote: "Once you reinvent yourself three, four, five times, you eventually just realize you can do this infinitely, with whatever time you have.",
    context: "Infinite reinvention",
    category: "execution",
    gradeWeight: 8,
  },
  {
    id: "future-4",
    quote: "Two-thirds of the world's population is unbanked or underbanked. That's a problem that most of the world faces.",
    context: "Global financial inclusion",
    category: "impact",
    gradeWeight: 9,
  },
  {
    id: "future-5",
    quote: "Has the Internet changed our lives? Have mobile phones changed our lives? The blockchain is something that is that transformative.",
    context: "Blockchain as transformative force",
    category: "vision",
    gradeWeight: 9,
  },
  {
    id: "future-6",
    quote: "I should like to help everyone.",
    context: "Universal service",
    category: "impact",
    gradeWeight: 8,
  },
  {
    id: "future-7",
    quote: "Everyone matters. Every life has meaning and purpose. Lead by example, live with gratitude, and remember that we are all in this together.",
    context: "Life philosophy and gratitude",
    category: "values",
    gradeWeight: 9,
  },
  {
    id: "future-8",
    quote: "No one will use the new Internet if it's slow, costs money and doesn't scale.",
    context: "Pragmatic vision for technology",
    category: "vision",
    gradeWeight: 7,
  },
  {
    id: "future-9",
    quote: "Real estate and tokenization will be a quadrillion dollar market.",
    context: "Tokenization of real assets",
    category: "vision",
    gradeWeight: 8,
  },
];

// Investment Grading Criteria based on Brock's Philosophy
export const investmentCriteria: InvestmentCriterion[] = [
  {
    id: "lives-impacted",
    name: "Lives Impacted",
    description: "How many people's lives will this investment positively affect?",
    weight: 25,
    linkedQuotes: ["impact-1", "impact-2", "impact-3"],
    gradingScale: [
      { score: 10, label: "Billion+", description: "Potential to impact 1B+ lives globally" },
      { score: 8, label: "100M+", description: "Can reach 100M+ people" },
      { score: 6, label: "10M+", description: "Regional or niche impact at scale" },
      { score: 4, label: "1M+", description: "Meaningful but limited reach" },
      { score: 2, label: "<1M", description: "Small-scale impact" },
    ],
  },
  {
    id: "transformation-potential",
    name: "Transformation Potential",
    description: "Does this fundamentally change how things work?",
    weight: 20,
    linkedQuotes: ["vision-1", "vision-2", "transformation-1"],
    gradingScale: [
      { score: 10, label: "Industry Redefining", description: "Creates entirely new paradigms" },
      { score: 8, label: "Major Disruption", description: "Significantly disrupts existing markets" },
      { score: 6, label: "Meaningful Change", description: "Improves existing systems substantially" },
      { score: 4, label: "Incremental", description: "Evolutionary improvement" },
      { score: 2, label: "Marginal", description: "Minor optimization" },
    ],
  },
  {
    id: "tokenization-alignment",
    name: "Tokenization Alignment",
    description: "How well does this align with the tokenization thesis?",
    weight: 15,
    linkedQuotes: ["vision-3", "vision-4", "vision-5"],
    gradingScale: [
      { score: 10, label: "Native Crypto", description: "Built on blockchain, token-native" },
      { score: 8, label: "Crypto-Adjacent", description: "Strong blockchain integration potential" },
      { score: 6, label: "Tokenizable", description: "Can be tokenized or integrated" },
      { score: 4, label: "Indirect", description: "Tangential blockchain connection" },
      { score: 2, label: "Traditional", description: "No clear crypto alignment" },
    ],
  },
  {
    id: "founder-hustle",
    name: "Founder Hustle",
    description: "Do the founders have the talent, creativity, and hustle?",
    weight: 15,
    linkedQuotes: ["execution-1", "execution-3", "execution-4"],
    gradingScale: [
      { score: 10, label: "Exceptional", description: "Serial winners with proven track record" },
      { score: 8, label: "Strong", description: "Demonstrated execution ability" },
      { score: 6, label: "Promising", description: "Shows potential and commitment" },
      { score: 4, label: "Developing", description: "Learning but needs support" },
      { score: 2, label: "Uncertain", description: "Unproven or concerning signals" },
    ],
  },
  {
    id: "rebuild-opportunity",
    name: "Rebuild Opportunity",
    description: "Is this building something new vs. fixing something old?",
    weight: 10,
    linkedQuotes: ["transformation-1", "transformation-2", "transformation-3"],
    gradingScale: [
      { score: 10, label: "Greenfield", description: "Building from scratch, no legacy" },
      { score: 8, label: "Clean Slate", description: "Fresh approach to old problem" },
      { score: 6, label: "Hybrid", description: "Mix of new and existing" },
      { score: 4, label: "Retrofit", description: "Improving existing systems" },
      { score: 2, label: "Legacy", description: "Constrained by existing structures" },
    ],
  },
  {
    id: "narrative-power",
    name: "Narrative Power",
    description: "Does this have a compelling story that spreads?",
    weight: 10,
    linkedQuotes: ["values-4", "values-1"],
    gradingScale: [
      { score: 10, label: "Movement", description: "Creates a movement people join" },
      { score: 8, label: "Viral", description: "Story spreads organically" },
      { score: 6, label: "Compelling", description: "Clear and engaging narrative" },
      { score: 4, label: "Functional", description: "Explains value but doesn't inspire" },
      { score: 2, label: "Weak", description: "Hard to explain or remember" },
    ],
  },
  {
    id: "brock-leverage",
    name: "Brock Leverage",
    description: "Can Brock's involvement create outsized value?",
    weight: 5,
    linkedQuotes: ["impact-4", "values-3"],
    gradingScale: [
      { score: 10, label: "Essential", description: "Brock's network/expertise is critical" },
      { score: 8, label: "High Value", description: "Significant value-add potential" },
      { score: 6, label: "Helpful", description: "Can contribute meaningfully" },
      { score: 4, label: "Marginal", description: "Limited unique contribution" },
      { score: 2, label: "Passive", description: "Financial only" },
    ],
  },
];

// The Complete Thesis Framework
export const brockfolioThesis: ThesisFramework = {
  name: "The Brockfolio Thesis",
  tagline: "Impact at Scale Through Transformation",
  coreBeliefs: [
    "Wealth is measured by lives impacted, not dollars accumulated",
    "Blockchain will transform everything more than the Internet did",
    "The best opportunities come from building new, not fixing old",
    "Tokenization will create a quadrillion-dollar market",
    "Entrepreneurship is talent + creativity + hustle turning nothing into something",
    "Great investments have great stories that spread",
    "Service to humanity is the ultimate purpose",
  ],
  investmentPillars: investmentCriteria,
};

// Helper function to calculate investment grade
export function calculateInvestmentGrade(scores: Record<string, number>): {
  totalScore: number;
  grade: string;
  breakdown: { criterion: string; score: number; weighted: number }[];
} {
  let totalWeightedScore = 0;
  let totalWeight = 0;
  const breakdown: { criterion: string; score: number; weighted: number }[] = [];

  for (const criterion of investmentCriteria) {
    const score = scores[criterion.id] || 0;
    const weighted = (score * criterion.weight) / 100;
    totalWeightedScore += weighted;
    totalWeight += criterion.weight;
    breakdown.push({
      criterion: criterion.name,
      score,
      weighted: weighted * 10, // Scale to 100
    });
  }

  const totalScore = (totalWeightedScore / totalWeight) * 100;
  
  let grade: string;
  if (totalScore >= 90) grade = "A+";
  else if (totalScore >= 85) grade = "A";
  else if (totalScore >= 80) grade = "A-";
  else if (totalScore >= 75) grade = "B+";
  else if (totalScore >= 70) grade = "B";
  else if (totalScore >= 65) grade = "B-";
  else if (totalScore >= 60) grade = "C+";
  else if (totalScore >= 55) grade = "C";
  else if (totalScore >= 50) grade = "C-";
  else if (totalScore >= 45) grade = "D";
  else grade = "F";

  return { totalScore, grade, breakdown };
}

// Get random quote for display
export function getRandomQuote(category?: PhilosophyQuote["category"]): PhilosophyQuote {
  const filtered = category 
    ? brockQuotes.filter(q => q.category === category)
    : brockQuotes;
  return filtered[Math.floor(Math.random() * filtered.length)];
}

// Get quotes by category
export function getQuotesByCategory(category: PhilosophyQuote["category"]): PhilosophyQuote[] {
  return brockQuotes.filter(q => q.category === category);
}

// Primary hero quote — always shown first
export const primaryHeroQuote = brockQuotes.find(q => q.id === "future-1")!;

// Full pool of hero-worthy quotes for rotation
const heroQuotePool = [
  brockQuotes.find(q => q.id === "future-1")!, // "The future will either be built by all of us, or none of us."
  brockQuotes.find(q => q.id === "impact-1")!, // "A billionaire is someone who can positively impact a billion lives."
  brockQuotes.find(q => q.id === "future-2")!, // "Compounding impact"
  brockQuotes.find(q => q.id === "impact-4")!, // "I'm here on this planet to live in service to humanity."
  brockQuotes.find(q => q.id === "vision-1")!, // "The blockchain is going to change everything more than the Internet has."
  brockQuotes.find(q => q.id === "future-7")!, // "Everyone matters. Every life has meaning and purpose."
  brockQuotes.find(q => q.id === "values-1")!, // "If you take the MY out of money, you're left with ONE."
  brockQuotes.find(q => q.id === "future-3")!, // "Once you reinvent yourself..."
  brockQuotes.find(q => q.id === "future-4")!, // "Two-thirds of the world's population is unbanked..."
  brockQuotes.find(q => q.id === "values-6")!, // "I did commit to giving my first billion away."
  brockQuotes.find(q => q.id === "execution-3")!, // "I believe everyone is capable of just about anything..."
];

// Session-based shuffle: randomize order on each login/page load
// Primary quote always appears first, rest are shuffled
export function getSessionHeroQuotes(): PhilosophyQuote[] {
  const sessionSeed = sessionStorage.getItem("brockfolio_quote_seed");
  let seed: number;
  if (!sessionSeed) {
    seed = Date.now();
    try { sessionStorage.setItem("brockfolio_quote_seed", String(seed)); } catch {}
  } else {
    seed = Number(sessionSeed);
  }
  
  // Seeded shuffle (Fisher-Yates with simple LCG)
  const lcg = (s: number) => (s * 1664525 + 1013904223) & 0xffffffff;
  const rest = heroQuotePool.filter(q => q.id !== "future-1");
  let s = seed;
  for (let i = rest.length - 1; i > 0; i--) {
    s = lcg(s);
    const j = Math.abs(s) % (i + 1);
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  
  return [primaryHeroQuote, ...rest];
}

// Legacy export for backwards compatibility
export const heroQuotes = heroQuotePool;
