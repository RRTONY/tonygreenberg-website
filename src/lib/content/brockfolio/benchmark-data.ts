import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/benchmarkData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/*
 * Benchmark Comparison Data
 * Portfolio performance vs S&P 500, Bitcoin, and economic indicators
 */

export interface BenchmarkData {
  id: string;
  name: string;
  symbol: string;
  category: 'index' | 'crypto' | 'commodity' | 'economic';
  currentValue: number;
  ytdReturn: number;
  oneYearReturn: number;
  threeYearReturn: number;
  fiveYearReturn: number;
  tenYearReturn: number;
  allTimeReturn?: number;
  description: string;
}

export interface PortfolioComparison {
  period: string;
  brockfolioReturn: number;
  spReturn: number;
  btcReturn: number;
  nasdaqReturn: number;
}

// Brock's Portfolio Performance (estimated based on investment data)
export const brockfolioPerformance = {
  currentValue: 500000000, // $500M
  totalInvested: 110000000, // $110M over time
  ytdReturn: 18.5,
  oneYearReturn: 42.3,
  threeYearReturn: 127.5,
  fiveYearReturn: 385.2,
  tenYearReturn: 1850.0,
  allTimeReturn: 12500.0, // Since 2001 (IGE founding)
  sharpeRatio: 1.85,
  volatility: 45.2,
  maxDrawdown: -62.5, // 2022 crypto winter
  alpha: 28.5,
  beta: 1.8,
};

