import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/statusData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * PORTFOLIO STATUS DATA
 * Emergencies, Crisis, Miracles & Prioritized Task Queue
 * 
 * "A great dashboard doesn't ask 'What's happening?' 
 *  It whispers 'What needs your attention right now?'"
 * 
 * © 2025 SIE Portfolio Intelligence™. All Rights Reserved.
 */

export type StatusType = "emergency" | "crisis" | "miracle";
export type TaskPriority = "critical" | "high" | "medium" | "low";
export type TaskTimeframe = "today" | "this_week" | "next_month" | "next_year";

export interface StatusEvent {
  id: string;
  type: StatusType;
  title: string;
  description: string;
  investment: string;
  region: string;
  severity: number; // 1-10
  dateIdentified: string;
  daysActive: number;
  assignedTo: string;
  status: "active" | "monitoring" | "resolved";
  coordinates: { lat: number; lng: number };
}

export interface PrioritizedTask {
  id: string;
  title: string;
  description: string;
  timeframe: TaskTimeframe;
  priority: TaskPriority;
  linkedInvestment?: string;
  assignedTo: string;
  dueDate: string;
  estimatedHours: number;
  dependencies?: string[];
  status: "pending" | "in_progress" | "blocked" | "completed";
  queuePosition: number;
}

// Emergencies - Active fires requiring immediate attention
// Crisis - Ongoing challenges being managed
// Miracles - Unexpected wins and breakthroughs
export const statusEvents: StatusEvent[] = [
  // EMERGENCIES - Red hot, needs action NOW
  {
    id: "emg-001",
    type: "emergency",
    title: "Regulatory Filing Deadline",
    description: "SEC filing due in 48 hours, missing signatures from two board members",
    investment: "TechVenture Alpha",
    region: "North America",
    severity: 9,
    dateIdentified: "2025-01-30",
    daysActive: 2,
    assignedTo: "David Park",
    status: "active",
    coordinates: { lat: 37.7749, lng: -122.4194 }
  },
  {
    id: "emg-002",
    type: "emergency",
    title: "Key Employee Departure",
    description: "CTO submitted resignation, 30-day notice period started",
    investment: "HealthTech Solutions",
    region: "North America",
    severity: 8,
    dateIdentified: "2025-01-28",
    daysActive: 4,
    assignedTo: "Sarah Chen",
    status: "active",
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: "emg-003",
    type: "emergency",
    title: "Grid Connection Delay",
    description: "Utility company delayed interconnection by 6 months, impacts revenue",
    investment: "GreenEnergy Partners",
    region: "Caribbean",
    severity: 7,
    dateIdentified: "2025-01-25",
    daysActive: 7,
    assignedTo: "Carlos Martinez",
    status: "active",
    coordinates: { lat: 18.4655, lng: -66.1057 }
  },

  // CRISIS - Orange, being managed but needs attention
  {
    id: "crs-001",
    type: "crisis",
    title: "Cash Runway Concern",
    description: "18-month runway reduced to 12 months due to slower sales cycle",
    investment: "AgriTech Innovations",
    region: "Central America",
    severity: 6,
    dateIdentified: "2025-01-15",
    daysActive: 17,
    assignedTo: "Elena Vasquez",
    status: "monitoring",
    coordinates: { lat: 9.9281, lng: -84.0907 }
  },
  {
    id: "crs-002",
    type: "crisis",
    title: "Supply Chain Disruption",
    description: "Key component supplier facing bankruptcy, seeking alternatives",
    investment: "CleanTech Europe",
    region: "Europe",
    severity: 5,
    dateIdentified: "2025-01-10",
    daysActive: 22,
    assignedTo: "Marcus Rodriguez",
    status: "monitoring",
    coordinates: { lat: 52.3676, lng: 4.9041 }
  },
  {
    id: "crs-003",
    type: "crisis",
    title: "Permit Delays",
    description: "Environmental permits taking longer than expected, 3-month delay",
    investment: "African Solar Initiative",
    region: "Africa",
    severity: 5,
    dateIdentified: "2025-01-05",
    daysActive: 27,
    assignedTo: "Ahmed Hassan",
    status: "monitoring",
    coordinates: { lat: -1.2921, lng: 36.8219 }
  },
  {
    id: "crs-004",
    type: "crisis",
    title: "Currency Exposure",
    description: "Local currency depreciation impacting USD returns by 15%",
    investment: "EduTech Brazil",
    region: "South America",
    severity: 4,
    dateIdentified: "2025-01-01",
    daysActive: 31,
    assignedTo: "Jennifer Wu",
    status: "monitoring",
    coordinates: { lat: -23.5505, lng: -46.6333 }
  },

  // MIRACLES - Green, unexpected wins
  {
    id: "mir-001",
    type: "miracle",
    title: "Acquisition Offer Received",
    description: "Strategic buyer offering 4x our basis, board evaluating",
    investment: "DeFi Protocol X",
    region: "Global",
    severity: 10,
    dateIdentified: "2025-01-29",
    daysActive: 3,
    assignedTo: "Brock Pierce",
    status: "active",
    coordinates: { lat: 1.3521, lng: 103.8198 }
  },
  {
    id: "mir-002",
    type: "miracle",
    title: "Government Grant Awarded",
    description: "$5M federal grant for rural electrification program",
    investment: "African Solar Initiative",
    region: "Africa",
    severity: 8,
    dateIdentified: "2025-01-20",
    daysActive: 12,
    assignedTo: "Ahmed Hassan",
    status: "active",
    coordinates: { lat: -1.2921, lng: 36.8219 }
  },
  {
    id: "mir-003",
    type: "miracle",
    title: "Major Partnership Signed",
    description: "Fortune 500 company signed 5-year distribution agreement",
    investment: "HealthTech Solutions",
    region: "North America",
    severity: 9,
    dateIdentified: "2025-01-22",
    daysActive: 10,
    assignedTo: "Sarah Chen",
    status: "active",
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: "mir-004",
    type: "miracle",
    title: "Carbon Credit Premium",
    description: "Credits selling at 40% premium to market due to quality certification",
    investment: "GreenEnergy Partners",
    region: "Caribbean",
    severity: 7,
    dateIdentified: "2025-01-18",
    daysActive: 14,
    assignedTo: "Carlos Martinez",
    status: "active",
    coordinates: { lat: 18.4655, lng: -66.1057 }
  },
  {
    id: "mir-005",
    type: "miracle",
    title: "Viral Product Launch",
    description: "New feature went viral, 500K new users in 48 hours",
    investment: "FinTech Philippines",
    region: "Southeast Asia",
    severity: 8,
    dateIdentified: "2025-01-27",
    daysActive: 5,
    assignedTo: "Maria Santos",
    status: "active",
    coordinates: { lat: 14.5995, lng: 120.9842 }
  }
];

