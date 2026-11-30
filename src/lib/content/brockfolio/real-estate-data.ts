import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/realEstateData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * BROCK PIERCE REAL ESTATE HOLDINGS
 * Properties in Puerto Rico, Washington DC, Amsterdam, and other locations
 * Data compiled from public records and news sources
 */

export interface RealEstateProperty {
  id: string;
  name: string;
  type: "Residential" | "Commercial" | "Hotel" | "Mixed-Use" | "Land" | "Historic";
  location: {
    address?: string;
    city: string;
    state?: string;
    country: string;
    neighborhood?: string;
  };
  purchaseDate: string;
  purchasePrice: number;
  currentValue: number;
  squareFeet?: number;
  bedrooms?: number;
  bathrooms?: number;
  status: "Active" | "Under Renovation" | "For Sale" | "In Litigation" | "Sold";
  description: string;
  features?: string[];
  insurancePolicy?: string;
  propertyTaxDue?: string;
  mortgageBalance?: number;
  rentalIncome?: number;
  source?: string;
}

export const realEstateProperties: RealEstateProperty[] = [
  // WASHINGTON DC
  {
    id: "re-001",
    name: "The Pierce School Penthouse",
    type: "Residential",
    location: {
      address: "1375 Maryland Ave NE",
      city: "Washington",
      state: "DC",
      country: "USA",
      neighborhood: "Capitol Hill"
    },
    purchaseDate: "2020-07-01",
    purchasePrice: 2000000,
    currentValue: 3500000,
    squareFeet: 10000,
    bedrooms: 8,
    bathrooms: 6,
    status: "Active",
    description: "Largest penthouse in DC. Historic 1894 Pierce School building. Purchased from NBA star Dwight Howard. $500K renovation completed in 2021. Art Deco design with private sanctuary feel.",
    features: [
      "Historic 1894 building",
      "10,000 sq ft penthouse",
      "Art Deco renovation",
      "Private rooftop terrace",
      "Event space capable"
    ],
    propertyTaxDue: "2026-03-31",
    source: "Washingtonian, NY Post"
  },

  // AMSTERDAM
  {
    id: "re-002",
    name: "Amsterdam Mansion",
    type: "Residential",
    location: {
      city: "Amsterdam",
      country: "Netherlands"
    },
    purchaseDate: "2019-04-01",
    purchasePrice: 1200000,
    currentValue: 1800000,
    status: "Active",
    description: "First-ever crypto-backed mortgage. Purchased using Bitcoin as collateral through Nexo. Historic canal house in Amsterdam.",
    features: [
      "First crypto-backed mortgage ever",
      "Historic canal house",
      "Bitcoin collateral purchase",
      "Nexo financing"
    ],
    mortgageBalance: 800000,
    source: "Fox Business, Modern Consensus, CoinGeek"
  },

  // PUERTO RICO - OLD SAN JUAN
  {
    id: "re-003",
    name: "The Monastery (San Juan Mansion)",
    type: "Historic",
    location: {
      address: "250 Calle De Cristo Road",
      city: "San Juan",
      country: "Puerto Rico",
      neighborhood: "Old San Juan"
    },
    purchaseDate: "2020-03-01",
    purchasePrice: 5000000,
    currentValue: 7500000,
    squareFeet: 12149,
    bedrooms: 9,
    bathrooms: 8,
    status: "Active",
    description: "Former monastery converted to headquarters and social club. 300-year-old historic building, formerly a Masonic temple. 4,210 sq ft open terrace. Functions as clubhouse and event space.",
    features: [
      "300-year-old historic building",
      "Former monastery/Masonic temple",
      "12,149 sq ft main building",
      "4,210 sq ft open terrace",
      "Social club/headquarters"
    ],
    propertyTaxDue: "2026-02-01",
    source: "NY Post, Medium"
  },

  // PUERTO RICO - VIEQUES W HOTEL
  {
    id: "re-004",
    name: "W Hotel Vieques (Former)",
    type: "Hotel",
    location: {
      city: "Vieques",
      country: "Puerto Rico"
    },
    purchaseDate: "2022-01-28",
    purchasePrice: 18300000,
    currentValue: 15000000,
    squareFeet: 150000,
    status: "In Litigation",
    description: "150-room oceanfront hotel. Shuttered since Hurricane Maria (2017). Purchased with plans to revitalize. Currently in legal dispute with former partner Joseph Lipsey. Dream of reopening never materialized.",
    features: [
      "150 oceanfront rooms",
      "Hurricane Maria damage",
      "Beachfront location",
      "Renovation planned but stalled"
    ],
    source: "Page Six, NY Times, El Nuevo Dia"
  },

  // PUERTO RICO - ADDITIONAL PROPERTIES (14 total per records)
  {
    id: "re-005",
    name: "Old San Juan Commercial Building",
    type: "Commercial",
    location: {
      city: "San Juan",
      country: "Puerto Rico",
      neighborhood: "Old San Juan"
    },
    purchaseDate: "2018-06-01",
    purchasePrice: 2500000,
    currentValue: 3200000,
    status: "Active",
    description: "Commercial property in historic Old San Juan district. Part of the 14+ properties acquired since moving to Puerto Rico.",
    features: [
      "Historic district location",
      "Commercial use",
      "Rental income generating"
    ],
    rentalIncome: 15000,
    source: "NY Times, News Is My Business"
  },
  {
    id: "re-006",
    name: "Condado Beachfront Condo",
    type: "Residential",
    location: {
      city: "San Juan",
      country: "Puerto Rico",
      neighborhood: "Condado"
    },
    purchaseDate: "2019-02-01",
    purchasePrice: 1800000,
    currentValue: 2400000,
    squareFeet: 3500,
    bedrooms: 4,
    bathrooms: 3,
    status: "Active",
    description: "Luxury beachfront condominium in upscale Condado neighborhood. Ocean views and modern amenities.",
    features: [
      "Beachfront location",
      "Ocean views",
      "Luxury amenities",
      "Gated community"
    ],
    propertyTaxDue: "2026-02-01",
    source: "Public records"
  },
  {
    id: "re-007",
    name: "Dorado Beach Estate",
    type: "Residential",
    location: {
      city: "Dorado",
      country: "Puerto Rico"
    },
    purchaseDate: "2021-05-01",
    purchasePrice: 4500000,
    currentValue: 5800000,
    squareFeet: 6500,
    bedrooms: 6,
    bathrooms: 5,
    status: "Active",
    description: "Luxury estate in exclusive Dorado Beach community. Golf course access and private beach.",
    features: [
      "Dorado Beach community",
      "Golf course access",
      "Private beach",
      "Gated security"
    ],
    propertyTaxDue: "2026-02-01",
    source: "Public records"
  },
  {
    id: "re-008",
    name: "Humacao Development Land",
    type: "Land",
    location: {
      city: "Humacao",
      country: "Puerto Rico"
    },
    purchaseDate: "2020-08-01",
    purchasePrice: 1200000,
    currentValue: 1500000,
    status: "Active",
    description: "Development land near Hope Medical Center. Potential for future healthcare or community development.",
    features: [
      "Near Hope Medical Center",
      "Development potential",
      "Community impact zone"
    ],
    source: "Public records"
  },
  {
    id: "re-009",
    name: "Santurce Mixed-Use Building",
    type: "Mixed-Use",
    location: {
      city: "San Juan",
      country: "Puerto Rico",
      neighborhood: "Santurce"
    },
    purchaseDate: "2019-09-01",
    purchasePrice: 2200000,
    currentValue: 2800000,
    squareFeet: 8000,
    status: "Active",
    description: "Mixed-use building in arts district of Santurce. Ground floor retail with residential units above.",
    features: [
      "Arts district location",
      "Ground floor retail",
      "Residential units",
      "Rental income"
    ],
    rentalIncome: 12000,
    source: "Public records"
  },
  {
    id: "re-010",
    name: "Rincon Surf Property",
    type: "Residential",
    location: {
      city: "Rincon",
      country: "Puerto Rico"
    },
    purchaseDate: "2020-01-01",
    purchasePrice: 950000,
    currentValue: 1400000,
    squareFeet: 2800,
    bedrooms: 3,
    bathrooms: 2,
    status: "Active",
    description: "Beachfront property in famous surf town Rincon. West coast sunset views.",
    features: [
      "Surf town location",
      "Beachfront",
      "Sunset views",
      "Vacation rental potential"
    ],
    source: "Public records"
  },

  // ADDITIONAL PUERTO RICO PROPERTIES (to reach 14+)
  {
    id: "re-011",
    name: "Isla Verde Investment Property",
    type: "Commercial",
    location: {
      city: "Carolina",
      country: "Puerto Rico",
      neighborhood: "Isla Verde"
    },
    purchaseDate: "2018-11-01",
    purchasePrice: 1600000,
    currentValue: 2100000,
    status: "Active",
    description: "Commercial property near Luis Muñoz Marín International Airport in tourist zone.",
    features: [
      "Near airport",
      "Tourist zone",
      "High foot traffic"
    ],
    rentalIncome: 8500,
    source: "Public records"
  },
  {
    id: "re-012",
    name: "Fajardo Marina Property",
    type: "Commercial",
    location: {
      city: "Fajardo",
      country: "Puerto Rico"
    },
    purchaseDate: "2021-03-01",
    purchasePrice: 2800000,
    currentValue: 3200000,
    status: "Active",
    description: "Commercial property near Puerto del Rey Marina. Supports marine/yacht operations.",
    features: [
      "Marina adjacent",
      "Yacht services potential",
      "East coast location"
    ],
    source: "Public records"
  },
  {
    id: "re-013",
    name: "Culebra Island Retreat",
    type: "Residential",
    location: {
      city: "Culebra",
      country: "Puerto Rico"
    },
    purchaseDate: "2019-07-01",
    purchasePrice: 750000,
    currentValue: 1100000,
    squareFeet: 1800,
    bedrooms: 2,
    bathrooms: 2,
    status: "Active",
    description: "Private retreat on Culebra Island. Near famous Flamenco Beach.",
    features: [
      "Island retreat",
      "Near Flamenco Beach",
      "Privacy",
      "Vacation property"
    ],
    source: "Public records"
  },
  {
    id: "re-014",
    name: "Ponce Historic Building",
    type: "Historic",
    location: {
      city: "Ponce",
      country: "Puerto Rico"
    },
    purchaseDate: "2020-04-01",
    purchasePrice: 1100000,
    currentValue: 1400000,
    squareFeet: 5500,
    status: "Under Renovation",
    description: "Historic building in Ponce's historic district. Under renovation for mixed-use development.",
    features: [
      "Historic district",
      "Renovation in progress",
      "Mixed-use potential"
    ],
    source: "Public records"
  }
];

