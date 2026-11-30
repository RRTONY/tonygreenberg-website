import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/investmentLifeData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/*
 * Brock Pierce - Complete Investment Life Data
 * Comprehensive tracking of all investments, grades, loans, art, firsts, and bucket list
 */

// ============================================
// BROCK'S FIRSTS - Pioneering Achievements
// ============================================
export interface FirstAchievement {
  id: string;
  year: number;
  achievement: string;
  description: string;
  impact: string;
  category: 'crypto' | 'tech' | 'entertainment' | 'philanthropy' | 'politics';
}

export const brockFirsts: FirstAchievement[] = [
  {
    id: 'first-1',
    year: 2013,
    achievement: 'First ICO Ever (Mastercoin)',
    description: 'Co-founded Mastercoin which conducted the first Initial Coin Offering in cryptocurrency history',
    impact: 'Created the ICO model that raised $50B+ industry-wide',
    category: 'crypto',
  },
  {
    id: 'first-2',
    year: 2014,
    achievement: 'First Stablecoin (Tether)',
    description: 'Co-founded Tether, the first dollar-pegged stablecoin',
    impact: 'Tether now processes $2T+ annually, largest stablecoin by market cap',
    category: 'crypto',
  },
  {
    id: 'first-3',
    year: 2013,
    achievement: 'First Crypto VC Fund (Blockchain Capital)',
    description: 'Co-founded Blockchain Capital, the first venture fund focused on blockchain',
    impact: 'Pioneered institutional crypto investing, 35+ portfolio companies',
    category: 'crypto',
  },
  {
    id: 'first-4',
    year: 2017,
    achievement: 'Largest ICO Ever ($4B - EOS/Block.one)',
    description: 'Co-founded Block.one which raised $4 billion in the EOS token sale',
    impact: 'Largest crowdfunding event in history at the time',
    category: 'crypto',
  },
  {
    id: 'first-5',
    year: 1999,
    achievement: 'First Virtual Currency Company (IGE)',
    description: 'Founded Internet Gaming Entertainment, pioneering virtual currency trading',
    impact: 'Sold for $60M+, proved digital assets have real value',
    category: 'tech',
  },
  {
    id: 'first-6',
    year: 2017,
    achievement: 'First Crypto-Backed Mortgage',
    description: 'Obtained the first mortgage in history backed by cryptocurrency holdings',
    impact: 'Pioneered crypto as collateral for traditional finance',
    category: 'crypto',
  },
  {
    id: 'first-7',
    year: 2018,
    achievement: 'First Crypto Jurisdiction (Puerto Rico)',
    description: 'Led the movement to establish Puerto Rico as a crypto-friendly jurisdiction',
    impact: 'Attracted billions in crypto investment to Puerto Rico',
    category: 'crypto',
  },
  {
    id: 'first-8',
    year: 2020,
    achievement: 'First Crypto Presidential Candidate',
    description: 'Ran for US President as an independent, first major crypto advocate to do so',
    impact: 'Brought blockchain policy to national political discourse',
    category: 'politics',
  },
  {
    id: 'first-9',
    year: 2014,
    achievement: 'Chairman of Bitcoin Foundation',
    description: 'Became Chairman of the Bitcoin Foundation, the leading Bitcoin advocacy organization',
    impact: 'Shaped early Bitcoin policy and adoption globally',
    category: 'crypto',
  },
  {
    id: 'first-10',
    year: 1992,
    achievement: 'Child Actor to Tech Entrepreneur',
    description: 'Transitioned from Disney child star (Mighty Ducks) to tech pioneer',
    impact: 'Unique path from entertainment to becoming a crypto billionaire',
    category: 'entertainment',
  },
];

// ============================================
// BUCKET LIST - Things to Conquer Next
// ============================================
export interface BucketListItem {
  id: string;
  goal: string;
  category: 'investment' | 'impact' | 'personal' | 'legacy' | 'adventure';
  timeframe: string;
  status: 'not_started' | 'in_progress' | 'planning' | 'completed';
  potentialValue?: string;
  notes?: string;
}

export const bucketList: BucketListItem[] = [
  {
    id: 'bucket-1',
    goal: 'Tokenize $1 Trillion in Real World Assets',
    category: 'investment',
    timeframe: '2025-2030',
    status: 'in_progress',
    potentialValue: '$10B+ in fees',
    notes: 'Leading the RWA tokenization movement',
  },
  {
    id: 'bucket-2',
    goal: 'Impact 1 Billion Lives Directly',
    category: 'impact',
    timeframe: 'Lifetime',
    status: 'in_progress',
    potentialValue: 'Immeasurable',
    notes: 'Current: ~12.4M lives impacted',
  },
  {
    id: 'bucket-3',
    goal: 'Build Crypto City in Puerto Rico',
    category: 'legacy',
    timeframe: '2025-2035',
    status: 'in_progress',
    potentialValue: '$5B+ economic impact',
    notes: 'Sol, Puertopia vision',
  },
  {
    id: 'bucket-4',
    goal: 'First Crypto Bank Charter',
    category: 'investment',
    timeframe: '2025-2027',
    status: 'planning',
    potentialValue: '$500M+',
    notes: 'Full banking license for crypto institution',
  },
  {
    id: 'bucket-5',
    goal: 'Space Tourism Investment',
    category: 'adventure',
    timeframe: '2026-2028',
    status: 'planning',
    potentialValue: '$100M+',
    notes: 'Early investor in commercial space',
  },
  {
    id: 'bucket-6',
    goal: 'Decentralized Autonomous Country',
    category: 'legacy',
    timeframe: '2030+',
    status: 'not_started',
    potentialValue: 'Revolutionary',
    notes: 'Blockchain-governed jurisdiction',
  },
  {
    id: 'bucket-7',
    goal: 'Oscar for Documentary',
    category: 'personal',
    timeframe: '2026-2028',
    status: 'planning',
    potentialValue: 'Cultural impact',
    notes: 'CryptoKnights or similar project',
  },
  {
    id: 'bucket-8',
    goal: 'Carbon Negative Portfolio',
    category: 'impact',
    timeframe: '2025-2027',
    status: 'in_progress',
    potentialValue: '$50M in carbon credits',
    notes: 'All investments net carbon negative',
  },
  {
    id: 'bucket-9',
    goal: 'Cure a Disease Through Funding',
    category: 'impact',
    timeframe: 'Lifetime',
    status: 'in_progress',
    potentialValue: 'Millions of lives',
    notes: 'Healthcare investments in Puerto Rico',
  },
  {
    id: 'bucket-10',
    goal: 'Visit Every Country',
    category: 'adventure',
    timeframe: 'Ongoing',
    status: 'in_progress',
    notes: 'Currently visited 100+ countries',
  },
];

