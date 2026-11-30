"use client";

import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FlaskConical,
  Heart,
  Info,
  Loader2,
  RotateCcw,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { PrintButton } from "@/components/intimacy-assessment/print-button";
import { RadarChart } from "@/components/intimacy-assessment/radar-chart";
import { ShareButton } from "@/components/intimacy-assessment/share-button";
import { UiiaBackdrop } from "@/components/intimacy-assessment/uiia-backdrop";
import { UiiaFooter } from "@/components/intimacy-assessment/uiia-footer";
import { COMPOSITE_VALIDITY, DOMAIN_VALIDITY, type ProfileResult } from "@/lib/content/intimacy-assessment/assessment-data";
import { uiiaImages } from "@/lib/content/intimacy-assessment/images";
import { ia } from "@/lib/content/intimacy-assessment/nav";
import { RESULTS_KEY } from "@/components/intimacy-assessment/assessment/hook/use-assessment";

// Ported from the UIIA app's client/src/pages/Results.tsx (2026-12-01): same sections, copy and classes.
// The results come from this browser tab's sessionStorage ("uiia-results", the app's key, written by the
// assessment); with none, the visitor is sent to the assessment, as in the app. Nothing leaves the browser.
// Changes: the "Loading results..." text while that happens is a spinner (house rule); framer-motion ->
// tw-animate classes and a CSS grow for the meters (their width is the one inline style, a number);
// inline colors -> literal classes; RadarChart lives in radar-chart.tsx.
// Removed: the "Support This Research" donation banner (its button went to a placeholder Stripe link that
// was never set up, see about.tsx).

type DomainKey = keyof ProfileResult["scores"];

const DOMAIN_ICONS: { key: DomainKey; icon: LucideIcon; label: string; text: string }[] = [
  { key: "attachment", icon: Shield, label: "Attachment", text: "text-[#00F0FF]" },
  { key: "communication", icon: Zap, label: "Communication", text: "text-[#8B5CF6]" },
  { key: "sexual", icon: Heart, label: "Sexual", text: "text-[#FF6B5A]" },
  { key: "values", icon: Sparkles, label: "Values", text: "text-[#22D3A8]" },
  { key: "emotionalIntelligence", icon: Brain, label: "Emotional IQ", text: "text-[#F59E0B]" },
];

const noop = () => () => {};
const readStored = () => sessionStorage.getItem(RESULTS_KEY);
const readServer = (): string | null | undefined => undefined;

function parseResults(raw: string | null | undefined): ProfileResult | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ProfileResult;
  } catch {
    return null;
  }
}

function CollapsibleSection({
  title,
  icon: Icon,
  iconClass,
  children,
  defaultOpen = false,
}: {
  title: string;
  icon: LucideIcon;
  iconClass: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-lg border border-border/50">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 p-5 text-left transition-colors hover:bg-secondary/20"
      >
        <Icon aria-hidden="true" className={`size-5 shrink-0 ${iconClass}`} />
        <span className="flex-1 font-display font-semibold text-foreground">{title}</span>
        {open ? (
          <ChevronUp aria-hidden="true" className="size-4 text-muted-foreground" />
        ) : (
          <ChevronDown aria-hidden="true" className="size-4 text-muted-foreground" />
        )}
      </button>
      {open && <div className="animate-in px-5 pb-5 duration-300 fade-in">{children}</div>}
    </div>
  );
}