// Prioritized Task Queue
export const prioritizedTasks: PrioritizedTask[] = [
  // TODAY - Critical actions
  {
    id: "task-001",
    title: "Sign SEC filing documents",
    description: "Review and sign 10-K filing for TechVenture Alpha",
    timeframe: "today",
    priority: "critical",
    linkedInvestment: "TechVenture Alpha",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-01",
    estimatedHours: 1,
    status: "pending",
    queuePosition: 1
  },
  {
    id: "task-002",
    title: "Call CTO candidate",
    description: "Interview replacement CTO for HealthTech Solutions",
    timeframe: "today",
    priority: "critical",
    linkedInvestment: "HealthTech Solutions",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-01",
    estimatedHours: 1,
    status: "pending",
    queuePosition: 2
  },
  {
    id: "task-003",
    title: "Review acquisition offer",
    description: "Analyze 4x offer for DeFi Protocol X with legal team",
    timeframe: "today",
    priority: "critical",
    linkedInvestment: "DeFi Protocol X",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-01",
    estimatedHours: 2,
    status: "pending",
    queuePosition: 3
  },
  {
    id: "task-004",
    title: "Approve Q4 financials",
    description: "Sign off on quarterly financial statements",
    timeframe: "today",
    priority: "high",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-01",
    estimatedHours: 1,
    status: "pending",
    queuePosition: 4
  },

  // THIS WEEK
  {
    id: "task-005",
    title: "Board meeting prep",
    description: "Prepare materials for GreenEnergy Partners board meeting",
    timeframe: "this_week",
    priority: "high",
    linkedInvestment: "GreenEnergy Partners",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-05",
    estimatedHours: 4,
    status: "pending",
    queuePosition: 5
  },
  {
    id: "task-006",
    title: "Meet with utility executives",
    description: "Negotiate grid connection timeline with PREPA",
    timeframe: "this_week",
    priority: "high",
    linkedInvestment: "GreenEnergy Partners",
    assignedTo: "Carlos Martinez",
    dueDate: "2025-02-06",
    estimatedHours: 3,
    status: "pending",
    queuePosition: 6
  },
  {
    id: "task-007",
    title: "Review bridge financing terms",
    description: "Evaluate bridge loan options for AgriTech runway extension",
    timeframe: "this_week",
    priority: "high",
    linkedInvestment: "AgriTech Innovations",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-07",
    estimatedHours: 2,
    status: "pending",
    queuePosition: 7
  },
  {
    id: "task-008",
    title: "Tax planning session",
    description: "Q1 tax optimization review with KPMG",
    timeframe: "this_week",
    priority: "medium",
    assignedTo: "Jennifer Wu",
    dueDate: "2025-02-07",
    estimatedHours: 3,
    status: "pending",
    queuePosition: 8
  },
  {
    id: "task-009",
    title: "LP update call",
    description: "Quarterly update call with Wilson Family Office",
    timeframe: "this_week",
    priority: "medium",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-06",
    estimatedHours: 1,
    status: "pending",
    queuePosition: 9
  },
  {
    id: "task-010",
    title: "Review new deal memo",
    description: "Evaluate climate tech opportunity from SoftBank intro",
    timeframe: "this_week",
    priority: "medium",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-07",
    estimatedHours: 2,
    status: "pending",
    queuePosition: 10
  },

  // NEXT MONTH
  {
    id: "task-011",
    title: "Annual portfolio review",
    description: "Comprehensive review of all 10 portfolio companies",
    timeframe: "next_month",
    priority: "high",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-28",
    estimatedHours: 16,
    status: "pending",
    queuePosition: 11
  },
  {
    id: "task-012",
    title: "Impact report publication",
    description: "Finalize and publish annual impact report",
    timeframe: "next_month",
    priority: "high",
    assignedTo: "Lisa Thompson",
    dueDate: "2025-02-20",
    estimatedHours: 20,
    status: "pending",
    queuePosition: 12
  },
  {
    id: "task-013",
    title: "PPLI policy review",
    description: "Annual review of Private Placement Life Insurance structure",
    timeframe: "next_month",
    priority: "medium",
    assignedTo: "Jennifer Wu",
    dueDate: "2025-02-25",
    estimatedHours: 4,
    status: "pending",
    queuePosition: 13
  },
  {
    id: "task-014",
    title: "ESG audit preparation",
    description: "Prepare documentation for third-party ESG audit",
    timeframe: "next_month",
    priority: "medium",
    assignedTo: "Elena Vasquez",
    dueDate: "2025-02-28",
    estimatedHours: 12,
    status: "pending",
    queuePosition: 14
  },
  {
    id: "task-015",
    title: "Rebalancing execution",
    description: "Execute approved portfolio rebalancing recommendations",
    timeframe: "next_month",
    priority: "medium",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-15",
    estimatedHours: 8,
    status: "pending",
    queuePosition: 15
  },
  {
    id: "task-016",
    title: "New LP meeting",
    description: "Presentation to potential Japanese LP (SoftBank intro)",
    timeframe: "next_month",
    priority: "medium",
    linkedInvestment: "Fund III",
    assignedTo: "Brock Pierce",
    dueDate: "2025-02-22",
    estimatedHours: 4,
    status: "pending",
    queuePosition: 16
  },

  // NEXT YEAR
  {
    id: "task-017",
    title: "Fund III launch",
    description: "Launch third impact fund with $500M target",
    timeframe: "next_year",
    priority: "high",
    assignedTo: "Brock Pierce",
    dueDate: "2025-09-01",
    estimatedHours: 200,
    status: "pending",
    queuePosition: 17
  },
  {
    id: "task-018",
    title: "Puerto Rico expansion",
    description: "Double GreenEnergy capacity with new solar installations",
    timeframe: "next_year",
    priority: "high",
    linkedInvestment: "GreenEnergy Partners",
    assignedTo: "Carlos Martinez",
    dueDate: "2025-12-31",
    estimatedHours: 500,
    status: "pending",
    queuePosition: 18
  },
  {
    id: "task-019",
    title: "Africa fund deployment",
    description: "Deploy remaining $15M in African clean energy projects",
    timeframe: "next_year",
    priority: "high",
    linkedInvestment: "African Solar Initiative",
    assignedTo: "Ahmed Hassan",
    dueDate: "2025-12-31",
    estimatedHours: 300,
    status: "pending",
    queuePosition: 19
  },
  {
    id: "task-020",
    title: "Exit planning",
    description: "Prepare 3 portfolio companies for potential exit",
    timeframe: "next_year",
    priority: "medium",
    assignedTo: "Brock Pierce",
    dueDate: "2025-12-31",
    estimatedHours: 100,
    status: "pending",
    queuePosition: 20
  },
  {
    id: "task-021",
    title: "Carbon credit marketplace",
    description: "Launch proprietary carbon credit trading platform",
    timeframe: "next_year",
    priority: "medium",
    assignedTo: "Marcus Rodriguez",
    dueDate: "2025-10-01",
    estimatedHours: 400,
    status: "pending",
    queuePosition: 21
  },
  {
    id: "task-022",
    title: "Impact measurement 2.0",
    description: "Implement Howard Buffett iRR across all investments",
    timeframe: "next_year",
    priority: "medium",
    assignedTo: "Elena Vasquez",
    dueDate: "2025-06-30",
    estimatedHours: 80,
    status: "pending",
    queuePosition: 22
  }
];