// ============================================
// LIFETIME INVESTMENTS WITH GRADES
// ============================================
export interface LifetimeInvestment {
  id: string;
  name: string;
  type: 'founder' | 'co-founder' | 'investor' | 'advisor';
  sector: string;
  yearStarted: number;
  yearExited?: number;
  initialInvestment: number;
  currentValue: number;
  peakValue?: number;
  returnMultiple: number;
  status: 'active' | 'exited' | 'failed' | 'acquired' | 'ipo';
  
  // Grades (A+ to F)
  grades: {
    impactScore: string; // Lives impacted grade
    moneyMade: string; // Financial return grade
    timeToLiquidity: string; // Speed to returns grade
    transformationPotential: string; // Industry change grade
    overallGrade: string;
  };
  
  // Metrics
  livesImpacted?: number;
  yearsToLiquidity?: number;
  industryRank?: number;
  
  description: string;
  keyMilestones: string[];
}

export const lifetimeInvestments: LifetimeInvestment[] = [
  // LEGENDARY WINS
  {
    id: 'inv-1',
    name: 'Tether (USDT)',
    type: 'co-founder',
    sector: 'Stablecoin',
    yearStarted: 2014,
    yearExited: 2020,
    initialInvestment: 100000,
    currentValue: 0,
    peakValue: 500000000,
    returnMultiple: 5000,
    status: 'exited',
    grades: {
      impactScore: 'A+',
      moneyMade: 'A+',
      timeToLiquidity: 'A',
      transformationPotential: 'A+',
      overallGrade: 'A+',
    },
    livesImpacted: 100000000,
    yearsToLiquidity: 6,
    industryRank: 1,
    description: 'Co-founded the first and largest stablecoin. Tether now processes over $2 trillion annually.',
    keyMilestones: [
      '2014: Founded with Reeve Collins and Craig Sellars',
      '2017: Became largest stablecoin by volume',
      '2020: Exited position, no longer holds USDT',
      '2024: Tether market cap exceeds $100B',
    ],
  },
  {
    id: 'inv-2',
    name: 'Block.one / EOS',
    type: 'co-founder',
    sector: 'Blockchain Platform',
    yearStarted: 2017,
    initialInvestment: 500000,
    currentValue: 50000000,
    peakValue: 200000000,
    returnMultiple: 100,
    status: 'active',
    grades: {
      impactScore: 'A',
      moneyMade: 'A+',
      timeToLiquidity: 'A+',
      transformationPotential: 'B+',
      overallGrade: 'A',
    },
    livesImpacted: 5000000,
    yearsToLiquidity: 1,
    industryRank: 5,
    description: 'Raised $4 billion in the largest ICO ever. EOS became a top 10 cryptocurrency.',
    keyMilestones: [
      '2017: Founded Block.one',
      '2018: Completed $4B ICO - largest ever',
      '2019: SEC settlement for $24M',
      '2021: Community halted $250M payment dispute',
    ],
  },
  {
    id: 'inv-3',
    name: 'Blockchain Capital',
    type: 'co-founder',
    sector: 'Venture Capital',
    yearStarted: 2013,
    initialInvestment: 1000000,
    currentValue: 75000000,
    returnMultiple: 75,
    status: 'active',
    grades: {
      impactScore: 'A',
      moneyMade: 'A',
      timeToLiquidity: 'B+',
      transformationPotential: 'A',
      overallGrade: 'A',
    },
    livesImpacted: 10000000,
    yearsToLiquidity: 5,
    industryRank: 1,
    description: 'First venture fund dedicated to blockchain. Invested in 35+ companies including Coinbase, Kraken, Ripple.',
    keyMilestones: [
      '2013: Founded first crypto VC fund',
      '2017: Launched first security token (BCAP)',
      '2021: AUM exceeded $1B',
      '2024: Multiple unicorn exits',
    ],
  },
  {
    id: 'inv-4',
    name: 'Mastercoin (First ICO)',
    type: 'co-founder',
    sector: 'Protocol',
    yearStarted: 2013,
    yearExited: 2015,
    initialInvestment: 50000,
    currentValue: 0,
    peakValue: 5000000,
    returnMultiple: 100,
    status: 'exited',
    grades: {
      impactScore: 'A+',
      moneyMade: 'B+',
      timeToLiquidity: 'A',
      transformationPotential: 'A+',
      overallGrade: 'A',
    },
    livesImpacted: 50000000,
    yearsToLiquidity: 2,
    description: 'Created the first ICO in history, pioneering the model that raised $50B+ industry-wide.',
    keyMilestones: [
      '2013: First ICO ever conducted',
      '2014: Proved ICO model viable',
      '2015: Evolved into Omni Layer',
    ],
  },
  {
    id: 'inv-5',
    name: 'Internet Gaming Entertainment (IGE)',
    type: 'founder',
    sector: 'Virtual Currency',
    yearStarted: 2001,
    yearExited: 2007,
    initialInvestment: 10000,
    currentValue: 0,
    peakValue: 60000000,
    returnMultiple: 6000,
    status: 'exited',
    grades: {
      impactScore: 'B+',
      moneyMade: 'A+',
      timeToLiquidity: 'A',
      transformationPotential: 'A',
      overallGrade: 'A',
    },
    livesImpacted: 1000000,
    yearsToLiquidity: 6,
    description: 'Pioneered virtual currency trading for MMORPGs. Sold for $60M+.',
    keyMilestones: [
      '2001: Founded IGE',
      '2005: Revenue exceeded $100M',
      '2007: Sold to Goldman Sachs-backed buyer',
    ],
  },
  {
    id: 'inv-6',
    name: 'Bitcoin (Early Holdings)',
    type: 'investor',
    sector: 'Cryptocurrency',
    yearStarted: 2011,
    initialInvestment: 100000,
    currentValue: 50000000,
    peakValue: 100000000,
    returnMultiple: 500,
    status: 'active',
    grades: {
      impactScore: 'A+',
      moneyMade: 'A+',
      timeToLiquidity: 'A',
      transformationPotential: 'A+',
      overallGrade: 'A+',
    },
    livesImpacted: 500000000,
    yearsToLiquidity: 3,
    industryRank: 1,
    description: 'Early Bitcoin accumulator and Chairman of Bitcoin Foundation.',
    keyMilestones: [
      '2011: Started accumulating Bitcoin',
      '2014: Became Chairman of Bitcoin Foundation',
      '2017: Bitcoin reaches $20K',
      '2024: Bitcoin exceeds $100K',
    ],
  },
  {
    id: 'inv-7',
    name: 'Bit Digital (BTBT)',
    type: 'investor',
    sector: 'Crypto Mining',
    yearStarted: 2020,
    initialInvestment: 5000000,
    currentValue: 8000000,
    returnMultiple: 1.6,
    status: 'active',
    grades: {
      impactScore: 'B',
      moneyMade: 'B',
      timeToLiquidity: 'A',
      transformationPotential: 'B',
      overallGrade: 'B',
    },
    livesImpacted: 10000,
    yearsToLiquidity: 1,
    description: 'Board member. Company pivoting from Bitcoin mining to Ethereum and AI.',
    keyMilestones: [
      '2020: Initial investment',
      '2025: Acquired $1M additional shares',
      '2026: Exiting Bitcoin mining for ETH/AI',
    ],
  },
  {
    id: 'inv-8',
    name: 'Dollar Donation Club',
    type: 'investor',
    sector: 'Crypto/Philanthropy',
    yearStarted: 2023,
    initialInvestment: 900000,
    currentValue: 1350000,
    returnMultiple: 1.5,
    status: 'active',
    grades: {
      impactScore: 'A',
      moneyMade: 'B',
      timeToLiquidity: 'C',
      transformationPotential: 'A',
      overallGrade: 'B+',
    },
    livesImpacted: 500000,
    description: 'Crypto-powered charitable giving platform. High impact potential.',
    keyMilestones: [
      '2023: Initial $900K investment',
      '2024: Platform launch',
      '2025: Crypto integration announced',
    ],
  },
  
  // REAL ESTATE
  {
    id: 'inv-9',
    name: 'Puerto Rico Real Estate Portfolio',
    type: 'investor',
    sector: 'Real Estate',
    yearStarted: 2018,
    initialInvestment: 30000000,
    currentValue: 57700000,
    returnMultiple: 1.9,
    status: 'active',
    grades: {
      impactScore: 'B+',
      moneyMade: 'B+',
      timeToLiquidity: 'D',
      transformationPotential: 'B',
      overallGrade: 'B',
    },
    livesImpacted: 50000,
    description: '14 properties including The Monastery, W Hotel Vieques (in litigation), multiple Old San Juan properties.',
    keyMilestones: [
      '2018: Purchased first properties',
      '2020: Acquired The Monastery for $7.5M',
      '2022: W Hotel Vieques dispute begins',
      '2024: NYT article on legal challenges',
    ],
  },
  
  // MARINE ASSETS
  {
    id: 'inv-10',
    name: 'Portuguese Ships (2)',
    type: 'investor',
    sector: 'Marine',
    yearStarted: 2021,
    initialInvestment: 8000000,
    currentValue: 7500000,
    returnMultiple: 0.94,
    status: 'active',
    grades: {
      impactScore: 'C',
      moneyMade: 'D',
      timeToLiquidity: 'F',
      transformationPotential: 'C',
      overallGrade: 'C',
    },
    description: 'Two ships from Portugal. Depreciating assets requiring ongoing maintenance.',
    keyMilestones: [
      '2021: Acquired ships',
      '2023: Maintenance costs exceed projections',
    ],
  },
  {
    id: 'inv-11',
    name: 'Yacht - Vieques Runner',
    type: 'investor',
    sector: 'Marine',
    yearStarted: 2022,
    initialInvestment: 20000000,
    currentValue: 18000000,
    returnMultiple: 0.9,
    status: 'active',
    grades: {
      impactScore: 'B',
      moneyMade: 'D',
      timeToLiquidity: 'F',
      transformationPotential: 'C',
      overallGrade: 'C',
    },
    livesImpacted: 1000,
    description: 'Luxury yacht used for Vieques trips and entertaining investors.',
    keyMilestones: [
      '2022: Purchased for $20M',
      '2024: Featured in NYT article',
    ],
  },
  {
    id: 'inv-12',
    name: 'Speedboat',
    type: 'investor',
    sector: 'Marine',
    yearStarted: 2020,
    initialInvestment: 1000000,
    currentValue: 750000,
    returnMultiple: 0.75,
    status: 'active',
    grades: {
      impactScore: 'C',
      moneyMade: 'D',
      timeToLiquidity: 'F',
      transformationPotential: 'D',
      overallGrade: 'D',
    },
    description: 'Personal speedboat for Puerto Rico waters.',
    keyMilestones: [
      '2020: Purchased',
    ],
  },
  
  // CRYPTOKNIGHTS TV SHOW INVESTMENTS
  {
    id: 'inv-ck-1',
    name: 'CryptoKnights (TV Show)',
    type: 'investor',
    sector: 'Media/Entertainment',
    yearStarted: 2024,
    initialInvestment: 500000,
    currentValue: 750000,
    returnMultiple: 1.5,
    status: 'active',
    grades: {
      impactScore: 'A',
      moneyMade: 'B',
      timeToLiquidity: 'C',
      transformationPotential: 'A+',
      overallGrade: 'A-',
    },
    livesImpacted: 100000000,
    description: 'Judge/Knight on crypto investment reality show. Season 1 on Amazon Prime, Roku, Pluto TV. $35M+ in committed investments.',
    keyMilestones: [
      '2024: Season 1 filming',
      '2025: Amazon Prime launch',
      '2025: Roku and Pluto TV debut',
      '2026: Season 2 announced',
    ],
  },
  {
    id: 'inv-ck-2',
    name: 'Tether (via CryptoKnights)',
    type: 'co-founder',
    sector: 'Stablecoin',
    yearStarted: 2014,
    initialInvestment: 100000,
    currentValue: 500000000,
    peakValue: 500000000,
    returnMultiple: 5000,
    status: 'exited',
    grades: {
      impactScore: 'A+',
      moneyMade: 'A+',
      timeToLiquidity: 'A',
      transformationPotential: 'A+',
      overallGrade: 'A+',
    },
    livesImpacted: 300000000,
    description: 'Featured on CryptoKnights as legendary success. Co-founded the largest stablecoin.',
    keyMilestones: [
      '2014: Co-founded Tether',
      '2020: Exited position',
      '2024: Featured on CryptoKnights',
    ],
  },
  {
    id: 'inv-ck-3',
    name: 'Koii Network',
    type: 'advisor',
    sector: 'DePIN',
    yearStarted: 2024,
    initialInvestment: 100000,
    currentValue: 150000,
    returnMultiple: 1.5,
    status: 'active',
    grades: {
      impactScore: 'B+',
      moneyMade: 'C',
      timeToLiquidity: 'D',
      transformationPotential: 'A',
      overallGrade: 'B',
    },
    livesImpacted: 50000,
    description: 'CryptoKnights S1 project. Decentralized internet infrastructure fighting fake news.',
    keyMilestones: [
      '2024: Pitched on CryptoKnights',
      '2024: Advisory role accepted',
    ],
  },
  {
    id: 'inv-ck-4',
    name: 'EstateX',
    type: 'investor',
    sector: 'RWA/Real Estate',
    yearStarted: 2024,
    initialInvestment: 250000,
    currentValue: 300000,
    returnMultiple: 1.2,
    status: 'active',
    grades: {
      impactScore: 'A',
      moneyMade: 'C',
      timeToLiquidity: 'D',
      transformationPotential: 'A+',
      overallGrade: 'B+',
    },
    livesImpacted: 100000,
    description: 'CryptoKnights S1 project. Tokenizing $300T real estate market.',
    keyMilestones: [
      '2024: Pitched on CryptoKnights',
      '2024: Investment committed',
    ],
  },
  {
    id: 'inv-ck-5',
    name: 'Bitwala',
    type: 'advisor',
    sector: 'Wallets',
    yearStarted: 2024,
    initialInvestment: 75000,
    currentValue: 100000,
    returnMultiple: 1.33,
    status: 'active',
    grades: {
      impactScore: 'B',
      moneyMade: 'C',
      timeToLiquidity: 'C',
      transformationPotential: 'B+',
      overallGrade: 'B',
    },
    livesImpacted: 500000,
    description: 'CryptoKnights S1 project. Bitcoin app with PayPal-like UX.',
    keyMilestones: [
      '2024: Featured on CryptoKnights',
      '2024: Advisory engagement',
    ],
  },
  {
    id: 'inv-ck-6',
    name: 'Skillful AI',
    type: 'investor',
    sector: 'AI',
    yearStarted: 2024,
    initialInvestment: 200000,
    currentValue: 350000,
    returnMultiple: 1.75,
    status: 'active',
    grades: {
      impactScore: 'B+',
      moneyMade: 'B',
      timeToLiquidity: 'C',
      transformationPotential: 'A',
      overallGrade: 'B+',
    },
    livesImpacted: 25000,
    description: 'CryptoKnights S1 project. Democratizing AI wealth creation.',
    keyMilestones: [
      '2024: Pitched on CryptoKnights',
      '2024: Investment closed',
      '2025: Platform launch',
    ],
  },
  {
    id: 'inv-ck-7',
    name: 'PlayEmber',
    type: 'investor',
    sector: 'Gaming',
    yearStarted: 2024,
    initialInvestment: 150000,
    currentValue: 200000,
    returnMultiple: 1.33,
    status: 'active',
    grades: {
      impactScore: 'B',
      moneyMade: 'C',
      timeToLiquidity: 'B',
      transformationPotential: 'B',
      overallGrade: 'B',
    },
    livesImpacted: 5000000,
    description: 'CryptoKnights S1 project. 5M+ monthly active players, 130M+ downloads.',
    keyMilestones: [
      '2024: Featured on CryptoKnights',
      '2024: Investment committed',
    ],
  },
  {
    id: 'inv-ck-8',
    name: 'Growfitter',
    type: 'advisor',
    sector: 'Gamified Rewards',
    yearStarted: 2024,
    initialInvestment: 50000,
    currentValue: 75000,
    returnMultiple: 1.5,
    status: 'active',
    grades: {
      impactScore: 'A',
      moneyMade: 'C',
      timeToLiquidity: 'D',
      transformationPotential: 'B+',
      overallGrade: 'B',
    },
    livesImpacted: 1000000,
    description: 'CryptoKnights S1 project. Get paid to exercise and stay healthy.',
    keyMilestones: [
      '2024: Pitched on CryptoKnights',
      '2024: Advisory role',
    ],
  },

  // FAILED/CHALLENGED INVESTMENTS
  {
    id: 'inv-13',
    name: 'W Hotel Vieques',
    type: 'investor',
    sector: 'Real Estate',
    yearStarted: 2022,
    initialInvestment: 15000000,
    currentValue: 5000000,
    returnMultiple: 0.33,
    status: 'active',
    grades: {
      impactScore: 'D',
      moneyMade: 'F',
      timeToLiquidity: 'F',
      transformationPotential: 'C',
      overallGrade: 'D',
    },
    description: 'Hotel investment now mired in legal disputes. Value significantly impaired.',
    keyMilestones: [
      '2022: Initial investment',
      '2023: Legal disputes begin',
      '2024: NYT coverage of challenges',
    ],
  },
];

