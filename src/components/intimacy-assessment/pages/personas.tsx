"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Brain, ChevronRight, Heart, Shield, Sparkles, Zap } from "lucide-react";
import { UiiaBackdrop } from "@/components/intimacy-assessment/uiia-backdrop";
import { UiiaFooter } from "@/components/intimacy-assessment/uiia-footer";
import { uiiaImages } from "@/lib/content/intimacy-assessment/images";
import { ia } from "@/lib/content/intimacy-assessment/nav";
import { signal } from "@/lib/content/intimacy-assessment/palette";
import { personaInitials, personas, type PersonaData } from "@/lib/content/intimacy-assessment/personas";

// Ported from the UIIA app's client/src/pages/Personas.tsx ("Example Profiles", 2026-12-01): same layout,
// copy and classes; the persona data moved to src/lib/content/intimacy-assessment/personas.ts.
// Changes: framer-motion -> tw-animate (the detail panel fades up on each switch, score bars grow in);
// inline colors -> palette.ts classes; the score bars' width is the one inline style (a number).
// Fixed: the app had a /personas/:id route but ignored the id (every link showed Sarah). Here
// /intimacy-assessment/personas/<id> opens that persona (`initialId`).
// Removed: the compact "Support the research" donation line (DonationBanner variant="compact"); its link
// went to a placeholder Stripe URL that was never set up (see about.tsx), so it was a dead link on live.