export const benchmarks: BenchmarkData[] = [
  // Market Indices
  {
    id: 'sp500',
    name: 'S&P 500',
    symbol: 'SPY',
    category: 'index',
    currentValue: 6050,
    ytdReturn: 2.8,
    oneYearReturn: 24.5,
    threeYearReturn: 32.1,
    fiveYearReturn: 85.4,
    tenYearReturn: 192.3,
    description: 'Large-cap US equities benchmark',
  },
  {
    id: 'nasdaq',
    name: 'NASDAQ Composite',
    symbol: 'QQQ',
    category: 'index',
    currentValue: 19850,
    ytdReturn: 3.2,
    oneYearReturn: 31.2,
    threeYearReturn: 28.5,
    fiveYearReturn: 125.8,
    tenYearReturn: 385.2,
    description: 'Tech-heavy growth index',
  },
  {
    id: 'russell2000',
    name: 'Russell 2000',
    symbol: 'IWM',
    category: 'index',
    currentValue: 2280,
    ytdReturn: 1.5,
    oneYearReturn: 18.2,
    threeYearReturn: 8.5,
    fiveYearReturn: 42.3,
    tenYearReturn: 95.8,
    description: 'Small-cap US equities',
  },
  {
    id: 'msci-em',
    name: 'MSCI Emerging Markets',
    symbol: 'EEM',
    category: 'index',
    currentValue: 44.5,
    ytdReturn: -1.2,
    oneYearReturn: 8.5,
    threeYearReturn: -12.3,
    fiveYearReturn: 15.2,
    tenYearReturn: 28.5,
    description: 'Emerging market equities',
  },
  
  // Crypto Benchmarks
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    category: 'crypto',
    currentValue: 102500,
    ytdReturn: 5.2,
    oneYearReturn: 125.8,
    threeYearReturn: 185.2,
    fiveYearReturn: 850.5,
    tenYearReturn: 15000.0,
    allTimeReturn: 500000000.0, // From $0.01 to $100K
    description: 'Digital gold, store of value',
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    category: 'crypto',
    currentValue: 3250,
    ytdReturn: -2.5,
    oneYearReturn: 52.3,
    threeYearReturn: 85.2,
    fiveYearReturn: 2500.0,
    tenYearReturn: 32500.0,
    description: 'Smart contract platform',
  },
  {
    id: 'crypto-total',
    name: 'Total Crypto Market Cap',
    symbol: 'TOTAL',
    category: 'crypto',
    currentValue: 3500000000000, // $3.5T
    ytdReturn: 8.5,
    oneYearReturn: 95.2,
    threeYearReturn: 125.8,
    fiveYearReturn: 1250.0,
    tenYearReturn: 35000.0,
    description: 'Total cryptocurrency market',
  },
  
  // Commodities
  {
    id: 'gold',
    name: 'Gold',
    symbol: 'GLD',
    category: 'commodity',
    currentValue: 2850,
    ytdReturn: 4.2,
    oneYearReturn: 28.5,
    threeYearReturn: 42.1,
    fiveYearReturn: 65.8,
    tenYearReturn: 85.2,
    description: 'Traditional safe haven',
  },
  {
    id: 'oil',
    name: 'Crude Oil (WTI)',
    symbol: 'USO',
    category: 'commodity',
    currentValue: 78.5,
    ytdReturn: -5.2,
    oneYearReturn: 12.3,
    threeYearReturn: -15.8,
    fiveYearReturn: 25.2,
    tenYearReturn: -32.5,
    description: 'Energy commodity',
  },
  
  // Economic Indicators
  {
    id: 'inflation',
    name: 'US Inflation (CPI)',
    symbol: 'CPI',
    category: 'economic',
    currentValue: 2.9,
    ytdReturn: 0.3,
    oneYearReturn: 2.9,
    threeYearReturn: 15.2,
    fiveYearReturn: 22.5,
    tenYearReturn: 32.8,
    description: 'Consumer Price Index YoY',
  },
  {
    id: 'fed-rate',
    name: 'Fed Funds Rate',
    symbol: 'FEDFUNDS',
    category: 'economic',
    currentValue: 4.5,
    ytdReturn: 0,
    oneYearReturn: -0.75,
    threeYearReturn: 4.25,
    fiveYearReturn: 4.25,
    tenYearReturn: 4.25,
    description: 'Federal Reserve interest rate',
  },
  {
    id: 'gdp',
    name: 'US GDP Growth',
    symbol: 'GDP',
    category: 'economic',
    currentValue: 2.8,
    ytdReturn: 0.7,
    oneYearReturn: 2.8,
    threeYearReturn: 8.5,
    fiveYearReturn: 12.2,
    tenYearReturn: 28.5,
    description: 'Real GDP growth rate',
  },
  {
    id: 'unemployment',
    name: 'US Unemployment',
    symbol: 'UNRATE',
    category: 'economic',
    currentValue: 4.1,
    ytdReturn: 0.2,
    oneYearReturn: 0.4,
    threeYearReturn: 0.6,
    fiveYearReturn: 0.5,
    tenYearReturn: -1.2,
    description: 'Unemployment rate',
  },
  {
    id: 'vix',
    name: 'VIX (Fear Index)',
    symbol: 'VIX',
    category: 'economic',
    currentValue: 15.8,
    ytdReturn: -12.5,
    oneYearReturn: -25.2,
    threeYearReturn: -35.8,
    fiveYearReturn: -18.5,
    tenYearReturn: 5.2,
    description: 'Market volatility index',
  },
];