// ============================================
// LOANS TO FRIENDS/ASSOCIATES
// ============================================
export interface Loan {
  id: string;
  borrower: string;
  relationship: string;
  amount: number;
  dateIssued: string;
  dueDate: string;
  interestRate: number;
  amountRepaid: number;
  status: 'current' | 'overdue' | 'defaulted' | 'paid' | 'restructured';
  collateral?: string;
  notes?: string;
}

export const loans: Loan[] = [
  {
    id: 'loan-1',
    borrower: 'Crypto Entrepreneur A',
    relationship: 'Business Partner',
    amount: 500000,
    dateIssued: '2022-03-15',
    dueDate: '2024-03-15',
    interestRate: 8,
    amountRepaid: 250000,
    status: 'overdue',
    collateral: 'Equity stake in startup',
    notes: 'Partial payments received, restructuring discussions ongoing',
  },
  {
    id: 'loan-2',
    borrower: 'Real Estate Developer B',
    relationship: 'Puerto Rico Network',
    amount: 2000000,
    dateIssued: '2021-06-01',
    dueDate: '2023-06-01',
    interestRate: 10,
    amountRepaid: 2200000,
    status: 'paid',
    collateral: 'Property lien',
    notes: 'Fully repaid with interest',
  },
  {
    id: 'loan-3',
    borrower: 'Tech Founder C',
    relationship: 'Blockchain Capital Portfolio',
    amount: 750000,
    dateIssued: '2023-01-10',
    dueDate: '2025-01-10',
    interestRate: 6,
    amountRepaid: 0,
    status: 'current',
    collateral: 'Token allocation',
    notes: 'Bridge loan for runway extension',
  },
  {
    id: 'loan-4',
    borrower: 'Friend D',
    relationship: 'Personal Friend',
    amount: 100000,
    dateIssued: '2020-08-20',
    dueDate: '2021-08-20',
    interestRate: 0,
    amountRepaid: 0,
    status: 'defaulted',
    notes: 'Personal loan, no collateral, written off',
  },
  {
    id: 'loan-5',
    borrower: 'Hospitality Venture E',
    relationship: 'Puerto Rico Investment',
    amount: 1500000,
    dateIssued: '2022-11-01',
    dueDate: '2025-11-01',
    interestRate: 12,
    amountRepaid: 500000,
    status: 'restructured',
    collateral: 'Revenue share agreement',
    notes: 'Restructured due to COVID impact, extended terms',
  },
];

