import "server-only";

// The report list the Manus app's Reports page (client/src/pages/Reports.tsx, route "/reports") wrote inline.

export type ReportStatus = "received" | "pending" | "overdue";

export type Report = {
  id: string;
  company: string;
  type: string;
  period: string;
  submittedDate: string | null;
  dueDate: string;
  status: ReportStatus;
};

export const reports: Report[] = [
  { id: "1", company: "TechVenture Alpha", type: "Monthly Update", period: "January 2026", submittedDate: "Jan 28, 2026", dueDate: "Feb 10, 2026", status: "received" },
  { id: "2", company: "HealthTech Solutions", type: "Monthly Update", period: "January 2026", submittedDate: "Jan 25, 2026", dueDate: "Feb 10, 2026", status: "received" },
  { id: "3", company: "GreenEnergy Corp", type: "Monthly Update", period: "January 2026", submittedDate: null, dueDate: "Feb 10, 2026", status: "pending" },
  { id: "4", company: "FinServ Partners", type: "Quarterly Financials", period: "Q4 2025", submittedDate: "Jan 29, 2026", dueDate: "Jan 30, 2026", status: "received" },
  { id: "5", company: "Retail Dynamics", type: "Monthly Update", period: "December 2025", submittedDate: null, dueDate: "Jan 10, 2026", status: "overdue" },
  { id: "6", company: "PropTech Innovations", type: "Monthly Update", period: "January 2026", submittedDate: "Jan 27, 2026", dueDate: "Feb 10, 2026", status: "received" },
];
