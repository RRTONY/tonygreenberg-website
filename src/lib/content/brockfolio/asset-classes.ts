import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/assetClasses.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * ASSET CLASS CODING SYSTEM
 * Visual identifiers, colors, and icons for each asset type
 * © 2025 SIE Portfolio Intelligence™. All Rights Reserved.
 */

export type AssetClassCode = 
  | "OIL"      // Oil & Gas / Energy
  | "GOLD"     // Gold / Precious Metals
  | "RE"       // Real Estate
  | "CRYPTO"   // Cryptocurrency
  | "BTC"      // Bitcoin specifically
  | "ETH"      // Ethereum specifically
  | "EQUITY"   // Public Equities / Stocks
  | "BOND"     // Fixed Income / Bonds
  | "PE"       // Private Equity
  | "VC"       // Venture Capital
  | "AGRI"     // Agriculture / Commodities
  | "INFRA"    // Infrastructure
  | "ART"      // Art & Collectibles
  | "CASH"     // Cash & Equivalents
  | "HEDGE"    // Hedge Funds
  | "TOKEN"    // Utility Tokens
  | "NFT"      // NFTs / Digital Assets
  | "DEFI"     // DeFi Protocols
  | "HEALTH"   // Healthcare
  | "TECH"     // Technology
  | "CLEAN"    // Clean Energy / Renewables
  | "WATER"    // Water Rights
  | "TIMBER"   // Timber / Forestry
  | "CARBON"   // Carbon Credits
  | "IP"       // Intellectual Property
  | "MUSIC"    // Music Royalties
  | "FILM"     // Film / Entertainment
  | "SPORTS"   // Sports / Teams
  | "OTHER";   // Other / Miscellaneous

export interface AssetClass {
  code: AssetClassCode;
  name: string;
  category: "Traditional" | "Alternative" | "Digital" | "Real Assets" | "Impact";
  color: string;
  bgColor: string;
  borderColor: string;
  icon: string; // Lucide icon name
  description: string;
}