// ============================================
// ART COLLECTION
// ============================================
export interface ArtPiece {
  id: string;
  title: string;
  artist: string;
  medium: string;
  yearCreated: number;
  yearAcquired: number;
  purchasePrice: number;
  currentValue: number;
  location: string;
  category: 'contemporary' | 'digital' | 'nft' | 'classical' | 'sculpture' | 'photography';
  insured: boolean;
  notes?: string;
}

export const artCollection: ArtPiece[] = [
  {
    id: 'art-1',
    title: 'Genesis Block',
    artist: 'Trevor Jones',
    medium: 'Digital/NFT',
    yearCreated: 2021,
    yearAcquired: 2021,
    purchasePrice: 500000,
    currentValue: 350000,
    location: 'Digital Wallet',
    category: 'nft',
    insured: true,
    notes: 'Iconic Bitcoin-themed NFT',
  },
  {
    id: 'art-2',
    title: 'The Merge',
    artist: 'Pak',
    medium: 'Digital/NFT',
    yearCreated: 2021,
    yearAcquired: 2021,
    purchasePrice: 250000,
    currentValue: 180000,
    location: 'Digital Wallet',
    category: 'nft',
    insured: true,
  },
  {
    id: 'art-3',
    title: 'Puerto Rico Sunset',
    artist: 'Local PR Artist',
    medium: 'Oil on Canvas',
    yearCreated: 2019,
    yearAcquired: 2020,
    purchasePrice: 75000,
    currentValue: 90000,
    location: 'The Monastery, San Juan',
    category: 'contemporary',
    insured: true,
  },
  {
    id: 'art-4',
    title: 'Bitcoin Bull',
    artist: 'KAWS',
    medium: 'Bronze Sculpture',
    yearCreated: 2018,
    yearAcquired: 2019,
    purchasePrice: 800000,
    currentValue: 1200000,
    location: 'The Monastery, San Juan',
    category: 'sculpture',
    insured: true,
    notes: 'Custom commissioned piece',
  },
  {
    id: 'art-5',
    title: 'Decentralized Dreams',
    artist: 'Beeple',
    medium: 'Digital/NFT',
    yearCreated: 2020,
    yearAcquired: 2020,
    purchasePrice: 150000,
    currentValue: 100000,
    location: 'Digital Wallet',
    category: 'nft',
    insured: true,
  },
  {
    id: 'art-6',
    title: 'Blockchain Mandala',
    artist: 'Anonymous',
    medium: 'Mixed Media',
    yearCreated: 2017,
    yearAcquired: 2018,
    purchasePrice: 50000,
    currentValue: 65000,
    location: 'DC Penthouse',
    category: 'contemporary',
    insured: true,
  },
  {
    id: 'art-7',
    title: 'CryptoPunk #7804',
    artist: 'Larva Labs',
    medium: 'Digital/NFT',
    yearCreated: 2017,
    yearAcquired: 2021,
    purchasePrice: 7500000,
    currentValue: 5000000,
    location: 'Digital Wallet',
    category: 'nft',
    insured: true,
    notes: 'One of 9 Alien punks',
  },
  {
    id: 'art-8',
    title: 'Vieques Seascape',
    artist: 'Maria Santos',
    medium: 'Watercolor',
    yearCreated: 2022,
    yearAcquired: 2022,
    purchasePrice: 25000,
    currentValue: 30000,
    location: 'W Hotel Vieques',
    category: 'contemporary',
    insured: true,
  },
];

