import Link from "next/link";
import {
  AlertTriangle,
  Bath,
  Bed,
  Building2,
  CheckCircle2,
  Clock,
  DollarSign,
  Globe,
  Hammer,
  Home,
  Hotel,
  Landmark,
  MapPin,
  Scale,
  Square,
  TreePine,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { RealEstateProperty } from "@/lib/content/brockfolio/real-estate-data";
import {
  realEstateCountryCount,
  realEstateCountryOptions,
  realEstateFilterRows,
  realEstateLocations,
  realEstateProperties,
  realEstateSummary,
} from "@/lib/content/brockfolio/pages/real-estate";
import { bf } from "../nav";
import { RealEstateEmptyState, RealEstateFilterBar, RealEstateFilterItem, RealEstateFilterProvider } from "./real-estate-client";

// The Manus app's Real Estate page (client/src/pages/RealEstate.tsx, route "/real-estate") as a
// Server Component: the cards render here after the gate; only the filters are a client island
// (real-estate-client.tsx). The app linked each card to /real-estate/<id>, a route it never had
// (a 404), so the cards here are plain cards with the same hover look.

export function formatCurrency(amount: number): string {
  if (Math.abs(amount) >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
  return `$${(amount / 1000).toFixed(0)}K`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

const STATUS: Record<string, { style: string; icon: LucideIcon }> = {
  Active: { style: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", icon: CheckCircle2 },
  "Under Renovation": { style: "bg-amber-500/20 text-amber-400 border-amber-500/30", icon: Hammer },
  "In Litigation": { style: "bg-rose-500/20 text-rose-400 border-rose-500/30", icon: Scale },
  "For Sale": { style: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30", icon: DollarSign },
};
const STATUS_DEFAULT = { style: "bg-slate-500/20 text-slate-400 border-slate-500/30", icon: Clock };

const TYPE_ICONS: Record<string, LucideIcon> = {
  Residential: Home,
  Commercial: Building2,
  Hotel,
  Historic: Landmark,
  Land: TreePine,
};

export function PropertyCard({ property, now }: { property: RealEstateProperty; now: number }) {
  const appreciation = property.currentValue - property.purchasePrice;
  const appreciationPercent = ((appreciation / property.purchasePrice) * 100).toFixed(0);
  const isTaxDueSoon = Boolean(property.propertyTaxDue && new Date(property.propertyTaxDue).getTime() <= now + 30 * 24 * 60 * 60 * 1000);
  const status = STATUS[property.status] ?? STATUS_DEFAULT;
  const StatusIcon = status.icon;
  const TypeIcon = TYPE_ICONS[property.type] ?? Building2;

  return (
    <div className="flex h-full animate-in cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-700/50 bg-slate-800/50 transition-all fade-in slide-in-from-bottom-5 hover:border-cyan-500/30">
      <div className="border-b border-slate-700/50 p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-linear-to-br from-cyan-500/20 to-violet-500/20 text-cyan-400">
              <TypeIcon aria-hidden="true" className="size-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-white">{property.name}</h3>
              <div className="flex items-center gap-1 text-sm text-slate-400">
                <MapPin aria-hidden="true" className="size-3" />
                <span>
                  {property.location.city}, {property.location.country}
                </span>
              </div>
            </div>
          </div>
          <div className={cn("flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium", status.style)}>
            <StatusIcon aria-hidden="true" className="size-4" />
            {property.status}
          </div>
        </div>
        <p className="line-clamp-2 text-sm text-slate-400">{property.description}</p>
      </div>

      <div className="flex grow flex-col justify-between space-y-4 p-5">
        <div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="mb-1 text-xs tracking-wider text-slate-500 uppercase">Current Value</p>
              <p className="text-2xl font-bold text-white">{formatCurrency(property.currentValue)}</p>
            </div>
            <div>
              <p className="mb-1 text-xs tracking-wider text-slate-500 uppercase">Appreciation</p>
              <p className={cn("text-xl font-bold", appreciation >= 0 ? "text-emerald-400" : "text-rose-400")}>
                {appreciation >= 0 ? "+" : ""}
                {formatCurrency(appreciation)}
                <span className="ml-1 text-sm">({appreciationPercent}%)</span>
              </p>
            </div>
          </div>

          {(property.squareFeet || property.bedrooms || property.bathrooms) && (
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              {property.squareFeet && (
                <div className="flex items-center gap-1">
                  <Square aria-hidden="true" className="size-4" />
                  <span>{property.squareFeet.toLocaleString()} sqft</span>
                </div>
              )}
              {property.bedrooms && (
                <div className="flex items-center gap-1">
                  <Bed aria-hidden="true" className="size-4" />
                  <span>{property.bedrooms} bed</span>
                </div>
              )}
              {property.bathrooms && (
                <div className="flex items-center gap-1">
                  <Bath aria-hidden="true" className="size-4" />
                  <span>{property.bathrooms} bath</span>
                </div>
              )}
            </div>
          )}

          {property.features && property.features.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {property.features.slice(0, 3).map((feature) => (
                <span key={feature} className="rounded-md bg-slate-700/50 px-2 py-1 text-xs text-slate-300">
                  {feature}
                </span>
              ))}
              {property.features.length > 3 && (
                <span className="rounded-md bg-slate-700/50 px-2 py-1 text-xs text-slate-400">+{property.features.length - 3} more</span>
              )}
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {isTaxDueSoon && property.propertyTaxDue && (
              <div className="flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-xs text-amber-400">
                <AlertTriangle aria-hidden="true" className="size-3" />
                Tax Due: {formatDate(property.propertyTaxDue)}
              </div>
            )}
            {property.rentalIncome && (
              <div className="flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-xs text-emerald-400">
                <DollarSign aria-hidden="true" className="size-3" />${property.rentalIncome.toLocaleString()}/mo income
              </div>
            )}
            {property.mortgageBalance && (
              <div className="flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-2 py-1 text-xs text-violet-400">
                <Building2 aria-hidden="true" className="size-3" />
                {formatCurrency(property.mortgageBalance)} mortgage
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-700/50 pt-3 text-xs text-slate-500">
          <span>Purchased: {formatDate(property.purchaseDate)}</span>
          <span>Basis: {formatCurrency(property.purchasePrice)}</span>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ href, icon: Icon, label, value, valueClass = "text-white", sub, subClass = "text-slate-500" }: { href: string; icon: LucideIcon; label: string; value: ReactNode; valueClass?: string; sub: ReactNode; subClass?: string }) {
  return (
    <Link href={bf(href)}>
      <div className="h-full cursor-pointer rounded-xl border border-slate-700/50 bg-slate-800/50 p-4 transition-colors hover:border-cyan-500/30">
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
          <Icon aria-hidden="true" className="size-4" />
          {label}
        </div>
        <p className={cn("text-2xl font-bold", valueClass)}>{value}</p>
        <p className={cn("mt-1 text-xs", subClass)}>{sub}</p>
      </div>
    </Link>
  );
}

export function RealEstatePage({ now }: { now: number }) {
  const s = realEstateSummary;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">Real Estate Holdings</h1>
        <p className="mt-1 text-slate-400">
          {s.totalProperties} properties across {realEstateCountryCount} countries
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <SummaryCard
          href="/real-estate"
          icon={Building2}
          label="Total Value"
          value={formatCurrency(s.totalCurrentValue)}
          sub={`+${formatCurrency(s.totalAppreciation)} appreciation`}
          subClass="text-emerald-400"
        />
        <SummaryCard href="/real-estate" icon={Home} label="Properties" value={s.totalProperties} sub={`${s.byStatus.active} active`} />
        <SummaryCard href="/real-estate" icon={DollarSign} label="Monthly Income" value={`$${s.totalMonthlyRentalIncome.toLocaleString()}`} sub="from rentals" />
        <SummaryCard
          href="/benchmarks"
          icon={TrendingUp}
          label="Avg Return"
          value={`+${((s.totalAppreciation / s.totalPurchaseValue) * 100).toFixed(0)}%`}
          valueClass="text-emerald-400"
          sub="total appreciation"
        />
      </div>

      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-5">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
          <Globe aria-hidden="true" className="size-5 text-cyan-400" />
          Properties by Location
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {realEstateLocations.map((l) => (
            <Link key={l.label} href={bf("/real-estate")}>
              <div className="cursor-pointer rounded-lg bg-slate-700/30 p-4 text-center transition-colors hover:border-cyan-500/30">
                <p className={cn("text-3xl font-bold", l.color)}>{l.count}</p>
                <p className="mt-1 text-sm text-slate-400">{l.label}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <RealEstateFilterProvider rows={realEstateFilterRows}>
        <RealEstateFilterBar countries={realEstateCountryOptions} />
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {realEstateProperties.map((p) => (
            <RealEstateFilterItem key={p.id} id={p.id}>
              <PropertyCard property={p} now={now} />
            </RealEstateFilterItem>
          ))}
        </div>
        <RealEstateEmptyState />
      </RealEstateFilterProvider>
    </div>
  );
}