// Get tasks by timeframe
export const getTasksByTimeframe = (timeframe: TaskTimeframe): PrioritizedTask[] => {
  return prioritizedTasks
    .filter(t => t.timeframe === timeframe)
    .sort((a, b) => a.queuePosition - b.queuePosition);
};

// Get status events by type
export const getEventsByType = (type: StatusType): StatusEvent[] => {
  return statusEvents.filter(e => e.type === type);
};

// Summary statistics
export const statusSummary = {
  emergencies: statusEvents.filter(e => e.type === "emergency").length,
  crises: statusEvents.filter(e => e.type === "crisis").length,
  miracles: statusEvents.filter(e => e.type === "miracle").length,
  totalActive: statusEvents.filter(e => e.status === "active").length,
  avgSeverity: statusEvents.reduce((sum, e) => sum + e.severity, 0) / statusEvents.length,
};

export const taskSummary = {
  today: prioritizedTasks.filter(t => t.timeframe === "today").length,
  thisWeek: prioritizedTasks.filter(t => t.timeframe === "this_week").length,
  nextMonth: prioritizedTasks.filter(t => t.timeframe === "next_month").length,
  nextYear: prioritizedTasks.filter(t => t.timeframe === "next_year").length,
  totalHours: prioritizedTasks.reduce((sum, t) => sum + t.estimatedHours, 0),
  criticalTasks: prioritizedTasks.filter(t => t.priority === "critical").length,
};