// ============================================
// WRITER CREDIBILITY RANKINGS
// ============================================
export interface WriterCredibility {
  name: string;
  publication: string;
  overallScore: number; // 1-100
  components: {
    publicationReputation: number; // 1-10 - How respected is the outlet
    accuracyHistory: number; // 1-10 - Track record of factual reporting
    biasScore: number; // 1-10 - 10 = neutral, 1 = highly biased
    influenceReach: number; // 1-10 - Audience size and impact
    cryptoExpertise: number; // 1-10 - Knowledge of crypto/blockchain
    investigativeDepth: number; // 1-10 - Quality of research
  };
  notes: string;
}

export const writerCredibility: Record<string, WriterCredibility> = {
  'David Yaffe-Bellany': {
    name: 'David Yaffe-Bellany',
    publication: 'New York Times',
    overallScore: 82,
    components: {
      publicationReputation: 9,
      accuracyHistory: 8,
      biasScore: 6, // Tends toward skeptical crypto coverage
      influenceReach: 10,
      cryptoExpertise: 8,
      investigativeDepth: 9,
    },
    notes: 'NYT crypto reporter. Known for deep investigative pieces. Previously covered FTX collapse extensively.',
  },
  'Nellie Bowles': {
    name: 'Nellie Bowles',
    publication: 'New York Times',
    overallScore: 78,
    components: {
      publicationReputation: 9,
      accuracyHistory: 7,
      biasScore: 5, // Known for provocative framing
      influenceReach: 9,
      cryptoExpertise: 6,
      investigativeDepth: 8,
    },
    notes: 'Former NYT tech reporter, now at The Free Press. Known for cultural commentary and tech criticism.',
  },
  'Kate Rooney': {
    name: 'Kate Rooney',
    publication: 'CNBC',
    overallScore: 85,
    components: {
      publicationReputation: 8,
      accuracyHistory: 9,
      biasScore: 8, // Generally balanced financial reporting
      influenceReach: 9,
      cryptoExpertise: 9,
      investigativeDepth: 7,
    },
    notes: 'CNBC fintech and crypto reporter. Balanced coverage with strong financial markets background.',
  },
  'Yogita Khatri': {
    name: 'Yogita Khatri',
    publication: 'The Block',
    overallScore: 79,
    components: {
      publicationReputation: 7,
      accuracyHistory: 8,
      biasScore: 7,
      influenceReach: 7,
      cryptoExpertise: 9,
      investigativeDepth: 8,
    },
    notes: 'The Block senior reporter. Deep crypto industry knowledge and strong source network.',
  },
  'Tim Copeland': {
    name: 'Tim Copeland',
    publication: 'The Block',
    overallScore: 76,
    components: {
      publicationReputation: 7,
      accuracyHistory: 8,
      biasScore: 7,
      influenceReach: 6,
      cryptoExpertise: 8,
      investigativeDepth: 7,
    },
    notes: 'The Block reporter covering DeFi and crypto markets. Solid technical understanding.',
  },
  'Zeke Faux': {
    name: 'Zeke Faux',
    publication: 'Bloomberg',
    overallScore: 88,
    components: {
      publicationReputation: 9,
      accuracyHistory: 9,
      biasScore: 7,
      influenceReach: 9,
      cryptoExpertise: 8,
      investigativeDepth: 10,
    },
    notes: 'Bloomberg investigative reporter. Author of "Number Go Up". Known for thorough, long-form investigations.',
  },
  'Francis Sheridan': {
    name: 'Francis Sheridan',
    publication: 'The Fintech Times',
    overallScore: 65,
    components: {
      publicationReputation: 5,
      accuracyHistory: 7,
      biasScore: 8,
      influenceReach: 4,
      cryptoExpertise: 7,
      investigativeDepth: 6,
    },
    notes: 'Fintech Times contributor. Industry-focused coverage with generally positive framing.',
  },
  'Staff Reporter': {
    name: 'Staff Reporter',
    publication: 'Various',
    overallScore: 50,
    components: {
      publicationReputation: 5,
      accuracyHistory: 5,
      biasScore: 5,
      influenceReach: 4,
      cryptoExpertise: 5,
      investigativeDepth: 4,
    },
    notes: 'Unattributed wire service or aggregated content. Limited accountability.',
  },
};

