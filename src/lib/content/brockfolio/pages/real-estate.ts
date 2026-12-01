import "server-only";
import { realEstateProperties, realEstateSummary } from "../real-estate-data";

// What the Manus app's Real Estate page (client/src/pages/RealEstate.tsx, route "/real-estate")
// showed: the properties, the summary, its three location tiles and its filter choices.

export { realEstateProperties, realEstateSummary };

export const realEstateLocations = [
  { label: "Puerto Rico", count: realEstateSummary.byCountry.puertoRico, color: "text-cyan-400" },
  { label: "USA (DC)", count: realEstateSummary.byCountry.usa, color: "text-violet-400" },
  { label: "Netherlands", count: realEstateSummary.byCountry.netherlands, color: "text-amber-400" },
] as const;

export const realEstateCountryOptions = ["Puerto Rico", "USA", "Netherlands"];

export const realEstateCountryCount = Object.values(realEstateSummary.byCountry).filter((v) => v > 0).length;

/** The fields the filter matches on, one row per property (the cards themselves render on the server). */
export const realEstateFilterRows = realEstateProperties.map((p) => ({
  id: p.id,
  name: p.name,
  city: p.location.city,
  status: p.status,
  type: p.type,
  country: p.location.country,
}));

/** Request time, for the "tax due within 30 days" badge (read in the route, outside render). */
export function requestTime(): number {
  return Date.now();
}
