"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Briefcase, Building2, CheckCircle2, Clock, DollarSign, Globe, Heart, PiggyBank, RefreshCw, TrendingDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui";

// The Tax page's one piece of state: the strategy category filter (the app's selectedCategory). The
// strategy cards render on the server and arrive as children; these parts only carry category names.

export const TAX_CATEGORY_ICONS: Record<string, LucideIcon> = {
  Deferral: Clock,
  Deduction: TrendingDown,
  Credit: DollarSign,
  Exclusion: CheckCircle2,
  Conversion: RefreshCw,
  Charitable: Heart,
  "Real Estate": Building2,
  Retirement: PiggyBank,
  Business: Briefcase,
  International: Globe,
};

type Ctx = { selected: string; setSelected: (c: string) => void };
const CategoryContext = createContext<Ctx>({ selected: "All", setSelected: () => {} });

export function TaxCategoryProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState("All");
  return <CategoryContext.Provider value={{ selected, setSelected }}>{children}</CategoryContext.Provider>;
}

export function TaxCategoryFilter({ categories }: { categories: string[] }) {
  const { selected, setSelected } = useContext(CategoryContext);
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const Icon = TAX_CATEGORY_ICONS[cat];
        const active = selected === cat;
        return (
          <Button
            key={cat}
            type="button"
            variant={active ? "default" : "outline"}
            size="sm"
            aria-pressed={active}
            onClick={() => setSelected(cat)}
            className={cn(active && "bg-[#5670A3]")}
          >
            {Icon && <Icon aria-hidden="true" className="size-4" />}
            <span className="ml-1">{cat}</span>
          </Button>
        );
      })}
    </div>
  );
}

/** Shows its strategy card when "All" is selected or the card's category matches. */
export function TaxCategoryItem({ category, children }: { category: string; children: ReactNode }) {
  const { selected } = useContext(CategoryContext);
  return selected === "All" || selected === category ? <>{children}</> : null;
}