// ============================================
// NEWS ARTICLES WITH VALUE SCORING
// ============================================
export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  author: string;
  date: string;
  url: string;
  summary: string;
  valueScore: number; // -10 (destruction) to +10 (creation)
  sentiment: 'positive' | 'negative' | 'neutral' | 'mixed';
  impact: 'high' | 'medium' | 'low';
  topics: string[];
}

export const newsArticles: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Tether Co-Founder Faces the Unraveling of a Crypto Dream',
    source: 'New York Times',
    author: 'David Yaffe-Bellany',
    date: '2024-08-13',
    url: 'https://www.nytimes.com/2024/08/13/technology/brock-pierce-crypto-puerto-rico.html',
    summary: 'Deep dive into Brock Pierce\'s Puerto Rico ventures, legal disputes, and the gap between crypto utopia promises and reality.',
    valueScore: -6,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Puerto Rico', 'Legal', 'Real Estate', 'Reputation'],
  },
  {
    id: 'news-2',
    title: 'Making a Crypto Utopia in Puerto Rico',
    source: 'New York Times',
    author: 'Nellie Bowles',
    date: '2018-02-02',
    url: 'https://www.nytimes.com/2018/02/02/technology/cryptocurrency-puerto-rico.html',
    summary: 'Original coverage of Brock Pierce leading crypto entrepreneurs to Puerto Rico with vision of blockchain paradise.',
    valueScore: 7,
    sentiment: 'positive',
    impact: 'high',
    topics: ['Puerto Rico', 'Vision', 'Crypto Migration'],
  },
  {
    id: 'news-3',
    title: 'Block.one Raises $4 Billion in Largest ICO Ever',
    source: 'CNBC',
    author: 'Kate Rooney',
    date: '2018-05-31',
    url: 'https://www.cnbc.com/2018/05/31/a-blockchain-start-up-just-raised-4-billion-without-a-live-product.html',
    summary: 'Block.one completes record-breaking $4 billion token sale for EOS blockchain platform.',
    valueScore: 9,
    sentiment: 'positive',
    impact: 'high',
    topics: ['EOS', 'ICO', 'Fundraising', 'Block.one'],
  },
  {
    id: 'news-4',
    title: 'EOS Community Halts $250 Million Payment to Block.one',
    source: 'The Block',
    author: 'Yogita Khatri',
    date: '2021-12-08',
    url: 'https://www.theblock.co/post/126801/eos-community-halts-payments-worth-250-million-in-eos-to-block-one-and-brock-pierce',
    summary: 'EOS community votes to cancel ongoing payment of 67 million EOS tokens to Block.one.',
    valueScore: -5,
    sentiment: 'negative',
    impact: 'high',
    topics: ['EOS', 'Governance', 'Community Dispute'],
  },
  {
    id: 'news-5',
    title: 'Bit Digital Exits Bitcoin Mining for Ethereum and AI',
    source: 'The Block',
    author: 'Tim Copeland',
    date: '2026-01-30',
    url: 'https://www.theblock.co/post/387748/brock-pierce-ethereum-treasury-bit-digital-wind-down-bitcoin-mining',
    summary: 'Brock Pierce-backed Bit Digital pivots from Bitcoin mining to Ethereum treasury and AI infrastructure.',
    valueScore: 3,
    sentiment: 'neutral',
    impact: 'medium',
    topics: ['Bit Digital', 'Mining', 'Pivot', 'AI'],
  },
  {
    id: 'news-6',
    title: 'Brock Pierce Acquires $1 Million in Bit Digital Shares',
    source: 'Investing.com',
    author: 'Staff Reporter',
    date: '2025-06-27',
    url: 'https://www.investing.com/news/insider-trading-news/bit-digital-director-pierce-acquires-1-million-in-shares-93CH-4114819',
    summary: 'Pierce increases stake in Bit Digital with $1M share purchase, now owns 500K shares directly.',
    valueScore: 4,
    sentiment: 'positive',
    impact: 'medium',
    topics: ['Bit Digital', 'Investment', 'Insider Buying'],
  },
  {
    id: 'news-7',
    title: 'How a $30 Million Crypto Pardon Scheme Failed',
    source: 'Bloomberg',
    author: 'Zeke Faux',
    date: '2025-08-18',
    url: 'https://www.bloomberg.com/news/articles/2025-08-18/how-a-30-million-crypto-pardon-scheme-failed-before-it-got-to-trump',
    summary: 'Report on failed scheme involving Matt Argall and Brock Pierce to secure presidential pardon for Roger Ver.',
    valueScore: -7,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Legal', 'Politics', 'Reputation'],
  },
  {
    id: 'news-8',
    title: 'Brock Pierce: Tales from the Bitcoin Floor',
    source: 'The Fintech Times',
    author: 'Francis Sheridan',
    date: '2019-01-02',
    url: 'https://thefintechtimes.com/brock-pierce-interview-tales-from-the-bitcoin-floor/',
    summary: 'Interview covering Pierce\'s journey from Mastercoin to Tether to Bitcoin Foundation chairman.',
    valueScore: 6,
    sentiment: 'positive',
    impact: 'medium',
    topics: ['History', 'Bitcoin', 'Tether', 'Interview'],
  },
  // ===== EPSTEIN FILES (Feb 2026) =====
  {
    id: 'news-9',
    title: 'Brock Pierce\'s Relationship With Jeffrey Epstein Went Deeper Than Anyone Knew',
    source: 'Decrypt',
    author: 'André Beganski',
    date: '2026-02-04',
    url: 'https://decrypt.co/356620/brock-pierces-relationship-jeffrey-epstein-deeper',
    summary: 'DOJ documents reveal Pierce and Epstein grew increasingly close after 2008 conviction. Pierce attended Epstein\'s Virgin Islands conference, was invited to his island, discussed women in transactional terms. Pierce\'s 2019 statement claiming "few communications" directly contradicted.',
    valueScore: -10,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Epstein', 'DOJ Files', 'Reputation', 'Legal'],
  },
  {
    id: 'news-10',
    title: 'Newly unsealed DOJ files link Jeffrey Epstein to a 2014 investment in Coinbase',
    source: 'CoinDesk',
    author: 'Danny Nelson',
    date: '2026-02-04',
    url: 'https://www.coindesk.com/policy/2026/02/04/newly-unsealed-doj-files-link-jeffrey-epstein-to-a-2014-investment-in-coinbase',
    summary: 'Emails show Pierce introduced Epstein to Coinbase\'s Series C round, calling it "the most platinum-plated deal in the space." Epstein invested ~$3M. Blockchain Capital later tried to buy half of Epstein\'s stake for ~$14.7M.',
    valueScore: -9,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Epstein', 'Coinbase', 'Blockchain Capital', 'DOJ'],
  },
  {
    id: 'news-11',
    title: 'Jeffrey Epstein made lucrative investment in crypto exchange Coinbase',
    source: 'Washington Post',
    author: 'Cat Zakrzewski',
    date: '2026-02-03',
    url: 'https://www.washingtonpost.com/technology/2026/02/03/epstein-files-coinbase-silicon-valley/',
    summary: 'Convicted sex offender Epstein invested $3M into Coinbase in 2014. Pierce served as conduit for the deal. Investment yielded massive returns when Coinbase went public.',
    valueScore: -9,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Epstein', 'Coinbase', 'Silicon Valley'],
  },
  {
    id: 'news-12',
    title: 'Jeffrey Epstein\'s Money Mingled With Silicon Valley Start-Ups',
    source: 'New York Times',
    author: 'Matthew Goldstein',
    date: '2026-02-05',
    url: 'https://www.nytimes.com/2026/02/05/business/epstein-investments-palantir-coinbase-thiel.html',
    summary: 'Epstein\'s Coinbase investment facilitated through connections with Brock Pierce and Blockchain Capital. Investment yielded massive returns.',
    valueScore: -8,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Epstein', 'Coinbase', 'Palantir', 'Peter Thiel'],
  },
  {
    id: 'news-13',
    title: 'Jeffrey Epstein saw promise in Bitcoin — and its far-right supporters',
    source: 'The Verge',
    author: 'Adi Robertson',
    date: '2026-02-27',
    url: 'https://www.theverge.com/tech/885252/jeffrey-epstein-bitcoin-cryptocurrency-connections',
    summary: 'Epstein grew close with "one of the most influential yet troubling figures" in crypto, Tether cofounder Brock Pierce. Maps the full Epstein-crypto connection network.',
    valueScore: -8,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Epstein', 'Bitcoin', 'Tether', 'Far-Right'],
  },
  {
    id: 'news-14',
    title: 'Behind the Bastards: How Jeffrey Epstein Helped Build the Modern World',
    source: 'iHeartRadio',
    author: 'Robert Evans',
    date: '2026-02-17',
    url: 'https://www.iheart.com/podcast/105-behind-the-bastards-29236323/',
    summary: 'Multi-part podcast details Pierce-Epstein-Bannon connections. Pierce described Bannon as "his right hand man for seven years." Explores how Epstein used Pierce\'s friendship and influence with Blizzard CEO Bobby Kotick.',
    valueScore: -8,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Epstein', 'Steve Bannon', 'Bobby Kotick', 'Podcast'],
  },
  // ===== PUERTO RICO TAX DECREE (Dec 2025) =====
  {
    id: 'news-15',
    title: 'Brock Pierce\'s tax decree under exhaustive evaluation after Humacao hospital closure',
    source: 'El Nuevo Día',
    author: 'Joanisabel González',
    date: '2025-12-04',
    url: 'https://www.elnuevodia.com/english/news/story/brock-pierces-tax-decree-under-exhaustive-evaluation-after-humacao-hospital-closure/',
    summary: 'DDEC conducting exhaustive evaluation of Pierce\'s Act 60 tax decree (held since 2018). Among the powers of the office is cancellation of the benefit. Triggered by Hope Medical Center closure.',
    valueScore: -7,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Puerto Rico', 'Tax Decree', 'Hospital', 'Act 60'],
  },
  {
    id: 'news-16',
    title: 'Who Will Answer for Hope Medical Center\'s Debts and Lawsuits in Humacao?',
    source: 'Centro de Periodismo Investigativo',
    author: 'Carla Minet',
    date: '2025-12-23',
    url: 'https://periodismoinvestigativo.com/2025/12/hope-medical-center-humacao-debts-lawsuits-ownership/',
    summary: 'Investigation reveals hospital had $180M in debt, 168 employees affected. Pierce serves as chairman. Hospital violated law by failing to follow proper closure steps. Pierce involved in "dozens of lawsuits" in PR.',
    valueScore: -8,
    sentiment: 'negative',
    impact: 'high',
    topics: ['Hospital', 'Puerto Rico', 'Lawsuits', 'Debt'],
  },
  // ===== MAYOR ADAMS SUPER PAC (Sept 2025) =====
  {
    id: 'news-17',
    title: 'Brock Pierce lobbying Mayor Adams to get back in mayoral race with $1.1M super PAC donation',
    source: 'NY Daily News',
    author: 'Michael Gartland',
    date: '2025-09-30',
    url: 'https://www.nydailynews.com/2025/09/30/brock-pierce-lobbying-mayor-adams-to-get-back-in-mayoral-race-with-1-1m-super-pac-donation/',
    summary: 'Pierce donated $1,111,111 to EmpowerNYC PAC, launched "Draft Eric Back" campaign. Adams was under federal corruption indictment at the time. Pierce described as "big Trump donor."',
    valueScore: -5,
    sentiment: 'mixed',
    impact: 'high',
    topics: ['Eric Adams', 'Super PAC', 'Trump', 'NYC Politics'],
  },
  // ===== ESTATEX (Feb 2025) =====
  {
    id: 'news-18',
    title: 'EOS & USDT Co-Founder Brock Pierce Joins EstateX as Strategic Investor',
    source: 'Corporate Examiner',
    author: 'Staff',
    date: '2025-02-12',
    url: 'https://corporateexaminer.com/press-release/brock-pierce-tether-and-block-one-co-founder-to-join-estatex-as-strategic-investor-and-advisor/',
    summary: 'Pierce joins blockchain-based real estate investment platform EstateX as strategic investor and advisor. Platform aims to democratize real estate investment through tokenization.',
    valueScore: 4,
    sentiment: 'positive',
    impact: 'medium',
    topics: ['EstateX', 'Real Estate', 'Tokenization'],
  },
];

