"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { TabsTrigger } from "../ui-client";

// The Reputation page's one piece of state: which platform the "All" press list is filtered to
// (set by clicking a row of the platform table, cleared by the "All" tab). The rows and press cards
// are rendered on the server and passed in as children; these components only carry platform keys.

type Ctx = { selected: string; setSelected: (p: string) => void };
const PlatformContext = createContext<Ctx>({ selected: "all", setSelected: () => {} });

export function PlatformFilterProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState("all");
  return <PlatformContext.Provider value={{ selected, setSelected }}>{children}</PlatformContext.Provider>;
}

/** A platform table row; clicking it filters the "All" list to that platform. */
export function PlatformRow({ platform, className, children }: { platform: string; className?: string; children: ReactNode }) {
  const { setSelected } = useContext(PlatformContext);
  return (
    <tr className={className} onClick={() => setSelected(platform)}>
      {children}
    </tr>
  );
}

/** Shows its press card only when no platform is selected or it matches the selection. */
export function PlatformFilterItem({ platform, children }: { platform: string; children: ReactNode }) {
  const { selected } = useContext(PlatformContext);
  return selected === "all" || selected === platform ? <>{children}</> : null;
}

/** The "All" tab, which also clears the platform filter (as in the app). */
export function AllTabTrigger({ className, children }: { className?: string; children: ReactNode }) {
  const { setSelected } = useContext(PlatformContext);
  return (
    <TabsTrigger value="all" className={className} onClick={() => setSelected("all")}>
      {children}
    </TabsTrigger>
  );
}
