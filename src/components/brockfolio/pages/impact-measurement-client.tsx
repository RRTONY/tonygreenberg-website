"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Impact Measurement's one piece of state: which framework card is open (one at a time; clicking
// the open one closes it). Card headers and details are rendered on the server and passed in as
// children; this file only knows framework ids.

type Ctx = { selected: string | null; toggle: (id: string) => void };
const SelectedContext = createContext<Ctx>({ selected: null, toggle: () => {} });

export function FrameworkSelectProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<string | null>(null);
  const toggle = (id: string) => setSelected((prev) => (prev === id ? null : id));
  return <SelectedContext.Provider value={{ selected, toggle }}>{children}</SelectedContext.Provider>;
}

export function FrameworkCard({ id, header, children }: { id: string; header: ReactNode; children: ReactNode }) {
  const { selected, toggle } = useContext(SelectedContext);
  const isSelected = selected === id;
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-card/50 backdrop-blur-sm transition-all duration-300",
        isSelected ? "border-cyan-500/50 shadow-lg shadow-cyan-500/10" : "border-border/50 hover:border-border",
      )}
    >
      <button
        type="button"
        aria-expanded={isSelected}
        onClick={() => toggle(id)}
        className="block w-full cursor-pointer text-left transition-colors hover:border-cyan-500/30"
      >
        {header}
      </button>
      {isSelected && <div className="animate-in space-y-4 p-6 duration-300 fade-in slide-in-from-top-2">{children}</div>}
    </div>
  );
}
