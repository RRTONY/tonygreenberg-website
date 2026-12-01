import "server-only";

// The deadline rows the Manus app's Deadlines page (client/src/pages/Deadlines.tsx) wrote inline.

export type DeadlineStatus = "overdue" | "urgent" | "upcoming" | "completed";

export type Deadline = {
  id: string;
  title: string;
  company: string;
  dueDate: string;
  daysRemaining: number;
  status: DeadlineStatus;
  type: string;
};

export const allDeadlines: Deadline[] = [
  { id: "1", title: "Q4 Financials", company: "Company X", dueDate: "Jan 15, 2026", daysRemaining: -14, status: "overdue", type: "Quarterly" },
  { id: "2", title: "Insurance Renewal", company: "Property Y", dueDate: "Jan 24, 2026", daysRemaining: -7, status: "overdue", type: "Annual" },
  { id: "3", title: "Monthly Report", company: "Company Z", dueDate: "Jan 31, 2026", daysRemaining: 0, status: "urgent", type: "Monthly" },
  { id: "4", title: "PR Property Tax", company: "Tax Payment", dueDate: "Feb 1, 2026", daysRemaining: 1, status: "urgent", type: "Tax" },
  { id: "5", title: "409A Valuation Expires", company: "Company A", dueDate: "Feb 5, 2026", daysRemaining: 5, status: "upcoming", type: "Compliance" },
  { id: "6", title: "K-1s Due", company: "7 Entities", dueDate: "Mar 15, 2026", daysRemaining: 43, status: "upcoming", type: "Tax" },
  { id: "7", title: "Loan Covenant Certification", company: "Bank of America", dueDate: "Mar 20, 2026", daysRemaining: 48, status: "upcoming", type: "Compliance" },
  { id: "8", title: "Board Meeting", company: "Company B", dueDate: "Mar 25, 2026", daysRemaining: 53, status: "upcoming", type: "Governance" },
  { id: "9", title: "Annual Audit", company: "Company C", dueDate: "Apr 15, 2026", daysRemaining: 74, status: "upcoming", type: "Annual" },
  { id: "10", title: "Cap Table Update", company: "Company D", dueDate: "Feb 28, 2026", daysRemaining: 28, status: "upcoming", type: "Quarterly" },
];
