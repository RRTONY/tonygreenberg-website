import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/optimizationData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * OPTIMIZATION TRACKING DATA
 * Daily meter showing progress toward fully optimized portfolio
 * 
 * © 2025 SIE Portfolio Intelligence™. All Rights Reserved.
 */

export interface OptimizationCategory {
  id: string;
  name: string;
  description: string;
  projectedSavings: number;
  realizedSavings: number;
  percentComplete: number;
  status: 'not-started' | 'in-progress' | 'blocked' | 'completed';
  startDate?: string;
  targetDate?: string;
  completedDate?: string;
  notes?: string;
}

export interface ValueShiftTarget {
  category: string;
  baselineValue: number;
  targetValue: number;
  currentValue: number;
  percentAchieved: number;
}

export interface DailyOptimizationScore {
  date: string;
  score: number; // 0-100
  documentCompliance: number;
  contractOptimization: number;
  taxEfficiency: number;
  vendorManagement: number;
  legalResolution: number;
  cashFlowOptimization: number;
}

// Engagement start baseline
export const engagementBaseline = {
  startDate: '2025-01-15',
  indexingCompleteDate: '2025-02-01',
  portfolioValueAtStart: 118900000,
  totalProjectedSavings: 8750000,
  totalProjectedValueShift: 14200000,
  timeToFullOptimization: 24, // months
};

// Optimization categories identified during indexing
export const optimizationCategories: OptimizationCategory[] = [
  {
    id: 'opt-001',
    name: 'Contract Renegotiations',
    description: 'Existing vendor and service contracts with renegotiation potential',
    projectedSavings: 2400000,
    realizedSavings: 890000,
    percentComplete: 37,
    status: 'in-progress',
    startDate: '2025-01-20',
    targetDate: '2025-09-30',
    notes: '14 contracts identified, 5 completed, 4 in negotiation, 5 pending'
  },
  {
    id: 'opt-002',
    name: 'Tax Structure Optimization',
    description: 'QOZ, Act 60, QSBS, and other tax-advantaged restructuring',
    projectedSavings: 3200000,
    realizedSavings: 450000,
    percentComplete: 14,
    status: 'in-progress',
    startDate: '2025-01-25',
    targetDate: '2026-04-15',
    notes: 'Major restructuring requires 2025 tax year planning'
  },
  {
    id: 'opt-003',
    name: 'Vendor Consolidation',
    description: 'Eliminating redundant service providers across portfolio',
    projectedSavings: 680000,
    realizedSavings: 340000,
    percentComplete: 50,
    status: 'in-progress',
    startDate: '2025-01-22',
    targetDate: '2025-06-30',
    notes: '6 vendors terminated, 4 more under review'
  },
  {
    id: 'opt-004',
    name: 'Insurance Optimization',
    description: 'Policy consolidation, coverage gaps, premium reduction',
    projectedSavings: 420000,
    realizedSavings: 180000,
    percentComplete: 43,
    status: 'in-progress',
    startDate: '2025-01-28',
    targetDate: '2025-08-31',
    notes: 'D&O and property policies renegotiated, umbrella pending'
  },
  {
    id: 'opt-005',
    name: 'Legal Cost Reduction',
    description: 'Fee arrangements, matter consolidation, alternative providers',
    projectedSavings: 750000,
    realizedSavings: 125000,
    percentComplete: 17,
    status: 'in-progress',
    startDate: '2025-02-01',
    targetDate: '2025-12-31',
    notes: 'Flat fee arrangements proposed for 3 ongoing matters'
  },
  {
    id: 'opt-006',
    name: 'Cash Flow Timing',
    description: 'Optimizing payment terms, collection acceleration',
    projectedSavings: 280000,
    realizedSavings: 95000,
    percentComplete: 34,
    status: 'in-progress',
    startDate: '2025-01-20',
    targetDate: '2025-07-31',
    notes: 'Net 60 terms negotiated with 4 major vendors'
  },
  {
    id: 'opt-007',
    name: 'Dead Deal Revival',
    description: 'Renegotiating terminated or stalled investments',
    projectedSavings: 520000,
    realizedSavings: 0,
    percentComplete: 0,
    status: 'not-started',
    targetDate: '2026-06-30',
    notes: '3 deals identified for potential revival'
  },
  {
    id: 'opt-008',
    name: 'Document Compliance Penalties',
    description: 'Avoiding late fees, penalties, and compliance costs',
    projectedSavings: 180000,
    realizedSavings: 65000,
    percentComplete: 36,
    status: 'in-progress',
    startDate: '2025-01-15',
    targetDate: '2025-12-31',
    notes: 'Ongoing - tied to document collection system'
  },
  {
    id: 'opt-009',
    name: 'Investment Manager Fee Review',
    description: 'Renegotiating management fees and carry structures',
    projectedSavings: 320000,
    realizedSavings: 0,
    percentComplete: 0,
    status: 'blocked',
    targetDate: '2025-09-30',
    notes: 'Awaiting Q2 performance data before initiating'
  }
];