// Brock Help Factor - Where Brock's Personal Touch Creates Maximum Leverage
export interface BrockHelpTask {
  id: string;
  title: string;
  investment: string;
  helpScore: number; // 1-10 how much Brock can help
  hurtRisk: number; // 1-10 risk of association hurting
  netImpact: number; // Net benefit (-10 to +10)
  actionType: 'call' | 'meeting' | 'introduction' | 'media' | 'negotiation' | 'presence';
  description: string;
  timeRequired: string;
  potentialValue: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  dueDate: string;
  recentNews?: {
    title: string;
    url: string;
    sentiment: 'positive' | 'neutral' | 'negative';
  };
}

export const brockHelpTasks: BrockHelpTask[] = [
  // HIGH LEVERAGE - Brock's involvement creates significant value
  {
    id: "brock-001",
    title: "Dollar Donation Club - Crypto Integration Launch",
    investment: "Dollar Donation Club",
    helpScore: 9,
    hurtRisk: 2,
    netImpact: 7,
    actionType: "media",
    description: "Record video announcement for crypto donation feature launch. Brock's crypto credibility drives adoption.",
    timeRequired: "2 hours",
    potentialValue: "$500K in new donations first month",
    priority: "critical",
    dueDate: "2025-02-03",
    recentNews: {
      title: "Dollar Donation Club Reaches 1M Active Donors",
      url: "https://techcrunch.com/2025/12/15/dollar-donation-club-milestone",
      sentiment: "positive"
    }
  },
  {
    id: "brock-002",
    title: "DeFi Protocol X - Exchange Listing Intro",
    investment: "DeFi Protocol X",
    helpScore: 8,
    hurtRisk: 3,
    netImpact: 5,
    actionType: "introduction",
    description: "Introduce team to Binance listing committee. Brock's relationships can accelerate timeline by 6 months.",
    timeRequired: "1 hour call + follow-up",
    potentialValue: "$2M+ liquidity improvement",
    priority: "high",
    dueDate: "2025-02-05",
    recentNews: {
      title: "DeFi Protocol X Receives 4x Acquisition Offer",
      url: "https://coindesk.com/2025/01/29/defi-protocol-acquisition",
      sentiment: "positive"
    }
  },
  {
    id: "brock-003",
    title: "Hospital Humacao - Governor Meeting",
    investment: "Hospital Humacao",
    helpScore: 8,
    hurtRisk: 5,
    netImpact: 3,
    actionType: "meeting",
    description: "Meet with PR Governor to discuss hospital funding. Brock's PR relationships and commitment to island are assets.",
    timeRequired: "Half day in San Juan",
    potentialValue: "$15M in government support",
    priority: "high",
    dueDate: "2025-02-10",
    recentNews: {
      title: "Puerto Rico Hospital Project Faces Funding Questions",
      url: "https://caribbeanbusiness.com/2025/01/hospital-humacao",
      sentiment: "negative"
    }
  },
  {
    id: "brock-004",
    title: "GreenEnergy Corp - Carbon Credit Marketing",
    investment: "GreenEnergy Corp",
    helpScore: 7,
    hurtRisk: 2,
    netImpact: 5,
    actionType: "media",
    description: "Keynote at carbon credit conference to promote GreenEnergy's verified credits. ESG narrative alignment.",
    timeRequired: "1 day travel + presentation",
    potentialValue: "$3M in credit pre-sales",
    priority: "medium",
    dueDate: "2025-02-20"
  },
  {
    id: "brock-005",
    title: "Blockchain Capital - LP Dinner",
    investment: "Blockchain Capital Fund III",
    helpScore: 7,
    hurtRisk: 2,
    netImpact: 5,
    actionType: "presence",
    description: "Attend LP dinner to support fundraising for Fund IV. Brock's presence validates crypto thesis.",
    timeRequired: "Evening event",
    potentialValue: "Strengthen relationship for future deal flow",
    priority: "medium",
    dueDate: "2025-02-15"
  },
  
  // CAUTION - Higher hurt risk, proceed carefully
  {
    id: "brock-006",
    title: "Media Ventures - Talent Partnership",
    investment: "Media Ventures LLC",
    helpScore: 5,
    hurtRisk: 6,
    netImpact: -1,
    actionType: "meeting",
    description: "Meeting with A-list talent agency. CAUTION: Past controversies may affect perception. Consider sending proxy.",
    timeRequired: "2 hours",
    potentialValue: "$1M+ in talent deals",
    priority: "low",
    dueDate: "2025-03-01"
  },
  {
    id: "brock-007",
    title: "HealthTech Solutions - Hospital Partnership",
    investment: "HealthTech Solutions",
    helpScore: 6,
    hurtRisk: 4,
    netImpact: 2,
    actionType: "introduction",
    description: "Intro to major hospital network CEO. Healthcare sector sensitive - prepare talking points carefully.",
    timeRequired: "1 hour call",
    potentialValue: "$5M pilot contract",
    priority: "medium",
    dueDate: "2025-02-25"
  }
];

// Summary: Where Brock Creates Most Value
export const brockImpactSummary = {
  totalHighLeverageTasks: 5,
  totalCautionTasks: 2,
  estimatedValueCreation: "$25.5M",
  estimatedTimeRequired: "32 hours",
  averageNetImpact: 4.3,
  topLeverageAreas: [
    "Crypto/Web3 credibility and introductions",
    "Impact investing narrative and media",
    "Puerto Rico government relationships",
    "LP and investor relationships",
    "Conference keynotes and thought leadership"
  ],
  areasToAvoid: [
    "Traditional media/entertainment talent deals",
    "Highly regulated financial services",
    "Political campaigns or endorsements"
  ]
};