function ConfidenceMeter({ value, label }: { value: number; label: string }) {
  const gradient =
    value >= 85
      ? "bg-linear-to-r from-[#00F0FF] to-[#22D3A8]"
      : value >= 70
        ? "bg-linear-to-r from-[#F59E0B] to-[#22D3A8]"
        : "bg-linear-to-r from-[#FF6B5A] to-[#F59E0B]";
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 shrink-0 text-xs text-muted-foreground">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary/40">
        <div
          className={`h-full origin-left animate-[uiia-grow_1s_ease-out_0.3s_both] rounded-full ${gradient}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="w-10 text-right font-mono text-xs text-foreground">{value}%</span>
    </div>
  );
}

function BasedOn({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 flex items-center gap-2 rounded bg-secondary/20 p-2 text-xs text-muted-foreground/70">
      <FlaskConical aria-hidden="true" className="size-3 shrink-0" />
      <span>{children}</span>
    </div>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-md bg-secondary/30 p-3">
      <span className="mb-1 block font-mono text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}

function BulletList({ items, dotClass }: { items: string[]; dotClass: string }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={`${i}-${item}`} className="flex items-start gap-2 text-sm text-muted-foreground">
          <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${dotClass}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({ ruleClass, children }: { ruleClass: string; children: ReactNode }) {
  return (
    <h3 className="mb-6 flex items-center gap-3 font-display text-2xl font-bold text-foreground">
      <div className={`h-px w-8 shrink-0 ${ruleClass}`} />
      {children}
    </h3>
  );
}

export function UiiaResults() {
  const router = useRouter();
  const raw = useSyncExternalStore(noop, readStored, readServer);
  const results = useMemo(() => parseResults(raw), [raw]);

  // No (or unreadable) results in this tab: back to the assessment. `undefined` = still on the server render.
  useEffect(() => {
    if (raw !== undefined && !results) router.push(ia("/assessment"));
  }, [raw, results, router]);

  if (!results) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background" role="status">
        <Loader2 aria-hidden="true" className="size-6 animate-spin text-muted-foreground" />
        <span className="sr-only">Loading your results</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-16">
        <div className="absolute inset-0">
          <UiiaBackdrop image={uiiaImages.results} className="opacity-20" />
          <div className="absolute inset-0 bg-linear-to-b from-background/60 via-background/80 to-background" />
        </div>
        <div className="relative z-10 container">
          <div className="mb-12 animate-in text-center duration-600 fade-in fill-mode-both slide-in-from-bottom-5">
            <span className="mb-3 block font-mono text-xs tracking-[0.3em] text-uiia-cyan uppercase">Your Intimacy Map</span>
            <h1 className="mb-4 font-display text-3xl font-bold text-foreground md:text-5xl">Your Unified Intimacy Profile</h1>
            <p className="mx-auto max-w-xl text-muted-foreground">
              Below is your personalized assessment across all five domains. Each section reveals patterns, strengths, and
              growth opportunities unique to you.
            </p>
          </div>

          {/* Radar Chart */}
          <div className="mb-12 flex animate-in justify-center delay-200 duration-800 fade-in zoom-in-90 fill-mode-both">
            <RadarChart scores={results.scores} />
          </div>

          {/* Score Summary Bar */}
          <div className="mx-auto mb-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-5">
            {DOMAIN_ICONS.map((d) => (
              <div key={d.key} className="rounded-lg border border-border/30 bg-card/20 p-3 text-center">
                <d.icon aria-hidden="true" className={`mx-auto mb-1 size-5 ${d.text}`} />
                <div className={`font-mono text-xl font-bold ${d.text}`}>{results.scores[d.key]}</div>
                <div className="text-xs text-muted-foreground">{d.label}</div>
              </div>
            ))}
          </div>

          {/* Scientific Validity Badge */}
          <div className="mx-auto max-w-3xl animate-in delay-500 duration-500 fade-in fill-mode-both slide-in-from-bottom-[10px]">
            <div className="rounded-lg border border-uiia-cyan/20 bg-uiia-cyan/5 p-5">
              <div className="flex items-start gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-uiia-cyan/20 bg-uiia-cyan/10">
                  <span className="font-display text-2xl font-bold text-uiia-cyan">{results.validity.scientificGrade}</span>
                </div>
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <FlaskConical aria-hidden="true" className="size-4 text-uiia-cyan" />
                    <span className="font-display text-sm font-semibold text-foreground">Scientific Validity Score</span>
                    <span className="rounded-full bg-uiia-cyan/10 px-2 py-0.5 font-mono text-xs text-uiia-cyan">
                      {results.validity.profileReliability} Reliability
                    </span>
                  </div>
                  <div className="mb-3 space-y-1.5">
                    <ConfidenceMeter value={results.validity.overallConfidence} label="Overall" />
                    <ConfidenceMeter value={results.validity.responseConsistency} label="Consistency" />
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">{results.validity.interpretationNotes[0]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Sections */}
      <section className="container pb-12">
        <div className="mx-auto max-w-3xl space-y-4">
          <CollapsibleSection title={`Attachment: ${results.attachmentCore.type}`} icon={Shield} iconClass="text-[#00F0FF]" defaultOpen>
            <p className="mb-3 leading-relaxed text-muted-foreground">{results.attachmentCore.description}</p>
            <BasedOn>
              Based on: {DOMAIN_VALIDITY[1].primaryInstrument} | Reliability: {DOMAIN_VALIDITY[1].cronbachAlpha}
            </BasedOn>
          </CollapsibleSection>

          <CollapsibleSection title={`Communication: ${results.communicationStyle.type}`} icon={Zap} iconClass="text-[#8B5CF6]" defaultOpen>
            <p className="mb-3 leading-relaxed text-muted-foreground">{results.communicationStyle.description}</p>
            <BasedOn>
              Based on: {DOMAIN_VALIDITY[2].primaryInstrument} | {DOMAIN_VALIDITY[2].validityType}
            </BasedOn>
          </CollapsibleSection>

          <CollapsibleSection title={`Erotic Signature: ${results.eroticSignature.type}`} icon={Heart} iconClass="text-[#FF6B5A]" defaultOpen>
            <p className="mb-4 leading-relaxed text-muted-foreground">{results.eroticSignature.description}</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <Detail label="Frequency">
                <span className="text-sm text-foreground">{results.sexualBaseline.frequency}</span>
              </Detail>
              <Detail label="Initiation">
                <span className="text-sm text-foreground">{results.sexualBaseline.initiationStyle}</span>
              </Detail>
              <Detail label="Shame Level">
                <span className="text-sm text-foreground">{results.sexualBaseline.shameLevel}</span>
              </Detail>
              <Detail label="Turn-On Trigger">
                <span className="text-sm text-foreground">{results.sexualBaseline.turnOnTrigger}</span>
              </Detail>
            </div>
            <BasedOn>
              Based on: {DOMAIN_VALIDITY[3].primaryInstrument} | Reliability: {DOMAIN_VALIDITY[3].cronbachAlpha}
            </BasedOn>
          </CollapsibleSection>

          <CollapsibleSection title={`Values: ${results.valuesAlignment.structure}`} icon={Sparkles} iconClass="text-[#22D3A8]">
            <div className="space-y-3">
              <Detail label="Relationship Structure">
                <span className="text-sm text-foreground">{results.valuesAlignment.structure}</span>
              </Detail>
              <Detail label="Top Priorities">
                {results.valuesAlignment.topPriorities.length > 0 ? (
                  <ol className="list-inside list-decimal text-sm text-foreground">
                    {results.valuesAlignment.topPriorities.map((p, i) => (
                      <li key={`${i}-${p}`}>{p}</li>
                    ))}
                  </ol>
                ) : (
                  <span className="text-sm text-muted-foreground">Not specified</span>
                )}
              </Detail>
              <Detail label="Spiritual Importance">
                <span className="text-sm text-foreground">{results.valuesAlignment.spiritualImportance}</span>
              </Detail>
            </div>
            <BasedOn>
              Based on: {DOMAIN_VALIDITY[4].primaryInstrument} | Validated in {DOMAIN_VALIDITY[4].crossCulturalValidation}
            </BasedOn>
          </CollapsibleSection>

          <CollapsibleSection title={`Emotional IQ: ${results.emotionalIntelligence.type}`} icon={Brain} iconClass="text-[#F59E0B]">
            <p className="mb-3 leading-relaxed text-muted-foreground">{results.emotionalIntelligence.description}</p>
            <BasedOn>
              Based on: {DOMAIN_VALIDITY[5].primaryInstrument} | Reliability: {DOMAIN_VALIDITY[5].cronbachAlpha}
            </BasedOn>
          </CollapsibleSection>

          <CollapsibleSection title="Partnership Compatibility" icon={Users} iconClass="text-[#00F0FF]">
            <div className="space-y-6">
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-display font-medium text-foreground">
                  <Target aria-hidden="true" className="size-4 text-[#22D3A8]" />
                  You Thrive With
                </h4>
                <BulletList items={results.compatibility.thriveWith} dotClass="bg-[#22D3A8]" />
              </div>
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-display font-medium text-foreground">
                  <AlertTriangle aria-hidden="true" className="size-4 text-[#F59E0B]" />
                  You May Struggle With
                </h4>
                <BulletList items={results.compatibility.struggleWith} dotClass="bg-[#F59E0B]" />
              </div>
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-display font-medium text-foreground">
                  <AlertTriangle aria-hidden="true" className="size-4 text-[#FF6B5A]" />
                  Red Flags to Watch
                </h4>
                <BulletList items={results.compatibility.redFlags} dotClass="bg-[#FF6B5A]" />
              </div>
            </div>
          </CollapsibleSection>
        </div>
      </section>

      {/* Domain Confidence Breakdown */}
      <section className="container pb-12">
        <div className="mx-auto max-w-3xl">
          <SectionHeading ruleClass="bg-uiia-cyan">Domain Confidence Scores</SectionHeading>
          <div className="rounded-lg border border-border/50 bg-card/30 p-6">
            <div className="space-y-3">
              {DOMAIN_ICONS.map((d) => (
                <ConfidenceMeter key={d.key} value={results.validity.domainConfidences[d.key] || 75} label={d.label} />
              ))}
            </div>
            <div className="mt-4 border-t border-border/30 pt-4">
              <div className="flex items-start gap-2">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground/60" />
                <div className="space-y-1 text-xs text-muted-foreground/70">
                  {results.validity.interpretationNotes.slice(1).map((note, i) => (
                    <p key={`${i}-${note}`}>{note}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Edges */}
      <section className="container pb-12">
        <div className="mx-auto max-w-3xl">
          <SectionHeading ruleClass="bg-uiia-violet">Your Growth Edges</SectionHeading>
          <div className="space-y-4">
            {results.growthEdges.map((edge, i) => (
              <div
                key={`${i}-${edge.title}`}
                className="animate-in rounded-lg border border-border/50 bg-card/30 p-6 duration-400 fade-in fill-mode-both slide-in-from-bottom-[10px]"
                style={i ? { animationDelay: `${i * 0.1}s` } : undefined}
              >
                <h4 className="mb-2 font-display font-semibold text-foreground">{edge.title}</h4>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{edge.description}</p>
                <div className="mb-3 rounded-md border border-border/30 bg-secondary/30 p-4">
                  <span className="mb-2 block font-mono text-xs tracking-wider text-uiia-cyan uppercase">Practice: {edge.practice}</span>
                  <p className="mb-2 text-sm leading-relaxed text-foreground">{edge.practiceDescription}</p>
                  <p className="text-xs text-muted-foreground italic">{edge.whyItWorks}</p>
                </div>
                {edge.researchBacking && (
                  <div className="flex items-start gap-2 rounded border border-uiia-violet/10 bg-uiia-violet/5 p-3">
                    <BookOpen aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-uiia-violet" />
                    <p className="text-xs leading-relaxed text-muted-foreground/80">{edge.researchBacking}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="container pb-12">
        <div className="mx-auto max-w-3xl">
          <SectionHeading ruleClass="bg-uiia-coral">Recommended Resources</SectionHeading>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { title: "Start Now", items: results.resources.immediate, text: "text-[#00F0FF]" },
              { title: "This Month", items: results.resources.shortTerm, text: "text-[#8B5CF6]" },
              { title: "Long-Term", items: results.resources.longTerm, text: "text-[#FF6B5A]" },
            ].map((section) => (
              <div key={section.title} className="rounded-lg border border-border/50 bg-card/30 p-5">
                <h4 className={`mb-4 font-display text-sm font-semibold ${section.text}`}>{section.title}</h4>
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li key={`${i}-${item.text}`}>
                      <p className="text-sm font-medium text-foreground">{item.text}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How This Gets Better */}
      <section className="container pb-12">
        <div className="mx-auto max-w-3xl">
          <SectionHeading ruleClass="bg-uiia-phosphor">
            <TrendingUp aria-hidden="true" className="size-5 shrink-0 text-uiia-phosphor" />
            How This Assessment Improves Over Time
          </SectionHeading>
          <div className="rounded-lg border border-border/50 bg-card/30 p-6">
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
              The UIIA is a living instrument. Like the research it&apos;s built on, it evolves with new data, new
              participants, and new scientific findings. Here&apos;s the roadmap:
            </p>
            <div className="space-y-4">
              {COMPOSITE_VALIDITY.futureImprovements.map((item, i) => (
                <div key={item.version} className="flex items-start gap-4">
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex size-8 items-center justify-center rounded-full border border-uiia-cyan/30 bg-uiia-cyan/5">
                      <span className="font-mono text-xs font-bold text-uiia-cyan">{item.version}</span>
                    </div>
                    {i < COMPOSITE_VALIDITY.futureImprovements.length - 1 && <div className="mt-1 h-6 w-px bg-border/30" />}
                  </div>
                  <div className="pt-1">
                    <span className="font-mono text-xs text-muted-foreground/60">{item.date}</span>
                    <p className="text-sm text-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scientific Foundation Summary */}
      <section className="container pb-12">
        <div className="mx-auto max-w-3xl">
          <SectionHeading ruleClass="bg-uiia-cyan">
            <Award aria-hidden="true" className="size-5 shrink-0 text-uiia-cyan" />
            Scientific Foundation
          </SectionHeading>
          <div className="rounded-lg border border-uiia-cyan/20 bg-uiia-cyan/5 p-6">
            <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-uiia-cyan">40+</div>
                <div className="text-xs text-muted-foreground">Years of Research</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-uiia-violet">500K+</div>
                <div className="text-xs text-muted-foreground">Study Participants</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-uiia-coral">82</div>
                <div className="text-xs text-muted-foreground">Countries Validated</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-uiia-phosphor">500+</div>
                <div className="text-xs text-muted-foreground">Peer-Reviewed Papers</div>
              </div>
            </div>
            <div className="mb-4 space-y-2">
              <p className="text-xs leading-relaxed text-muted-foreground/70">
                <strong className="text-muted-foreground">Limitations:</strong> {COMPOSITE_VALIDITY.limitations[0]}{" "}
                {COMPOSITE_VALIDITY.limitations[3]}
              </p>
            </div>
            <Link href={ia("/about")} className="inline-flex items-center gap-2 text-sm text-uiia-cyan hover:underline">
              Read the full scientific methodology
              <ExternalLink aria-hidden="true" className="size-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Actions */}
      <section className="container pb-24">
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <PrintButton />
            <ShareButton />
          </div>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href={ia("/assessment")}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-6 py-3 font-display font-medium text-foreground transition-all hover:border-uiia-cyan hover:text-uiia-cyan"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Retake Assessment
            </Link>
            <Link
              href={ia("/personas")}
              className="glow-cyan inline-flex items-center justify-center gap-2 rounded-md bg-uiia-cyan px-6 py-3 font-display font-semibold text-background transition-all hover:bg-[oklch(0.88_0.15_192)]"
            >
              Compare with Example Profiles
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <UiiaFooter variant="standard" />
    </div>
  );
}
