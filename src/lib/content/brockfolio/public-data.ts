import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/publicData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * PUBLIC DASHBOARD DATA
 * Location data, privacy settings, and public-facing metrics
 * © 2025 SIE Portfolio Intelligence. All Rights Reserved.
 */

// Investment Location Data
export interface InvestmentLocation {
  id: string;
  name: string;
  sector: string;
  region: string;
  country: string;
  city?: string;
  lat: number;
  lng: number;
  peopleAffected: number;
  impactCategory: "Environmental" | "Social" | "Governance";
  projectDescription: string;
}

export const investmentLocations: InvestmentLocation[] = [
  {
    id: "loc-001",
    name: "Blockchain Capital Fund III",
    sector: "Crypto/Web3",
    region: "North America",
    country: "United States",
    city: "San Francisco",
    lat: 37.7749,
    lng: -122.4194,
    peopleAffected: 2500000,
    impactCategory: "Governance",
    projectDescription: "Decentralized finance infrastructure"
  },
  {
    id: "loc-002",
    name: "TechVenture Alpha",
    sector: "Healthcare AI",
    region: "North America",
    country: "United States",
    city: "Boston",
    lat: 42.3601,
    lng: -71.0589,
    peopleAffected: 450000,
    impactCategory: "Social",
    projectDescription: "AI-powered healthcare diagnostics"
  },
  {
    id: "loc-003",
    name: "GreenEnergy Partners",
    sector: "Clean Energy",
    region: "Caribbean",
    country: "Puerto Rico",
    city: "San Juan",
    lat: 18.4655,
    lng: -66.1057,
    peopleAffected: 1200000,
    impactCategory: "Environmental",
    projectDescription: "Solar energy infrastructure"
  },
  {
    id: "loc-004",
    name: "Hospital Humacao",
    sector: "Healthcare",
    region: "Caribbean",
    country: "Puerto Rico",
    city: "Humacao",
    lat: 18.1496,
    lng: -65.8271,
    peopleAffected: 850000,
    impactCategory: "Social",
    projectDescription: "Community healthcare services"
  },
  {
    id: "loc-005",
    name: "DeFi Protocol X",
    sector: "DeFi",
    region: "Global",
    country: "Singapore",
    city: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
    peopleAffected: 3200000,
    impactCategory: "Social",
    projectDescription: "Permissionless financial services"
  },
  {
    id: "loc-006",
    name: "Sustainable Agriculture Co",
    sector: "Agriculture",
    region: "Central America",
    country: "Costa Rica",
    city: "San José",
    lat: 9.9281,
    lng: -84.0907,
    peopleAffected: 125000,
    impactCategory: "Environmental",
    projectDescription: "Regenerative farming practices"
  },
  {
    id: "loc-007",
    name: "African Solar Initiative",
    sector: "Clean Energy",
    region: "Africa",
    country: "Kenya",
    city: "Nairobi",
    lat: -1.2921,
    lng: 36.8219,
    peopleAffected: 500000,
    impactCategory: "Environmental",
    projectDescription: "Off-grid solar solutions"
  },
  {
    id: "loc-008",
    name: "Southeast Asia Microfinance",
    sector: "Fintech",
    region: "Southeast Asia",
    country: "Philippines",
    city: "Manila",
    lat: 14.5995,
    lng: 120.9842,
    peopleAffected: 750000,
    impactCategory: "Social",
    projectDescription: "Microloans for small businesses"
  },
  {
    id: "loc-009",
    name: "European CleanTech Fund",
    sector: "Clean Technology",
    region: "Europe",
    country: "Netherlands",
    city: "Amsterdam",
    lat: 52.3676,
    lng: 4.9041,
    peopleAffected: 320000,
    impactCategory: "Environmental",
    projectDescription: "Sustainable technology ventures"
  },
  {
    id: "loc-010",
    name: "Latin America EdTech",
    sector: "Education",
    region: "South America",
    country: "Brazil",
    city: "São Paulo",
    lat: -23.5505,
    lng: -46.6333,
    peopleAffected: 680000,
    impactCategory: "Social",
    projectDescription: "Digital education platforms"
  }
];

// Privacy Settings Interface
export interface PrivacySettings {
  showImpactMetrics: boolean;
  showInvestmentTypes: boolean;
  showSectorDistribution: boolean;
  showGeographicMap: boolean;
  showESGRatings: boolean;
  showPeopleAffected: boolean;
  showCarbonCredits: boolean;
  showInvestmentCriteria: boolean;
  showMissionStatement: boolean;
  showTeamInfo: boolean;
  showContactForm: boolean;
}

export const defaultPrivacySettings: PrivacySettings = {
  showImpactMetrics: true,
  showInvestmentTypes: true,
  showSectorDistribution: true,
  showGeographicMap: true,
  showESGRatings: true,
  showPeopleAffected: true,
  showCarbonCredits: true,
  showInvestmentCriteria: true,
  showMissionStatement: true,
  showTeamInfo: false,
  showContactForm: true
};

// Region Summary
export interface RegionSummary {
  region: string;
  investmentCount: number;
  peopleAffected: number;
  primarySector: string;
}

export const getRegionSummary = (): RegionSummary[] => {
  const regionMap = new Map<string, { count: number; people: number; sectors: Map<string, number> }>();
  
  investmentLocations.forEach(loc => {
    const existing = regionMap.get(loc.region) || { count: 0, people: 0, sectors: new Map() };
    existing.count++;
    existing.people += loc.peopleAffected;
    existing.sectors.set(loc.sector, (existing.sectors.get(loc.sector) || 0) + 1);
    regionMap.set(loc.region, existing);
  });
  
  return Array.from(regionMap.entries()).map(([region, data]) => {
    let primarySector = "";
    let maxCount = 0;
    data.sectors.forEach((count, sector) => {
      if (count > maxCount) {
        maxCount = count;
        primarySector = sector;
      }
    });
    
    return {
      region,
      investmentCount: data.count,
      peopleAffected: data.people,
      primarySector
    };
  });
};

// Investment Criteria (public-facing)
export const investmentCriteria = [
  {
    category: "Impact Alignment",
    criteria: [
      "Measurable social or environmental impact",
      "Alignment with UN Sustainable Development Goals",
      "Clear theory of change",
      "Impact measurement framework in place"
    ]
  },
  {
    category: "Team & Governance",
    criteria: [
      "Experienced founding team",
      "Strong governance structure",
      "Diverse leadership",
      "Transparent reporting practices"
    ]
  },
  {
    category: "Financial Viability",
    criteria: [
      "Sustainable business model",
      "Path to profitability",
      "Reasonable valuation",
      "Capital efficiency"
    ]
  },
  {
    category: "Portfolio Synergy",
    criteria: [
      "Complementary to existing investments",
      "Network effects potential",
      "Geographic or sector diversification",
      "Knowledge sharing opportunities"
    ]
  }
];

// Public Statistics (no dollar values)
export const publicStats = {
  totalInvestments: 10,
  countriesReached: 8,
  regionsActive: 6,
  livesImpacted: "10M+",
  carbonCreditsGenerated: "75K+",
  jobsCreated: "5,000+",
  yearsActive: 7,
  averageESGScore: 85
};
