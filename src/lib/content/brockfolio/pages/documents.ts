import "server-only";

// The document list the Manus app's Documents page (client/src/pages/Documents.tsx) wrote inline.

export type BrockfolioDocument = {
  id: string;
  name: string;
  type: string;
  company: string;
  uploadDate: string;
  size: string;
  status: "current" | "outdated" | "missing";
};

export const documents: BrockfolioDocument[] = [
  { id: "1", name: "Q4 2025 Financial Statements", type: "Financial", company: "TechVenture Alpha", uploadDate: "Jan 15, 2026", size: "2.4 MB", status: "current" },
  { id: "2", name: "409A Valuation Report", type: "Compliance", company: "HealthTech Solutions", uploadDate: "Dec 20, 2025", size: "1.8 MB", status: "current" },
  { id: "3", name: "Cap Table - Series B", type: "Legal", company: "GreenEnergy Corp", uploadDate: "Nov 10, 2025", size: "856 KB", status: "outdated" },
  { id: "4", name: "Board Minutes - Q3 2025", type: "Governance", company: "FinServ Partners", uploadDate: "Oct 5, 2025", size: "1.2 MB", status: "current" },
  { id: "5", name: "Insurance Certificate", type: "Insurance", company: "Retail Dynamics", uploadDate: "Aug 15, 2025", size: "524 KB", status: "outdated" },
  { id: "6", name: "Loan Agreement", type: "Legal", company: "PropTech Innovations", uploadDate: "Jan 20, 2026", size: "3.1 MB", status: "current" },
];
