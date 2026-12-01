"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Building2, Search } from "lucide-react";
import { Input } from "../ui";

// The Real Estate page's filters (search, status, type, location). The property cards render on the
// server and are passed in as children; this island only gets each card's id and the fields it
// filters on, as props after the gate.

export type FilterRow = { id: string; name: string; city: string; status: string; type: string; country: string };
type Filters = { search: string; status: string; type: string; country: string };

export function matchesFilters(row: FilterRow, f: Filters): boolean {
  const q = f.search.toLowerCase();
  return (
    (row.name.toLowerCase().includes(q) || row.city.toLowerCase().includes(q)) &&
    (f.status === "all" || row.status === f.status) &&
    (f.type === "all" || row.type === f.type) &&
    (f.country === "all" || row.country === f.country)
  );
}

type Ctx = { filters: Filters; setFilters: (f: Filters) => void; visible: Set<string> };
const FilterContext = createContext<Ctx | null>(null);

function useFilters(): Ctx {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("Real estate filter parts must sit inside <RealEstateFilterProvider>");
  return ctx;
}

export function RealEstateFilterProvider({ rows, children }: { rows: FilterRow[]; children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>({ search: "", status: "all", type: "all", country: "all" });
  const visible = new Set(rows.filter((r) => matchesFilters(r, filters)).map((r) => r.id));
  return <FilterContext.Provider value={{ filters, setFilters, visible }}>{children}</FilterContext.Provider>;
}

const STATUSES = ["Active", "Under Renovation", "In Litigation", "For Sale"];
const TYPES = ["Residential", "Commercial", "Hotel", "Historic", "Mixed-Use", "Land"];
const SELECT = "rounded-md border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm text-white";

export function RealEstateFilterBar({ countries }: { countries: string[] }) {
  const { filters, setFilters } = useFilters();
  return (
    <div className="flex flex-wrap gap-3">
      <div className="relative min-w-[200px] flex-1">
        <Search aria-hidden="true" className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-500" />
        <Input
          aria-label="Search properties"
          placeholder="Search properties..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="border-slate-700 bg-slate-800/50 pl-9 text-white"
        />
      </div>
      <select aria-label="Status" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })} className={SELECT}>
        <option value="all">All Status</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <select aria-label="Type" value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} className={SELECT}>
        <option value="all">All Types</option>
        {TYPES.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <select aria-label="Location" value={filters.country} onChange={(e) => setFilters({ ...filters, country: e.target.value })} className={SELECT}>
        <option value="all">All Locations</option>
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Shows a server-rendered property card only while it matches the filters. */
export function RealEstateFilterItem({ id, children }: { id: string; children: ReactNode }) {
  return useFilters().visible.has(id) ? <>{children}</> : null;
}

export function RealEstateEmptyState() {
  if (useFilters().visible.size > 0) return null;
  return (
    <div className="py-12 text-center text-slate-400">
      <Building2 aria-hidden="true" className="mx-auto mb-4 size-12 opacity-50" />
      <p>No properties match your filters</p>
    </div>
  );
}
