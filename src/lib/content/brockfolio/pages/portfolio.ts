import "server-only";

// The portfolio companies the Manus app's Portfolio page (client/src/pages/Portfolio.tsx) wrote
// inline, and the totals it computed from them. Server-only like the rest.

export interface PortfolioCompany {
  id: string;
  name: string;
  sector: string;
  investmentDate: string;
  investmentAmount: string;
  currentValue: string;
  returnMultiple: number;
  complianceScore: number;
  status: "active" | "watch" | "exit-ready";
  lastReport: string;
}

export const portfolioCompanies: PortfolioCompany[] = [
  {
    id: "1",
    name: "TechVenture Alpha",
    sector: "Technology",
    investmentDate: "Mar 2021",
    investmentAmount: "$2.5M",
    currentValue: "$8.2M",
    returnMultiple: 3.28,
    complianceScore: 100,
    status: "active",
    lastReport: "Jan 28, 2026",
  },
  {
    id: "2",
    name: "HealthTech Solutions",
    sector: "Healthcare",
    investmentDate: "Jun 2020",
    investmentAmount: "$1.8M",
    currentValue: "$4.1M",
    returnMultiple: 2.28,
    complianceScore: 86,
    status: "active",
    lastReport: "Jan 25, 2026",
  },
  {
    id: "3",
    name: "GreenEnergy Corp",
    sector: "Energy",
    investmentDate: "Sep 2022",
    investmentAmount: "$3.2M",
    currentValue: "$2.9M",
    returnMultiple: 0.91,
    complianceScore: 64,
    status: "watch",
    lastReport: "Jan 20, 2026",
  },
  {
    id: "4",
    name: "FinServ Partners",
    sector: "Financial Services",
    investmentDate: "Jan 2019",
    investmentAmount: "$5.0M",
    currentValue: "$18.5M",
    returnMultiple: 3.7,
    complianceScore: 100,
    status: "exit-ready",
    lastReport: "Jan 29, 2026",
  },
  {
    id: "5",
    name: "Retail Dynamics",
    sector: "Retail",
    investmentDate: "Nov 2021",
    investmentAmount: "$1.2M",
    currentValue: "$0.8M",
    returnMultiple: 0.67,
    complianceScore: 42,
    status: "watch",
    lastReport: "Dec 15, 2025",
  },
  {
    id: "6",
    name: "PropTech Innovations",
    sector: "Real Estate",
    investmentDate: "Apr 2020",
    investmentAmount: "$4.5M",
    currentValue: "$9.8M",
    returnMultiple: 2.18,
    complianceScore: 92,
    status: "active",
    lastReport: "Jan 27, 2026",
  },
  {
    id: "7",
    name: "BioMed Research",
    sector: "Biotechnology",
    investmentDate: "Aug 2023",
    investmentAmount: "$2.0M",
    currentValue: "$2.4M",
    returnMultiple: 1.2,
    complianceScore: 61,
    status: "watch",
    lastReport: "Jan 18, 2026",
  },
  {
    id: "8",
    name: "CloudScale Systems",
    sector: "Technology",
    investmentDate: "Feb 2022",
    investmentAmount: "$3.8M",
    currentValue: "$7.2M",
    returnMultiple: 1.89,
    complianceScore: 89,
    status: "active",
    lastReport: "Jan 26, 2026",
  },
  {
    id: "9",
    name: "Dollar Donation Club",
    sector: "Crypto/Philanthropy",
    investmentDate: "Jun 2024",
    investmentAmount: "$0.9M",
    currentValue: "$1.35M",
    returnMultiple: 1.5,
    complianceScore: 71,
    status: "active",
    lastReport: "Jan 15, 2026",
  },
];

const millions = (v: string) => parseFloat(v.replace(/[$M]/g, ""));

export const portfolioTotals = {
  invested: portfolioCompanies.reduce((acc, c) => acc + millions(c.investmentAmount), 0),
  value: portfolioCompanies.reduce((acc, c) => acc + millions(c.currentValue), 0),
  count: portfolioCompanies.length,
};