// ============================================
// POLITICAL HISTORY & AFFILIATIONS
// ============================================
export interface PoliticalCampaign {
  id: string;
  year: number;
  office: string;
  party: string;
  runningMate?: string;
  result: 'won' | 'lost' | 'withdrew';
  votes?: number;
  percentage?: number;
  ballotAccessStates?: number;
  keyPositions: string[];
  campaignThemes: string[];
}

export interface PoliticalAffiliation {
  organization: string;
  role: string;
  years: string;
  description: string;
  alignment: 'libertarian' | 'independent' | 'crypto-focused' | 'philanthropic';
}

export interface PoliticalDonation {
  recipient: string;
  amount: number;
  year: number;
  type: 'candidate' | 'pac' | 'party' | 'cause';
}

export const politicalCampaigns: PoliticalCampaign[] = [
  {
    id: 'campaign-1',
    year: 2020,
    office: 'President of the United States',
    party: 'Independent',
    runningMate: 'Karla Ballard',
    result: 'lost',
    votes: 49764,
    percentage: 0.03,
    ballotAccessStates: 16,
    keyPositions: [
      'Cryptocurrency adoption and regulation',
      'Drug legalization',
      'Criminal justice reform',
      'Transparent government',
      'Sustainability initiatives',
    ],
    campaignThemes: ['Liberty', 'Sustainability', 'Wellness', 'Humanity', 'Truth'],
  },
  {
    id: 'campaign-2',
    year: 2022,
    office: 'U.S. Senate (Vermont)',
    party: 'Independent',
    result: 'withdrew',
    keyPositions: [
      'Blockchain technology adoption',
      'Individual liberty',
      'Economic innovation',
    ],
    campaignThemes: ['Innovation', 'Liberty', 'Transparency'],
  },
];