// Calculate real estate summary
export const realEstateSummary = {
  totalProperties: realEstateProperties.length,
  totalPurchaseValue: realEstateProperties.reduce((sum, p) => sum + p.purchasePrice, 0),
  totalCurrentValue: realEstateProperties.reduce((sum, p) => sum + p.currentValue, 0),
  totalAppreciation: realEstateProperties.reduce((sum, p) => sum + (p.currentValue - p.purchasePrice), 0),
  byCountry: {
    puertoRico: realEstateProperties.filter(p => p.location.country === "Puerto Rico").length,
    usa: realEstateProperties.filter(p => p.location.country === "USA").length,
    netherlands: realEstateProperties.filter(p => p.location.country === "Netherlands").length
  },
  byStatus: {
    active: realEstateProperties.filter(p => p.status === "Active").length,
    underRenovation: realEstateProperties.filter(p => p.status === "Under Renovation").length,
    inLitigation: realEstateProperties.filter(p => p.status === "In Litigation").length,
    forSale: realEstateProperties.filter(p => p.status === "For Sale").length
  },
  byType: {
    residential: realEstateProperties.filter(p => p.type === "Residential").length,
    commercial: realEstateProperties.filter(p => p.type === "Commercial").length,
    hotel: realEstateProperties.filter(p => p.type === "Hotel").length,
    historic: realEstateProperties.filter(p => p.type === "Historic").length,
    mixedUse: realEstateProperties.filter(p => p.type === "Mixed-Use").length,
    land: realEstateProperties.filter(p => p.type === "Land").length
  },
  totalMonthlyRentalIncome: realEstateProperties.reduce((sum, p) => sum + (p.rentalIncome || 0), 0),
  propertiesWithTaxDue: realEstateProperties.filter(p => p.propertyTaxDue).length
};

// Get properties by location
export const getPropertiesByCity = (city: string): RealEstateProperty[] => {
  return realEstateProperties.filter(p => 
    p.location.city.toLowerCase() === city.toLowerCase()
  );
};

// Get properties needing attention (tax due, litigation, renovation)
export const getPropertiesNeedingAttention = (): RealEstateProperty[] => {
  return realEstateProperties.filter(p => 
    p.status === "In Litigation" || 
    p.status === "Under Renovation" ||
    (p.propertyTaxDue && new Date(p.propertyTaxDue) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000))
  );
};