function ScoreBar({ value, barClass, textClass, label }: { value: number; barClass: string; textClass: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 shrink-0 font-mono text-xs text-muted-foreground">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary/50">
        <div
          className={`h-full origin-left animate-[uiia-grow_0.8s_ease-out_0.2s_both] rounded-full ${barClass}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className={`w-8 text-right font-mono text-xs ${textClass}`}>{value}</span>
    </div>
  );
}

function PersonaCard({ persona, isActive, onClick }: { persona: PersonaData; isActive: boolean; onClick: () => void }) {
  const c = signal(persona.color);
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={
        isActive
          ? `w-full rounded-lg border p-5 text-left transition-all duration-300 ${c.activeCard}`
          : "w-full rounded-lg border border-border bg-card/30 p-5 text-left transition-all duration-300"
      }
    >
      <div className="flex items-start gap-4">
        <div className={`flex size-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold ${c.avatar}`}>
          {personaInitials(persona.name)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display font-semibold text-foreground">{persona.name}</h3>
          <p className="text-xs text-muted-foreground">
            {persona.age}, {persona.title}
          </p>
          <p className={`mt-1 truncate text-xs ${c.text}`}>{persona.tagline}</p>
        </div>
        <ChevronRight
          aria-hidden="true"
          className={isActive ? `size-4 shrink-0 rotate-90 transition-transform ${c.text}` : "size-4 shrink-0 transition-transform"}
        />
      </div>
    </button>
  );
}

const DOMAIN_CARD = "rounded-lg border border-border/30 bg-card/20 p-5";

export function UiiaPersonas({ initialId = "sarah" }: { initialId?: string }) {
  const [activePersona, setActivePersona] = useState<string>(initialId);
  const persona = personas.find((p) => p.id === activePersona) || personas[0];

  const domains = [
    { icon: Shield, color: "#00F0FF", label: "Attachment", type: persona.attachment.type, desc: persona.attachment.description },
    { icon: Zap, color: "#8B5CF6", label: "Communication", type: persona.communication.type, desc: persona.communication.description },
    { icon: Heart, color: "#FF6B5A", label: "Erotic Signature", type: persona.erotic.type, desc: persona.erotic.description },
    { icon: Brain, color: "#F59E0B", label: "Emotional IQ", type: persona.ei.type, desc: persona.ei.description },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-12">
        <div className="absolute inset-0">
          <UiiaBackdrop image={uiiaImages.personas} className="opacity-15" />
          <div className="absolute inset-0 bg-linear-to-b from-background/50 to-background" />
        </div>
        <div className="relative z-10 container">
          <span className="mb-3 block font-mono text-xs tracking-[0.3em] text-uiia-coral uppercase">Example Profiles</span>
          <h1 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">See what your results look like</h1>
          <p className="max-w-2xl text-muted-foreground">
            Explore three complete assessment profiles for diverse personas. Each demonstrates the depth of insight the
            UIIA provides across all five domains.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="container pb-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Persona Selector */}
          <div className="space-y-3 lg:col-span-4">
            {personas.map((p) => (
              <PersonaCard key={p.id} persona={p} isActive={activePersona === p.id} onClick={() => setActivePersona(p.id)} />
            ))}

            <div className="mt-6 rounded-lg border border-border/30 bg-card/20 p-4">
              <p className="text-xs leading-relaxed text-muted-foreground">
                These are fictional personas created to demonstrate assessment output. Your actual results will be unique
                to your responses.
              </p>
            </div>
          </div>

          {/* Persona Detail */}
          <div className="lg:col-span-8">
            <div key={persona.id} className="animate-in space-y-6 duration-300 fade-in slide-in-from-bottom-[10px]">
              {/* Header */}
              <div className="rounded-lg border border-border/50 bg-card/30 p-6">
                <div className="mb-4 flex items-center gap-4">
                  <div
                    className={`flex size-16 shrink-0 items-center justify-center rounded-full font-display text-2xl font-bold ${signal(persona.color).avatar}`}
                  >
                    {personaInitials(persona.name)}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-foreground">{persona.name}</h2>
                    <p className="text-sm text-muted-foreground">
                      {persona.age}, {persona.title}
                    </p>
                    <p className={`mt-1 text-xs ${signal(persona.color).text}`}>{persona.tagline}</p>
                  </div>
                </div>

                {/* Score Bars */}
                <div className="mt-6 space-y-2">
                  <ScoreBar value={persona.scores.attachment} barClass="bg-[#00F0FF]" textClass="text-[#00F0FF]" label="Attachment" />
                  <ScoreBar value={persona.scores.communication} barClass="bg-[#8B5CF6]" textClass="text-[#8B5CF6]" label="Communication" />
                  <ScoreBar value={persona.scores.sexual} barClass="bg-[#FF6B5A]" textClass="text-[#FF6B5A]" label="Sexual" />
                  <ScoreBar value={persona.scores.values} barClass="bg-[#22D3A8]" textClass="text-[#22D3A8]" label="Values" />
                  <ScoreBar
                    value={persona.scores.emotionalIntelligence}
                    barClass="bg-[#F59E0B]"
                    textClass="text-[#F59E0B]"
                    label="Emotional IQ"
                  />
                </div>
              </div>

              {/* Domain Details */}
              <div className="grid grid-cols-1 gap-4">
                {domains.map((domain) => {
                  const c = signal(domain.color);
                  return (
                    <div key={domain.label} className={DOMAIN_CARD}>
                      <div className="mb-2 flex items-center gap-2">
                        <domain.icon aria-hidden="true" className={`size-4 ${c.text}`} />
                        <span className={`font-mono text-xs tracking-wider uppercase ${c.text}`}>{domain.label}</span>
                      </div>
                      <h4 className="mb-2 font-display font-semibold text-foreground">{domain.type}</h4>
                      <p className="text-sm leading-relaxed text-muted-foreground">{domain.desc}</p>
                    </div>
                  );
                })}
              </div>

              {/* Sexual Baseline */}
              <div className={DOMAIN_CARD}>
                <div className="mb-4 flex items-center gap-2">
                  <Heart aria-hidden="true" className="size-4 text-[#FF6B5A]" />
                  <span className="font-mono text-xs tracking-wider text-[#FF6B5A] uppercase">Sexual Baseline</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["Frequency", persona.sexual.frequency],
                    ["Initiation", persona.sexual.initiation],
                    ["Shame Level", persona.sexual.shame],
                    ["Turn-On Trigger", persona.sexual.trigger],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-md bg-secondary/30 p-3">
                      <span className="mb-1 block text-xs text-muted-foreground">{label}</span>
                      <span className="text-sm text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Values */}
              <div className={DOMAIN_CARD}>
                <div className="mb-4 flex items-center gap-2">
                  <Sparkles aria-hidden="true" className="size-4 text-[#22D3A8]" />
                  <span className="font-mono text-xs tracking-wider text-[#22D3A8] uppercase">Values &amp; Structure</span>
                </div>
                <div className="space-y-2">
                  {[
                    ["Structure", persona.values.structure],
                    ["Top Priorities", persona.values.priorities.join(", ")],
                    ["Spiritual", persona.values.spiritual],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-start gap-2">
                      <span className="w-28 shrink-0 text-xs text-muted-foreground">{label}</span>
                      <span className="text-sm text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compatibility */}
              <div className={DOMAIN_CARD}>
                <h4 className="mb-4 font-display font-semibold text-foreground">Compatibility Highlights</h4>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <span className="mb-2 block font-mono text-xs tracking-wider text-[#22D3A8] uppercase">Thrives With</span>
                    <ul className="space-y-1.5">
                      {persona.thriveWith.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-[#22D3A8]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="mb-2 block font-mono text-xs tracking-wider text-[#FF6B5A] uppercase">Red Flags</span>
                    <ul className="space-y-1.5">
                      {persona.redFlags.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-[#FF6B5A]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Growth Edges */}
              <div className={DOMAIN_CARD}>
                <h4 className="mb-4 font-display font-semibold text-foreground">Growth Edges</h4>
                <div className="space-y-4">
                  {persona.growthEdges.map((edge) => (
                    <div key={edge.title} className="rounded-md border border-border/20 bg-secondary/20 p-4">
                      <h5 className="mb-1 font-display text-sm font-medium text-foreground">{edge.title}</h5>
                      <span className="mb-2 block font-mono text-xs text-uiia-cyan">Practice: {edge.practice}</span>
                      <p className="text-xs leading-relaxed text-muted-foreground">{edge.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h3 className="mb-3 font-display text-2xl font-bold text-foreground">Ready to discover your own profile?</h3>
          <p className="mb-6 text-sm text-muted-foreground/60">
            Preview the first 3 questions free. Full assessment &amp; personalized profile: $20.
          </p>
          <Link
            href={ia("/assessment")}
            className="group glow-cyan inline-flex items-center gap-2 rounded-md bg-uiia-cyan px-8 py-4 font-display font-semibold text-background transition-all duration-300 hover:bg-[oklch(0.88_0.15_192)]"
          >
            Start Free Preview
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <UiiaFooter variant="personas" />
    </div>
  );
}
