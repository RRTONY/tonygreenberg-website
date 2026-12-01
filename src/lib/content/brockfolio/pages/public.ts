import "server-only";
import { getAllocationByAssetClass } from "../asset-classes";
import { defaultPrivacySettings, investmentLocations, publicStats } from "../public-data";

// The Manus app's Public View (client/src/pages/PublicDashboard.tsx, route "/public"; also what a
// share link shows): the figures it read from publicData/assetClasses, plus the copy it wrote inline.
// Server-only like the rest.

/** The app's artistic map projection: mercator, then squeezed toward the top left for asymmetry. */
function toArtisticCoords(lat: number, lng: number) {
  const x = ((lng + 180) / 360) * 900;
  const y = ((90 - lat) / 180) * 500;
  return { x: x * 0.85 + 50, y: y * 0.8 + 40 };
}

const mapped = investmentLocations.filter((loc) => loc.lat !== 0);

export const publicMapMarkers = mapped.map((loc, index) => {
  const { x, y } = toArtisticCoords(loc.lat, loc.lng);
  return {
    id: loc.id,
    x,
    y,
    size: Math.min(50, Math.max(15, Math.sqrt(loc.peopleAffected) / 100)),
    delay: index * 0.1,
    country: loc.country.toUpperCase(),
    lives: `${(loc.peopleAffected / 1000000).toFixed(1)}M lives`,
  };
});

export const publicMapLines = mapped.slice(0, -1).map((loc, i) => {
  const start = toArtisticCoords(loc.lat, loc.lng);
  const end = toArtisticCoords(mapped[i + 1].lat, mapped[i + 1].lng);
  const mid = { x: (start.x + end.x) / 2, y: Math.min(start.y, end.y) - 30 };
  return `M ${start.x} ${start.y} Q ${mid.x} ${mid.y} ${end.x} ${end.y}`;
});

export const publicStatsRow = [
  { value: publicStats.livesImpacted, label: "Lives touched" },
  { value: `${publicStats.countriesReached}`, label: "Countries" },
  { value: publicStats.carbonCreditsGenerated, label: "Carbon credits" },
  { value: publicStats.jobsCreated, label: "Jobs created" },
];

export const publicAllocation = getAllocationByAssetClass()
  .slice(0, 6)
  .map((item) => ({ code: item.code, name: item.name, allocation: `${item.allocation.toFixed(0)}%`, color: item.color }));

export const publicPrivacyDefaults = defaultPrivacySettings;

export const publicCopy = {
  brand: "SIE™",
  heroTagline: "A portfolio measured not in returns, but in lives transformed",
  quote:
    "A billionaire to me is not someone with a billion dollars—but someone positively impacting the lives of a billion people.",
  footerBrand: "SIE™ Portfolio Intelligence",
};
