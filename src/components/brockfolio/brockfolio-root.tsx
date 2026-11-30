"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ClipboardList, Zap } from "lucide-react";
import { useLocalStore } from "@/components/soulsmoke/hooks/use-local-store";
import { brockfolioFontVariables } from "@/lib/fonts/brockfolio-fonts";
import { BrockfolioPortalContext } from "./ui-client";

// The section wrapper for /brockfolio (scopes brockfolio.css, sets the fonts) plus three pieces of
// the Manus app's App.tsx shell that hold no portfolio data:
// - DesignModeContext: "cutting-edge" (default) or "minimal" (the Craigslist-style view), kept in
//   localStorage under the app's own key "brockfolio-design-mode"; the app put a class on <body>,
//   here it is data-design on the wrapper.
// - ContentProtection (watermarkText "BROCKFOLIO CONFIDENTIAL"): right-click, save/view-source/
//   devtools/print shortcuts and image dragging blocked, the faint watermark overlay. A deterrent
//   only, as the app's own comment said; the real protection is the server-side gate.
// - DesignModeToggle (bottom-right button): only inside the signed-in area, as in the app (it sat
//   inside PasswordGate). The app's ⚡ / 📋 emoji are lucide icons here (CONTRIBUTING rule 18).

export type DesignMode = "cutting-edge" | "minimal";
const DESIGN_KEY = "brockfolio-design-mode";
const DEFAULT_MODE: DesignMode = "cutting-edge";
const WATERMARK = "BROCKFOLIO CONFIDENTIAL";
const WATERMARK_ITEMS = Array.from({ length: 50 }, (_, i) => i);

export function useDesignMode() {
  const [designMode, setDesignMode] = useLocalStore<DesignMode>(DESIGN_KEY, DEFAULT_MODE);
  return {
    designMode,
    setDesignMode,
    toggleDesignMode: () => setDesignMode((prev) => (prev === "cutting-edge" ? "minimal" : "cutting-edge")),
    isMinimal: designMode === "minimal",
  };
}

export function BrockfolioRoot({ children }: { children: ReactNode }) {
  const { designMode } = useDesignMode();
  const [portal, setPortal] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) return;
      e.preventDefault();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (
        e.key === "F12" ||
        e.key === "PrintScreen" ||
        (mod && (e.key === "s" || e.key === "u" || e.key === "p")) ||
        (mod && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C"))
      ) {
        e.preventDefault();
      }
    };
    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "IMG" || target.tagName === "A") e.preventDefault();
    };
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("dragstart", onDragStart);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return (
    <div ref={setPortal} data-design={designMode} className={`brockfolio-root relative ${brockfolioFontVariables}`}>
      <div className="pointer-events-none fixed inset-0 z-9999 overflow-hidden opacity-[0.015]" aria-hidden="true">
        <div className="flex origin-center scale-150 -rotate-45 flex-wrap gap-32 p-16">
          {WATERMARK_ITEMS.map((i) => (
            <span key={i} className="text-lg font-bold tracking-[0.3em] whitespace-nowrap text-white select-none">
              {WATERMARK}
            </span>
          ))}
        </div>
      </div>
      <BrockfolioPortalContext.Provider value={portal}>{children}</BrockfolioPortalContext.Provider>
    </div>
  );
}

export function DesignModeToggle() {
  const { toggleDesignMode, isMinimal } = useDesignMode();
  return (
    <button
      type="button"
      onClick={toggleDesignMode}
      className="design-mode-toggle"
      title={`Switch to ${isMinimal ? "cutting-edge" : "minimal"} mode`}
    >
      {isMinimal ? <Zap aria-hidden="true" className="size-3.5" /> : <ClipboardList aria-hidden="true" className="size-3.5" />}
      {isMinimal ? "Cutting-Edge View" : "Minimal View"}
    </button>
  );
}
