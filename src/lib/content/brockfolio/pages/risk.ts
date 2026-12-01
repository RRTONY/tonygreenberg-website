import "server-only";

// Figures the Manus app's Risk Assessment page (client/src/pages/Risk.tsx, route "/risk") wrote inline.

export const riskOverall = {
  score: "6.4",
  summary: "Moderate risk profile with concentration in emerging technology and crypto assets",
  attention: "3 investments require attention",
  low: "12",
  moderate: "28",
  high: "7",
};

export const riskCategories = [
  { score: 5.2, label: "Market", href: "/risk" },
  { score: 6.8, label: "Operational", href: "/risk" },
  { score: 7.4, label: "Legal", href: "/risk" },
  { score: 4.1, label: "Regulatory", href: "/risk" },
  { score: 8.2, label: "Reputational", href: "/reputation" },
  { score: 3.5, label: "Liquidity", href: "/risk" },
];

export const riskLockedSections = [
  { title: "Risk by Investment", description: "Detailed risk breakdown for each of 47 investments" },
  { title: "Mitigation Strategies", description: "Actionable risk reduction recommendations" },
  { title: "Early Warning System", description: "Automated alerts and threshold monitoring" },
  { title: "Historical Trends", description: "Risk evolution over time with predictive analysis" },
];

export const riskSummary = [
  { value: "$47M", label: "At-Risk Exposure", href: "/risk", color: "text-[#5670A3]" },
  { value: "89%", label: "Insured Assets", href: "/documents", color: "text-emerald-600" },
  { value: "14", label: "Pending Reviews", href: "/compliance", color: "text-amber-600" },
  { value: "Q2 2026", label: "Next Full Audit", href: "/deadlines", color: "text-[#926F89]" },
];