// Value shift targets
export const valueShiftTargets: ValueShiftTarget[] = [
  {
    category: 'Portfolio NAV',
    baselineValue: 118900000,
    targetValue: 133100000,
    currentValue: 121500000,
    percentAchieved: 18
  },
  {
    category: 'Annual Cash Flow',
    baselineValue: 2400000,
    targetValue: 4800000,
    currentValue: 3100000,
    percentAchieved: 29
  },
  {
    category: 'Tax Efficiency',
    baselineValue: 62, // percent
    targetValue: 85,
    currentValue: 68,
    percentAchieved: 26
  },
  {
    category: 'Document Compliance',
    baselineValue: 54, // percent
    targetValue: 95,
    currentValue: 78,
    percentAchieved: 59
  },
  {
    category: 'Vendor Cost Ratio',
    baselineValue: 4.2, // percent of AUM
    targetValue: 2.8,
    currentValue: 3.6,
    percentAchieved: 43
  }
];

// Daily optimization scores (last 30 days)
export const dailyScores: DailyOptimizationScore[] = [
  { date: '2025-01-02', score: 32, documentCompliance: 54, contractOptimization: 12, taxEfficiency: 28, vendorManagement: 35, legalResolution: 22, cashFlowOptimization: 41 },
  { date: '2025-01-03', score: 33, documentCompliance: 55, contractOptimization: 13, taxEfficiency: 28, vendorManagement: 36, legalResolution: 22, cashFlowOptimization: 42 },
  { date: '2025-01-04', score: 33, documentCompliance: 56, contractOptimization: 13, taxEfficiency: 28, vendorManagement: 36, legalResolution: 23, cashFlowOptimization: 42 },
  { date: '2025-01-05', score: 34, documentCompliance: 57, contractOptimization: 14, taxEfficiency: 29, vendorManagement: 37, legalResolution: 23, cashFlowOptimization: 43 },
  { date: '2025-01-06', score: 35, documentCompliance: 58, contractOptimization: 15, taxEfficiency: 29, vendorManagement: 38, legalResolution: 24, cashFlowOptimization: 44 },
  { date: '2025-01-07', score: 36, documentCompliance: 60, contractOptimization: 17, taxEfficiency: 30, vendorManagement: 39, legalResolution: 24, cashFlowOptimization: 45 },
  { date: '2025-01-08', score: 37, documentCompliance: 61, contractOptimization: 18, taxEfficiency: 30, vendorManagement: 40, legalResolution: 25, cashFlowOptimization: 46 },
  { date: '2025-01-09', score: 38, documentCompliance: 62, contractOptimization: 20, taxEfficiency: 31, vendorManagement: 41, legalResolution: 25, cashFlowOptimization: 47 },
  { date: '2025-01-10', score: 39, documentCompliance: 64, contractOptimization: 22, taxEfficiency: 31, vendorManagement: 42, legalResolution: 26, cashFlowOptimization: 48 },
  { date: '2025-01-11', score: 40, documentCompliance: 65, contractOptimization: 24, taxEfficiency: 32, vendorManagement: 43, legalResolution: 26, cashFlowOptimization: 49 },
  { date: '2025-01-12', score: 41, documentCompliance: 66, contractOptimization: 25, taxEfficiency: 32, vendorManagement: 44, legalResolution: 27, cashFlowOptimization: 50 },
  { date: '2025-01-13', score: 42, documentCompliance: 68, contractOptimization: 27, taxEfficiency: 33, vendorManagement: 45, legalResolution: 27, cashFlowOptimization: 51 },
  { date: '2025-01-14', score: 43, documentCompliance: 69, contractOptimization: 28, taxEfficiency: 33, vendorManagement: 46, legalResolution: 28, cashFlowOptimization: 52 },
  { date: '2025-01-15', score: 44, documentCompliance: 70, contractOptimization: 30, taxEfficiency: 34, vendorManagement: 47, legalResolution: 28, cashFlowOptimization: 53 },
  { date: '2025-01-16', score: 45, documentCompliance: 71, contractOptimization: 31, taxEfficiency: 34, vendorManagement: 48, legalResolution: 29, cashFlowOptimization: 54 },
  { date: '2025-01-17', score: 46, documentCompliance: 72, contractOptimization: 33, taxEfficiency: 35, vendorManagement: 48, legalResolution: 29, cashFlowOptimization: 55 },
  { date: '2025-01-18', score: 46, documentCompliance: 73, contractOptimization: 34, taxEfficiency: 35, vendorManagement: 49, legalResolution: 30, cashFlowOptimization: 55 },
  { date: '2025-01-19', score: 47, documentCompliance: 74, contractOptimization: 35, taxEfficiency: 36, vendorManagement: 49, legalResolution: 30, cashFlowOptimization: 56 },
  { date: '2025-01-20', score: 48, documentCompliance: 75, contractOptimization: 36, taxEfficiency: 36, vendorManagement: 50, legalResolution: 31, cashFlowOptimization: 57 },
  { date: '2025-01-21', score: 49, documentCompliance: 76, contractOptimization: 37, taxEfficiency: 37, vendorManagement: 50, legalResolution: 31, cashFlowOptimization: 58 },
  { date: '2025-01-22', score: 50, documentCompliance: 77, contractOptimization: 38, taxEfficiency: 37, vendorManagement: 51, legalResolution: 32, cashFlowOptimization: 59 },
  { date: '2025-01-23', score: 51, documentCompliance: 78, contractOptimization: 39, taxEfficiency: 38, vendorManagement: 51, legalResolution: 32, cashFlowOptimization: 60 },
  { date: '2025-01-24', score: 52, documentCompliance: 78, contractOptimization: 40, taxEfficiency: 38, vendorManagement: 52, legalResolution: 33, cashFlowOptimization: 61 },
  { date: '2025-01-25', score: 52, documentCompliance: 79, contractOptimization: 41, taxEfficiency: 39, vendorManagement: 52, legalResolution: 33, cashFlowOptimization: 61 },
  { date: '2025-01-26', score: 53, documentCompliance: 79, contractOptimization: 42, taxEfficiency: 39, vendorManagement: 53, legalResolution: 34, cashFlowOptimization: 62 },
  { date: '2025-01-27', score: 54, documentCompliance: 80, contractOptimization: 43, taxEfficiency: 40, vendorManagement: 53, legalResolution: 34, cashFlowOptimization: 63 },
  { date: '2025-01-28', score: 55, documentCompliance: 80, contractOptimization: 44, taxEfficiency: 40, vendorManagement: 54, legalResolution: 35, cashFlowOptimization: 64 },
  { date: '2025-01-29', score: 56, documentCompliance: 81, contractOptimization: 45, taxEfficiency: 41, vendorManagement: 54, legalResolution: 35, cashFlowOptimization: 65 },
  { date: '2025-01-30', score: 57, documentCompliance: 81, contractOptimization: 46, taxEfficiency: 41, vendorManagement: 55, legalResolution: 36, cashFlowOptimization: 66 },
  { date: '2025-01-31', score: 58, documentCompliance: 82, contractOptimization: 47, taxEfficiency: 42, vendorManagement: 55, legalResolution: 36, cashFlowOptimization: 67 },
];

