"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// The Methodology page's open/close pieces. Their titles and bodies are rendered on the server and
// arrive as props, so no portfolio data is written into this browser file.

/** The app's CollapsibleSection: a bordered box whose body toggles under its title bar. */
export function CollapsibleSection({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 bg-muted/30 p-4 text-left transition-colors hover:bg-muted/50"
      >
        <span className="font-semibold text-foreground">{title}</span>
        {isOpen ? (
          <ChevronUp aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        ) : (
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        )}
      </button>
      {isOpen && <div className="border-t border-border p-4">{children}</div>}
    </div>
  );
}

type GroupState = { openId: string | null; toggle: (id: string) => void };
const ExpandContext = createContext<GroupState>({ openId: null, toggle: () => {} });

/** One-open-at-a-time list (the UHNW frameworks tab's expandedId). */
export function ExpandGroup({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));
  return <ExpandContext.Provider value={{ openId, toggle }}>{children}</ExpandContext.Provider>;
}

/** A card whose header button opens `body` below it; opening one closes the others in its group. */
export function ExpandItem({ id, header, body, className }: { id: string; header: ReactNode; body: ReactNode; className?: string }) {
  const { openId, toggle } = useContext(ExpandContext);
  const open = openId === id;
  return (
    <div className={className}>
      <button type="button" onClick={() => toggle(id)} aria-expanded={open} className="w-full p-6 text-left transition-colors hover:bg-muted/20">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">{header}</div>
          <div className="ml-4">
            {open ? (
              <ChevronUp aria-hidden="true" className="size-5 text-muted-foreground" />
            ) : (
              <ChevronDown aria-hidden="true" className="size-5 text-muted-foreground" />
            )}
          </div>
        </div>
      </button>
      {open && (
        <div className="animate-in space-y-4 border-t border-border px-6 pt-4 pb-6 duration-300 fade-in slide-in-from-top-2">{body}</div>
      )}
    </div>
  );
}