export const assetClasses: Record<AssetClassCode, AssetClass> = {
  OIL: {
    code: "OIL",
    name: "Oil & Gas",
    category: "Real Assets",
    color: "#1f2937",
    bgColor: "#f3f4f6",
    borderColor: "#6b7280",
    icon: "Droplet",
    description: "Energy sector investments including oil, gas, and petroleum"
  },
  GOLD: {
    code: "GOLD",
    name: "Gold / Precious Metals",
    category: "Real Assets",
    color: "#92400e",
    bgColor: "#fef3c7",
    borderColor: "#f59e0b",
    icon: "Gem",
    description: "Gold, silver, platinum, and other precious metals"
  },
  RE: {
    code: "RE",
    name: "Real Estate",
    category: "Real Assets",
    color: "#166534",
    bgColor: "#dcfce7",
    borderColor: "#22c55e",
    icon: "Building",
    description: "Commercial, residential, and industrial real estate"
  },
  CRYPTO: {
    code: "CRYPTO",
    name: "Cryptocurrency",
    category: "Digital",
    color: "#7c3aed",
    bgColor: "#ede9fe",
    borderColor: "#8b5cf6",
    icon: "Coins",
    description: "Digital currencies and cryptocurrency investments"
  },
  BTC: {
    code: "BTC",
    name: "Bitcoin",
    category: "Digital",
    color: "#ea580c",
    bgColor: "#fff7ed",
    borderColor: "#f97316",
    icon: "Bitcoin",
    description: "Bitcoin holdings and Bitcoin-related investments"
  },
  ETH: {
    code: "ETH",
    name: "Ethereum",
    category: "Digital",
    color: "#4f46e5",
    bgColor: "#eef2ff",
    borderColor: "#6366f1",
    icon: "Hexagon",
    description: "Ethereum and ETH-based investments"
  },
  EQUITY: {
    code: "EQUITY",
    name: "Public Equities",
    category: "Traditional",
    color: "#0369a1",
    bgColor: "#e0f2fe",
    borderColor: "#0ea5e9",
    icon: "TrendingUp",
    description: "Publicly traded stocks and equity securities"
  },
  BOND: {
    code: "BOND",
    name: "Fixed Income",
    category: "Traditional",
    color: "#0f766e",
    bgColor: "#ccfbf1",
    borderColor: "#14b8a6",
    icon: "FileText",
    description: "Bonds, treasuries, and fixed income securities"
  },
  PE: {
    code: "PE",
    name: "Private Equity",
    category: "Alternative",
    color: "#7e22ce",
    bgColor: "#f3e8ff",
    borderColor: "#a855f7",
    icon: "Briefcase",
    description: "Private equity funds and direct investments"
  },
  VC: {
    code: "VC",
    name: "Venture Capital",
    category: "Alternative",
    color: "#be185d",
    bgColor: "#fce7f3",
    borderColor: "#ec4899",
    icon: "Rocket",
    description: "Early-stage and growth venture investments"
  },
  AGRI: {
    code: "AGRI",
    name: "Agriculture",
    category: "Real Assets",
    color: "#15803d",
    bgColor: "#f0fdf4",
    borderColor: "#4ade80",
    icon: "Wheat",
    description: "Farmland, crops, and agricultural commodities"
  },
  INFRA: {
    code: "INFRA",
    name: "Infrastructure",
    category: "Real Assets",
    color: "#475569",
    bgColor: "#f1f5f9",
    borderColor: "#94a3b8",
    icon: "Factory",
    description: "Infrastructure projects and utilities"
  },
  ART: {
    code: "ART",
    name: "Art & Collectibles",
    category: "Alternative",
    color: "#9333ea",
    bgColor: "#faf5ff",
    borderColor: "#c084fc",
    icon: "Palette",
    description: "Fine art, collectibles, and cultural assets"
  },
  CASH: {
    code: "CASH",
    name: "Cash & Equivalents",
    category: "Traditional",
    color: "#059669",
    bgColor: "#d1fae5",
    borderColor: "#34d399",
    icon: "Banknote",
    description: "Cash, money market, and liquid instruments"
  },
  HEDGE: {
    code: "HEDGE",
    name: "Hedge Funds",
    category: "Alternative",
    color: "#1e40af",
    bgColor: "#dbeafe",
    borderColor: "#3b82f6",
    icon: "Shield",
    description: "Hedge fund investments and strategies"
  },
  TOKEN: {
    code: "TOKEN",
    name: "Utility Tokens",
    category: "Digital",
    color: "#0891b2",
    bgColor: "#cffafe",
    borderColor: "#22d3ee",
    icon: "CircleDot",
    description: "Utility tokens and protocol tokens"
  },
  NFT: {
    code: "NFT",
    name: "NFTs / Digital Assets",
    category: "Digital",
    color: "#c026d3",
    bgColor: "#fdf4ff",
    borderColor: "#e879f9",
    icon: "Image",
    description: "Non-fungible tokens and digital collectibles"
  },
  DEFI: {
    code: "DEFI",
    name: "DeFi Protocols",
    category: "Digital",
    color: "#6d28d9",
    bgColor: "#f5f3ff",
    borderColor: "#a78bfa",
    icon: "Layers",
    description: "Decentralized finance protocols and yield"
  },
  HEALTH: {
    code: "HEALTH",
    name: "Healthcare",
    category: "Impact",
    color: "#dc2626",
    bgColor: "#fef2f2",
    borderColor: "#f87171",
    icon: "Heart",
    description: "Healthcare, biotech, and medical investments"
  },
  TECH: {
    code: "TECH",
    name: "Technology",
    category: "Traditional",
    color: "#2563eb",
    bgColor: "#eff6ff",
    borderColor: "#60a5fa",
    icon: "Cpu",
    description: "Technology companies and software"
  },
  CLEAN: {
    code: "CLEAN",
    name: "Clean Energy",
    category: "Impact",
    color: "#16a34a",
    bgColor: "#f0fdf4",
    borderColor: "#4ade80",
    icon: "Sun",
    description: "Renewable energy and clean technology"
  },
  WATER: {
    code: "WATER",
    name: "Water Rights",
    category: "Real Assets",
    color: "#0284c7",
    bgColor: "#f0f9ff",
    borderColor: "#38bdf8",
    icon: "Droplets",
    description: "Water rights and water infrastructure"
  },
  TIMBER: {
    code: "TIMBER",
    name: "Timber / Forestry",
    category: "Real Assets",
    color: "#65a30d",
    bgColor: "#f7fee7",
    borderColor: "#a3e635",
    icon: "TreePine",
    description: "Timberland and forestry investments"
  },
  CARBON: {
    code: "CARBON",
    name: "Carbon Credits",
    category: "Impact",
    color: "#047857",
    bgColor: "#ecfdf5",
    borderColor: "#10b981",
    icon: "Leaf",
    description: "Carbon credits and offset investments"
  },
  IP: {
    code: "IP",
    name: "Intellectual Property",
    category: "Alternative",
    color: "#4338ca",
    bgColor: "#eef2ff",
    borderColor: "#818cf8",
    icon: "Lightbulb",
    description: "Patents, trademarks, and IP rights"
  },
  MUSIC: {
    code: "MUSIC",
    name: "Music Royalties",
    category: "Alternative",
    color: "#db2777",
    bgColor: "#fdf2f8",
    borderColor: "#f472b6",
    icon: "Music",
    description: "Music royalties and catalog investments"
  },
  FILM: {
    code: "FILM",
    name: "Film / Entertainment",
    category: "Alternative",
    color: "#ea580c",
    bgColor: "#fff7ed",
    borderColor: "#fb923c",
    icon: "Film",
    description: "Film, TV, and entertainment investments"
  },
  SPORTS: {
    code: "SPORTS",
    name: "Sports / Teams",
    category: "Alternative",
    color: "#ca8a04",
    bgColor: "#fefce8",
    borderColor: "#facc15",
    icon: "Trophy",
    description: "Sports teams and athletic investments"
  },
  OTHER: {
    code: "OTHER",
    name: "Other",
    category: "Alternative",
    color: "#64748b",
    bgColor: "#f8fafc",
    borderColor: "#cbd5e1",
    icon: "MoreHorizontal",
    description: "Other investment types"
  }
};