// Calculate current optimization status
export const calculateOptimizationStatus = () => {
  const totalProjected = optimizationCategories.reduce((sum, c) => sum + c.projectedSavings, 0);
  const totalRealized = optimizationCategories.reduce((sum, c) => sum + c.realizedSavings, 0);
  const overallPercent = Math.round((totalRealized / totalProjected) * 100);
  
  const latestScore = dailyScores[dailyScores.length - 1];
  const previousScore = dailyScores[dailyScores.length - 2];
  const dailyChange = latestScore.score - previousScore.score;
  
  const weekAgoScore = dailyScores[dailyScores.length - 8];
  const weeklyChange = latestScore.score - weekAgoScore.score;
  
  const monthAgoScore = dailyScores[0];
  const monthlyChange = latestScore.score - monthAgoScore.score;
  
  // Estimate days to full optimization based on current trajectory
  const daysRemaining = Math.round((100 - latestScore.score) / (monthlyChange / 30));
  
  return {
    totalProjected,
    totalRealized,
    overallPercent,
    currentScore: latestScore.score,
    dailyChange,
    weeklyChange,
    monthlyChange,
    daysToFullOptimization: daysRemaining,
    targetScore: 100,
    categoriesComplete: optimizationCategories.filter(c => c.status === 'completed').length,
    categoriesInProgress: optimizationCategories.filter(c => c.status === 'in-progress').length,
    categoriesBlocked: optimizationCategories.filter(c => c.status === 'blocked').length,
    categoriesNotStarted: optimizationCategories.filter(c => c.status === 'not-started').length
  };
};

export const optimizationStatus = calculateOptimizationStatus();