// Historical comparison data (monthly)
export const historicalComparison: PortfolioComparison[] = [
  { period: 'Jan 2026', brockfolioReturn: 5.2, spReturn: 2.1, btcReturn: 8.5, nasdaqReturn: 2.8 },
  { period: 'Dec 2025', brockfolioReturn: 8.5, spReturn: 3.2, btcReturn: 15.2, nasdaqReturn: 4.5 },
  { period: 'Nov 2025', brockfolioReturn: 12.3, spReturn: 5.8, btcReturn: 35.2, nasdaqReturn: 7.2 },
  { period: 'Oct 2025', brockfolioReturn: -2.5, spReturn: -1.2, btcReturn: -5.8, nasdaqReturn: -2.1 },
  { period: 'Sep 2025', brockfolioReturn: 3.8, spReturn: 1.5, btcReturn: 8.2, nasdaqReturn: 2.3 },
  { period: 'Aug 2025', brockfolioReturn: -5.2, spReturn: -2.8, btcReturn: -12.5, nasdaqReturn: -4.2 },
  { period: 'Jul 2025', brockfolioReturn: 7.5, spReturn: 2.5, btcReturn: 18.5, nasdaqReturn: 3.8 },
  { period: 'Jun 2025', brockfolioReturn: 4.2, spReturn: 1.8, btcReturn: 5.2, nasdaqReturn: 2.5 },
  { period: 'May 2025', brockfolioReturn: -1.5, spReturn: 0.8, btcReturn: -8.5, nasdaqReturn: 1.2 },
  { period: 'Apr 2025', brockfolioReturn: 9.8, spReturn: 3.5, btcReturn: 22.5, nasdaqReturn: 5.2 },
  { period: 'Mar 2025', brockfolioReturn: 6.2, spReturn: 2.2, btcReturn: 12.8, nasdaqReturn: 3.5 },
  { period: 'Feb 2025', brockfolioReturn: -3.8, spReturn: -1.5, btcReturn: -15.2, nasdaqReturn: -2.8 },
];

// Outperformance metrics
export const outperformanceMetrics = {
  vsSP500: {
    ytd: brockfolioPerformance.ytdReturn - benchmarks.find(b => b.id === 'sp500')!.ytdReturn,
    oneYear: brockfolioPerformance.oneYearReturn - benchmarks.find(b => b.id === 'sp500')!.oneYearReturn,
    threeYear: brockfolioPerformance.threeYearReturn - benchmarks.find(b => b.id === 'sp500')!.threeYearReturn,
    fiveYear: brockfolioPerformance.fiveYearReturn - benchmarks.find(b => b.id === 'sp500')!.fiveYearReturn,
  },
  vsBitcoin: {
    ytd: brockfolioPerformance.ytdReturn - benchmarks.find(b => b.id === 'bitcoin')!.ytdReturn,
    oneYear: brockfolioPerformance.oneYearReturn - benchmarks.find(b => b.id === 'bitcoin')!.oneYearReturn,
    threeYear: brockfolioPerformance.threeYearReturn - benchmarks.find(b => b.id === 'bitcoin')!.threeYearReturn,
    fiveYear: brockfolioPerformance.fiveYearReturn - benchmarks.find(b => b.id === 'bitcoin')!.fiveYearReturn,
  },
  vsNasdaq: {
    ytd: brockfolioPerformance.ytdReturn - benchmarks.find(b => b.id === 'nasdaq')!.ytdReturn,
    oneYear: brockfolioPerformance.oneYearReturn - benchmarks.find(b => b.id === 'nasdaq')!.oneYearReturn,
    threeYear: brockfolioPerformance.threeYearReturn - benchmarks.find(b => b.id === 'nasdaq')!.threeYearReturn,
    fiveYear: brockfolioPerformance.fiveYearReturn - benchmarks.find(b => b.id === 'nasdaq')!.fiveYearReturn,
  },
};

// Risk-adjusted metrics
export const riskMetrics = {
  brockfolio: {
    sharpeRatio: 1.85,
    sortinoRatio: 2.12,
    maxDrawdown: -62.5,
    volatility: 45.2,
    beta: 1.8,
    alpha: 28.5,
  },
  sp500: {
    sharpeRatio: 0.95,
    sortinoRatio: 1.15,
    maxDrawdown: -33.9,
    volatility: 18.5,
    beta: 1.0,
    alpha: 0,
  },
  bitcoin: {
    sharpeRatio: 1.25,
    sortinoRatio: 1.45,
    maxDrawdown: -77.2,
    volatility: 72.5,
    beta: 2.5,
    alpha: 45.2,
  },
};
