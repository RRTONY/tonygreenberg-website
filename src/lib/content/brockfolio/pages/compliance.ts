import "server-only";

// The sample compliance rows the Manus app's Compliance page (client/src/pages/Compliance.tsx) wrote
// inline. Server-only like the rest of the portfolio data.

export type CompanyCompliance = {
  id: string;
  name: string;
  sector: string;
  monthlyReports: number;
  quarterlyReports: number;
  annualDocs: number;
  overallCompliance: number;
  status: "compliant" | "at-risk" | "non-compliant";
  lastUpdate: string;
};

export const complianceCompanies: CompanyCompliance[] = [
  { id: "1", name: "TechVenture Alpha", sector: "Technology", monthlyReports: 100, quarterlyReports: 100, annualDocs: 100, overallCompliance: 100, status: "compliant", lastUpdate: "Jan 28, 2026" },
  { id: "2", name: "HealthTech Solutions", sector: "Healthcare", monthlyReports: 83, quarterlyReports: 100, annualDocs: 75, overallCompliance: 86, status: "compliant", lastUpdate: "Jan 25, 2026" },
  { id: "3", name: "GreenEnergy Corp", sector: "Energy", monthlyReports: 67, quarterlyReports: 75, annualDocs: 50, overallCompliance: 64, status: "at-risk", lastUpdate: "Jan 20, 2026" },
  { id: "4", name: "FinServ Partners", sector: "Financial Services", monthlyReports: 100, quarterlyReports: 100, annualDocs: 100, overallCompliance: 100, status: "compliant", lastUpdate: "Jan 29, 2026" },
  { id: "5", name: "Retail Dynamics", sector: "Retail", monthlyReports: 50, quarterlyReports: 50, annualDocs: 25, overallCompliance: 42, status: "non-compliant", lastUpdate: "Dec 15, 2025" },
  { id: "6", name: "PropTech Innovations", sector: "Real Estate", monthlyReports: 75, quarterlyReports: 100, annualDocs: 100, overallCompliance: 92, status: "compliant", lastUpdate: "Jan 27, 2026" },
  { id: "7", name: "BioMed Research", sector: "Biotechnology", monthlyReports: 58, quarterlyReports: 75, annualDocs: 50, overallCompliance: 61, status: "at-risk", lastUpdate: "Jan 18, 2026" },
  { id: "8", name: "CloudScale Systems", sector: "Technology", monthlyReports: 92, quarterlyReports: 100, annualDocs: 75, overallCompliance: 89, status: "compliant", lastUpdate: "Jan 26, 2026" },
];

/** Month-over-month change shown on the Overall Compliance card. */
export const complianceChange = 5;