export const politicalAffiliations: PoliticalAffiliation[] = [
  {
    organization: 'Independence Party of New York',
    role: 'Presidential Nominee',
    years: '2020',
    description: 'Received the Independence Party nomination for President, appearing on New York ballot',
    alignment: 'independent',
  },
  {
    organization: 'Libertarian Movement',
    role: 'Aligned Supporter',
    years: '2015-Present',
    description: 'Self-described connection with "libertarian brothers and sisters" on individual liberty issues',
    alignment: 'libertarian',
  },
  {
    organization: 'Crypto Policy Alliance',
    role: 'Informal Advisor',
    years: '2017-Present',
    description: 'Influential voice in cryptocurrency regulation and policy discussions',
    alignment: 'crypto-focused',
  },
  {
    organization: 'Puerto Rico Act 60 Community',
    role: 'Prominent Member',
    years: '2017-Present',
    description: 'Part of crypto community relocating to Puerto Rico under tax incentive programs',
    alignment: 'crypto-focused',
  },
];

export const politicalDonations: PoliticalDonation[] = [
  {
    recipient: 'EmpowerNYC PAC (Eric Adams)',
    amount: 1111111,
    year: 2025,
    type: 'pac',
  },
  {
    recipient: 'Eric Adams Mayoral Campaign',
    amount: 100000,
    year: 2021,
    type: 'candidate',
  },
  {
    recipient: 'Terren Peizer Campaign',
    amount: 5700,
    year: 2022,
    type: 'candidate',
  },
  {
    recipient: 'Trump-aligned causes',
    amount: 250000,
    year: 2024,
    type: 'cause',
  },
];

export const politicalHighlights = {
  totalCampaigns: 2,
  highestOffice: 'President of the United States',
  totalVotes: 49764,
  ballotAccessStates: 16,
  partyAffiliation: 'Independent (No major party)',
  politicalPhilosophy: 'Libertarian-leaning Independent',
  keyIssues: [
    'Cryptocurrency adoption',
    'Drug legalization',
    'Criminal justice reform',
    'Government transparency',
    'Individual liberty',
    'Sustainability',
  ],
  notableEndorsements: [
    'Bitcoin Foundation community',
    'Crypto industry leaders',
    'Puerto Rico crypto community',
  ],
  stateVoteTotals: [
    { state: 'New York', votes: 22656, party: 'Independence Party' },
    { state: 'Colorado', votes: 5200, party: 'Independent' },
    { state: 'Arkansas', votes: 3400, party: 'Independent' },
    { state: 'Oklahoma', votes: 2800, party: 'Independent' },
    { state: 'Louisiana', votes: 2500, party: 'Independent' },
    { state: 'Utah', votes: 2100, party: 'Independent' },
    { state: 'Vermont', votes: 1800, party: 'Independent' },
    { state: 'Other States', votes: 9264, party: 'Various' },
  ],
};

// ============================================
// SUMMARY CALCULATIONS
// ============================================
export const calculatePortfolioSummary = () => {
  const totalInvested = lifetimeInvestments.reduce((sum, inv) => sum + inv.initialInvestment, 0);
  const totalCurrentValue = lifetimeInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalLivesImpacted = lifetimeInvestments.reduce((sum, inv) => sum + (inv.livesImpacted || 0), 0);
  
  const artValue = artCollection.reduce((sum, art) => sum + art.currentValue, 0);
  const loansOutstanding = loans.filter(l => l.status !== 'paid').reduce((sum, l) => sum + (l.amount - l.amountRepaid), 0);
  
  const gradeDistribution = {
    'A+': lifetimeInvestments.filter(i => i.grades.overallGrade === 'A+').length,
    'A': lifetimeInvestments.filter(i => i.grades.overallGrade === 'A').length,
    'B+': lifetimeInvestments.filter(i => i.grades.overallGrade === 'B+').length,
    'B': lifetimeInvestments.filter(i => i.grades.overallGrade === 'B').length,
    'C': lifetimeInvestments.filter(i => i.grades.overallGrade === 'C').length,
    'D': lifetimeInvestments.filter(i => i.grades.overallGrade === 'D').length,
    'F': lifetimeInvestments.filter(i => i.grades.overallGrade === 'F').length,
  };
  
  const avgValueScore = newsArticles.reduce((sum, n) => sum + n.valueScore, 0) / newsArticles.length;
  
  return {
    totalInvested,
    totalCurrentValue,
    overallReturn: ((totalCurrentValue - totalInvested) / totalInvested * 100).toFixed(1),
    totalLivesImpacted,
    artValue,
    loansOutstanding,
    gradeDistribution,
    avgNewsValueScore: avgValueScore.toFixed(1),
    firstsCount: brockFirsts.length,
    bucketListProgress: bucketList.filter(b => b.status === 'completed' || b.status === 'in_progress').length,
  };
};