// Get asset class by code
export const getAssetClass = (code: AssetClassCode): AssetClass => {
  return assetClasses[code] || assetClasses.OTHER;
};

// Get all asset classes by category
export const getAssetClassesByCategory = (category: AssetClass["category"]): AssetClass[] => {
  return Object.values(assetClasses).filter(ac => ac.category === category);
};

// Portfolio with asset class assignments
export interface PortfolioAssetAllocation {
  investmentId: string;
  investmentName: string;
  assetClass: AssetClassCode;
  subAssetClass?: AssetClassCode;
  allocationPercent: number;
  region: string;
  country: string;
  lat: number;
  lng: number;
  peopleAffected: number;
  esgRating: string;
}

export const portfolioAssetAllocations: PortfolioAssetAllocation[] = [
  {
    investmentId: "inv-001",
    investmentName: "Blockchain Capital Fund III",
    assetClass: "VC",
    subAssetClass: "CRYPTO",
    allocationPercent: 11.0,
    region: "North America",
    country: "United States",
    lat: 37.7749,
    lng: -122.4194,
    peopleAffected: 2500000,
    esgRating: "A"
  },
  {
    investmentId: "inv-002",
    investmentName: "TechVenture Alpha",
    assetClass: "VC",
    subAssetClass: "HEALTH",
    allocationPercent: 8.0,
    region: "North America",
    country: "United States",
    lat: 42.3601,
    lng: -71.0589,
    peopleAffected: 450000,
    esgRating: "A"
  },
  {
    investmentId: "inv-003",
    investmentName: "GreenEnergy Partners",
    assetClass: "CLEAN",
    subAssetClass: "INFRA",
    allocationPercent: 14.0,
    region: "Caribbean",
    country: "Puerto Rico",
    lat: 18.4655,
    lng: -66.1057,
    peopleAffected: 1200000,
    esgRating: "AAA"
  },
  {
    investmentId: "inv-004",
    investmentName: "Hospital Humacao",
    assetClass: "HEALTH",
    subAssetClass: "RE",
    allocationPercent: 10.0,
    region: "Caribbean",
    country: "Puerto Rico",
    lat: 18.1496,
    lng: -65.8271,
    peopleAffected: 850000,
    esgRating: "AA"
  },
  {
    investmentId: "inv-005",
    investmentName: "DeFi Protocol X",
    assetClass: "DEFI",
    subAssetClass: "TOKEN",
    allocationPercent: 5.0,
    region: "Asia",
    country: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
    peopleAffected: 3200000,
    esgRating: "BBB"
  },
  {
    investmentId: "inv-006",
    investmentName: "Sustainable Agriculture Co",
    assetClass: "AGRI",
    subAssetClass: "CARBON",
    allocationPercent: 7.5,
    region: "Central America",
    country: "Costa Rica",
    lat: 9.9281,
    lng: -84.0907,
    peopleAffected: 125000,
    esgRating: "AAA"
  },
  {
    investmentId: "inv-007",
    investmentName: "Bitcoin Treasury",
    assetClass: "BTC",
    allocationPercent: 15.0,
    region: "Global",
    country: "Decentralized",
    lat: 0,
    lng: 0,
    peopleAffected: 0,
    esgRating: "BB"
  },
  {
    investmentId: "inv-008",
    investmentName: "Puerto Rico Real Estate",
    assetClass: "RE",
    allocationPercent: 10.5,
    region: "Caribbean",
    country: "Puerto Rico",
    lat: 18.4655,
    lng: -66.1057,
    peopleAffected: 50000,
    esgRating: "A"
  },
  {
    investmentId: "inv-009",
    investmentName: "Gold Holdings",
    assetClass: "GOLD",
    allocationPercent: 5.0,
    region: "Global",
    country: "Various",
    lat: 0,
    lng: 0,
    peopleAffected: 0,
    esgRating: "A"
  },
  {
    investmentId: "inv-010",
    investmentName: "African Solar Initiative",
    assetClass: "CLEAN",
    subAssetClass: "CARBON",
    allocationPercent: 7.0,
    region: "Africa",
    country: "Kenya",
    lat: -1.2921,
    lng: 36.8219,
    peopleAffected: 500000,
    esgRating: "AAA"
  },
  {
    investmentId: "inv-011",
    investmentName: "Film Production Fund",
    assetClass: "FILM",
    allocationPercent: 3.0,
    region: "North America",
    country: "United States",
    lat: 34.0522,
    lng: -118.2437,
    peopleAffected: 10000,
    esgRating: "BBB"
  },
  {
    investmentId: "inv-012",
    investmentName: "Cash Reserves",
    assetClass: "CASH",
    allocationPercent: 4.0,
    region: "Global",
    country: "Various",
    lat: 0,
    lng: 0,
    peopleAffected: 0,
    esgRating: "AAA"
  }
];

// Calculate allocation by asset class
export const getAllocationByAssetClass = (): { code: AssetClassCode; name: string; allocation: number; color: string }[] => {
  const allocMap = new Map<AssetClassCode, number>();
  
  portfolioAssetAllocations.forEach(item => {
    const current = allocMap.get(item.assetClass) || 0;
    allocMap.set(item.assetClass, current + item.allocationPercent);
  });
  
  return Array.from(allocMap.entries())
    .map(([code, allocation]) => ({
      code,
      name: assetClasses[code].name,
      allocation,
      color: assetClasses[code].color
    }))
    .sort((a, b) => b.allocation - a.allocation);
};

// Calculate allocation by category
export const getAllocationByCategory = (): { category: string; allocation: number }[] => {
  const catMap = new Map<string, number>();
  
  portfolioAssetAllocations.forEach(item => {
    const assetClass = assetClasses[item.assetClass];
    const current = catMap.get(assetClass.category) || 0;
    catMap.set(assetClass.category, current + item.allocationPercent);
  });
  
  return Array.from(catMap.entries())
    .map(([category, allocation]) => ({ category, allocation }))
    .sort((a, b) => b.allocation - a.allocation);
};
