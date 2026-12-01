"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Lock, Settings, Unlock } from "lucide-react";
import type { PrivacySettings } from "@/lib/content/brockfolio/public-data";
import { Button, Label } from "../ui";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, Switch } from "../ui-client";

// The Public View's browser part: the lock button that shows the "Visibility" settings, the switches
// that hide or show each section, and the app's copy blocking. Every section arrives already rendered
// by the server (as `sections`), so this file holds no portfolio data. The settings were local to the
// page in the app too (nothing saved).

export type PublicSectionKey =
  | "showImpactMetrics"
  | "showGeographicMap"
  | "showInvestmentTypes"
  | "showMissionStatement"
  | "showESGRatings"
  | "showContactForm";

/** "showImpactMetrics" → "Impact Metrics" (the app's label, shown capitalized). */
export function privacyLabel(key: string): string {
  return key.replace(/([A-Z])/g, " $1").replace("show ", "");
}

const ORDER: PublicSectionKey[] = [
  "showImpactMetrics",
  "showGeographicMap",
  "showInvestmentTypes",
  "showMissionStatement",
  "showESGRatings",
  "showContactForm",
];

export function PublicPrivacyShell({
  brand,
  initial,
  hero,
  sections,
  footer,
}: {
  brand: string;
  initial: PrivacySettings;
  hero: ReactNode;
  sections: Record<PublicSectionKey, ReactNode>;
  footer: ReactNode;
}) {
  const [privacy, setPrivacy] = useState<PrivacySettings>(initial);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const prevent = (e: Event) => e.preventDefault();
    document.addEventListener("copy", prevent);
    document.addEventListener("contextmenu", prevent);
    return () => {
      document.removeEventListener("copy", prevent);
      document.removeEventListener("contextmenu", prevent);
    };
  }, []);

  const toggle = (key: keyof PrivacySettings) => setPrivacy((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="min-h-screen bg-[#faf9f7] select-none">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
          <div className="flex animate-in items-center gap-2 duration-1000 fade-in">
            <span className="text-sm font-medium tracking-[0.2em] text-white">{brand}</span>
          </div>
          <div className="flex items-center gap-4">
            {isAdmin && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-white hover:text-white/70" aria-label="Visibility settings">
                    <Settings aria-hidden="true" className="size-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="border-stone-200 bg-stone-50">
                  <DialogHeader>
                    <DialogTitle className="font-light tracking-wide">Visibility</DialogTitle>
                    <DialogDescription className="text-stone-500">Control what the world sees</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    {Object.entries(privacy).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <Label htmlFor={`bf-privacy-${key}`} className="text-sm font-light text-stone-600 capitalize">
                          {privacyLabel(key)}
                        </Label>
                        <Switch
                          id={`bf-privacy-${key}`}
                          checked={value}
                          onCheckedChange={() => toggle(key as keyof PrivacySettings)}
                        />
                      </div>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAdmin(!isAdmin)}
              className="text-white hover:text-white/70"
              aria-label={isAdmin ? "Hide settings" : "Show settings"}
              aria-pressed={isAdmin}
            >
              {isAdmin ? <Unlock aria-hidden="true" className="size-4" /> : <Lock aria-hidden="true" className="size-4" />}
            </Button>
          </div>
        </div>
      </header>

      {hero}
      {ORDER.map((key) => (privacy[key] ? <div key={key}>{sections[key]}</div> : null))}
      {footer}
    </div>
  );
}
