import Link from "next/link";
import { ArrowRight, Brain, Clock, Heart, Shield, Sparkles, Zap, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/liquidsun/motion";
import { ParticleField } from "@/components/intimacy-assessment/particle-field";
import { UiiaBackdrop } from "@/components/intimacy-assessment/uiia-backdrop";
import { UiiaFooter } from "@/components/intimacy-assessment/uiia-footer";
import { uiiaImages } from "@/lib/content/intimacy-assessment/images";
import { ia } from "@/lib/content/intimacy-assessment/nav";
import { signal, type SignalHex } from "@/lib/content/intimacy-assessment/palette";

// Ported from the UIIA app's client/src/pages/Home.tsx (2026-12-01): same sections, copy and classes.
// Mechanical changes only (docs/ai/project_soulsmoke_port.md "How to port a page"): wouter -> next/link,
// framer-motion -> tw-animate classes and <Reveal> (same distances, durations and staggers), inline hex
// colors -> the literal classes in palette.ts, the signal colors -> the uiia-* tokens. The hero and
// personas pictures are gone from Manus (images.ts), so those sections show their gradients, as live does.
// The "$20" and "Start Free Preview" wording is the app's own; the assessment itself is free here as it is
// on live (no payment step), see the port notes. The H1 has a space before each line break so its text
// reads "invisible architecture", not "invisiblearchitecture" (search engines, screen readers, link previews).

const HERO_ENTER = "animate-in fade-in slide-in-from-bottom-[30px] duration-700 fill-mode-both";
const HEADING_ENTER = "animate-in fade-in slide-in-from-bottom-5 duration-600 fill-mode-both";
const CARD_ENTER = "animate-in fade-in slide-in-from-bottom-5 duration-500 fill-mode-both";

const domains: { icon: LucideIcon; label: string; color: SignalHex; desc: string }[] = [
  { icon: Shield, label: "Attachment", color: "#00F0FF", desc: "Your foundational bonding pattern" },
  { icon: Zap, label: "Communication", color: "#8B5CF6", desc: "How you navigate conflict & connection" },
  { icon: Heart, label: "Erotic Alignment", color: "#FF6B5A", desc: "Your sexual blueprint & desire style" },
  { icon: Sparkles, label: "Values", color: "#22D3A8", desc: "Life structure & priority alignment" },
  { icon: Brain, label: "Emotional IQ", color: "#F59E0B", desc: "Awareness & regulation capacity" },
];

const steps: { step: string; title: string; desc: string; color: SignalHex }[] = [
  {
    step: "01",
    title: "Answer 15 Questions",
    desc: "Thoughtfully respond to questions spanning attachment, communication, sexuality, values, and emotional intelligence. No right or wrong answers — only honest ones.",
    color: "#00F0FF",
  },
  {
    step: "02",
    title: "Receive Your Map",
    desc: "Our scoring engine synthesizes your responses into an integrated profile revealing patterns you may never have seen before. Each domain illuminates a different terrain of your intimacy landscape.",
    color: "#8B5CF6",
  },
  {
    step: "03",
    title: "Chart Your Growth",
    desc: "Get personalized growth edges with specific practices, compatibility insights, and curated resources. Know exactly where to invest your energy for maximum transformation.",
    color: "#FF6B5A",
  },
];

const comparisons = [
  { name: "UIIA (This Framework)", cost: "$20", time: "10 min", coverage: "5 research-backed domains", score: "100/100", highlight: true },
  { name: "PREPARE/ENRICH", cost: "$35", time: "45 min", coverage: "Couples only", score: "65/100", highlight: false },
  { name: "Gottman Assessment", cost: "$29", time: "30 min", coverage: "Relationship health", score: "70/100", highlight: false },
  { name: "BDSM Test", cost: "Free", time: "15 min", coverage: "Kinks only", score: "45/100", highlight: false },
  { name: "Love Languages Quiz", cost: "Free", time: "10 min", coverage: "1 dimension", score: "30/100", highlight: false },
  { name: "Professional Sexologist", cost: "$250-500", time: "90 min", coverage: "Deep but costly", score: "60/100", highlight: false },
];

const researchers = [
  { name: "Dr. John Gottman", field: "40 years of couples research" },
  { name: "Dr. Sue Johnson", field: "Emotionally Focused Therapy" },
  { name: "Esther Perel", field: "Intimacy/desire paradox" },
  { name: "Kinsey Institute", field: "Sexual research" },
  { name: "Bowlby & Ainsworth", field: "Attachment science" },
  { name: "Dr. Gary Chapman", field: "Love languages" },
  { name: "Dr. Helen Fisher", field: "Neurochemistry of love" },
  { name: "BDSM Community", field: "Consent frameworks" },
];

const TH = "px-4 py-3 text-left font-mono text-xs tracking-wider text-muted-foreground uppercase";

export function UiiaHome() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ═══ HERO ═══ */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0">
          <UiiaBackdrop image={uiiaImages.hero} className="opacity-40" priority />
          <div className="absolute inset-0 bg-linear-to-b from-background/60 via-background/40 to-background" />
        </div>
        <ParticleField count={35} />

        <div className="relative z-10 container pt-24 pb-16">
          <div className="max-w-3xl">
            <div className={`mb-6 flex items-center gap-2 ${HERO_ENTER}`}>
              <span className="inline-block h-px w-8 bg-uiia-cyan" />
              <span className="font-mono text-xs tracking-[0.3em] text-uiia-cyan uppercase">10-Minute Scientific Framework</span>
            </div>

            <h1
              className={`mb-6 font-display text-4xl leading-[1.05] font-bold tracking-tight delay-120 sm:text-5xl md:text-6xl lg:text-7xl ${HERO_ENTER}`}
            >
              <span className="text-foreground">Map the </span>
              <span className="text-uiia-cyan">invisible</span>{" "}
              <br />
              <span className="text-foreground">architecture of </span>
              <span className="text-uiia-coral">your</span>{" "}
              <br />
              <span className="text-uiia-violet">intimacy</span>
            </h1>

            <p className={`mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground delay-240 md:text-xl ${HERO_ENTER}`}>
              The Unified Intimacy Intelligence Assessment synthesizes 40+ years of relationship research into a single
              assessment that reveals your attachment patterns, sexual blueprint, communication style, and partnership
              compatibility.
            </p>

            <div className={`flex flex-col gap-4 delay-360 sm:flex-row ${HERO_ENTER}`}>
              <Link
                href={ia("/assessment")}
                className="group glow-cyan inline-flex items-center justify-center gap-2 rounded-md bg-uiia-cyan px-8 py-4 font-display text-base font-semibold text-background transition-all duration-300 hover:bg-[oklch(0.88_0.15_192)]"
              >
                Start Free Preview
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={ia("/personas")}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-8 py-4 font-display text-base font-medium text-foreground transition-all duration-300 hover:border-uiia-violet hover:text-uiia-violet"
              >
                See Example Profiles
              </Link>
            </div>

            <div className={`mt-10 flex items-center gap-6 text-sm text-muted-foreground delay-480 ${HERO_ENTER}`}>
              <span className="flex items-center gap-2">
                <Clock aria-hidden="true" className="size-4 text-uiia-cyan" />
                10 minutes
              </span>
              <span className="flex items-center gap-2">
                <Shield aria-hidden="true" className="size-4 text-uiia-phosphor" />
                15 questions
              </span>
              <span className="flex items-center gap-2">
                <Brain aria-hidden="true" className="size-4 text-uiia-violet" />
                5 domains
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DOMAINS ═══ */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-linear-to-b from-background via-[oklch(0.15_0.03_265)] to-background" />
        <div className="relative z-10 container">
          <Reveal className="mb-16" enter={HEADING_ENTER}>
            <span className="mb-3 block font-mono text-xs tracking-[0.3em] text-uiia-violet uppercase">What We Measure</span>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">Five domains. One integrated map.</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {domains.map((d, i) => {
              const c = signal(d.color);
              return (
                <Reveal
                  key={d.label}
                  margin="0px"
                  delay={i * 0.1}
                  enter={CARD_ENTER}
                  className="group relative rounded-lg border border-border bg-card/50 p-6 backdrop-blur-sm transition-all duration-500"
                >
                  <div className={`absolute inset-0 rounded-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${c.glow}`} />
                  <div className="relative z-10">
                    <d.icon aria-hidden="true" className={`mb-4 size-6 ${c.text}`} />
                    <h3 className="mb-1 font-display font-semibold text-foreground">{d.label}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="relative py-24">
        <div className="container">
          <Reveal className="mb-16" enter={HEADING_ENTER}>
            <span className="mb-3 block font-mono text-xs tracking-[0.3em] text-uiia-coral uppercase">The Process</span>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">Three steps to self-knowledge</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((item, i) => {
              const c = signal(item.color);
              return (
                <Reveal key={item.step} margin="0px" delay={i * 0.15} enter={CARD_ENTER} className="relative">
                  <span className={`absolute -top-4 -left-2 font-mono text-6xl font-bold opacity-15 ${c.text}`}>{item.step}</span>
                  <div className="relative pt-10">
                    <div className={`mb-4 h-px w-12 ${c.bg}`} />
                    <h3 className="mb-3 font-display text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ COMPARISON TABLE ═══ */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-linear-to-b from-background via-[oklch(0.15_0.03_265)] to-background" />
        <div className="relative z-10 container">
          <Reveal className="mb-12" enter={HEADING_ENTER}>
            <span className="mb-3 block font-mono text-xs tracking-[0.3em] text-uiia-phosphor uppercase">Value Proposition</span>
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">
              Replaces $300-800 in professional evaluations
            </h2>
            <p className="max-w-2xl text-muted-foreground">
              This 10-minute assessment provides integrated insights across dimensions that are typically siloed across
              multiple expensive tools.
            </p>
          </Reveal>

          <Reveal margin="0px" delay={0.2} enter={HEADING_ENTER} className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className={TH}>Assessment</th>
                  <th className={TH}>Cost</th>
                  <th className={TH}>Time</th>
                  <th className={`hidden sm:table-cell ${TH}`}>Coverage</th>
                  <th className={TH}>Score</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row) =>
                  row.highlight ? (
                    <tr key={row.name} className="border-b border-border/50 bg-[oklch(0.82_0.15_192/0.05)] transition-colors">
                      <td className="px-4 py-3 font-medium text-uiia-cyan">{row.name}</td>
                      <td className="px-4 py-3 font-semibold text-uiia-cyan">{row.cost}</td>
                      <td className="px-4 py-3 font-semibold text-uiia-cyan">{row.time}</td>
                      <td className="hidden px-4 py-3 font-semibold text-uiia-cyan sm:table-cell">{row.coverage}</td>
                      <td className="px-4 py-3 font-mono font-bold text-uiia-cyan">{row.score}</td>
                    </tr>
                  ) : (
                    <tr key={row.name} className="border-b border-border/50 transition-colors hover:bg-secondary/30">
                      <td className="px-4 py-3 font-medium text-foreground">{row.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.cost}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.time}</td>
                      <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{row.coverage}</td>
                      <td className="px-4 py-3 font-mono text-muted-foreground">{row.score}</td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* ═══ RESEARCH BASIS ═══ */}
      <section className="relative py-24">
        <div className="container">
          <Reveal className="mb-12" enter={HEADING_ENTER}>
            <span className="mb-3 block font-mono text-xs tracking-[0.3em] text-uiia-amber uppercase">Research Foundation</span>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">Built on decades of science</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {researchers.map((r, i) => (
              <Reveal
                key={r.name}
                margin="0px"
                delay={i * 0.05}
                enter="animate-in fade-in slide-in-from-bottom-[10px] duration-400 fill-mode-both"
                className="rounded-md border border-border/50 bg-card/30 p-4"
              >
                <p className="font-display text-sm font-medium text-foreground">{r.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{r.field}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EXAMPLE PROFILES PREVIEW ═══ */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0">
          <UiiaBackdrop image={uiiaImages.personas} className="opacity-20" />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-background" />
        </div>
        <div className="relative z-10 container">
          <div className="max-w-2xl">
            <span className="mb-3 block font-mono text-xs tracking-[0.3em] text-uiia-coral uppercase">See It In Action</span>
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">Three complete profiles</h2>
            <p className="mb-8 leading-relaxed text-muted-foreground">
              Explore full assessment results for three diverse personas — an anxious-preoccupied marketing director, an
              avoidant software architect, and a secure nonprofit leader. See exactly what your profile will reveal.
            </p>
            <Link
              href={ia("/personas")}
              className="group inline-flex items-center gap-2 rounded-md border border-uiia-coral px-6 py-3 font-display font-medium text-uiia-coral transition-all duration-300 hover:bg-uiia-coral hover:text-background"
            >
              Explore Example Profiles
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className="relative py-32">
        <div className="container text-center">
          <Reveal margin="0px" enter={HEADING_ENTER}>
            <h2 className="mb-6 font-display text-3xl font-bold text-foreground md:text-5xl">Ready to chart your territory?</h2>
            <p className="mx-auto mb-6 max-w-xl text-lg text-muted-foreground">15 questions. 10 minutes. A lifetime of insight.</p>
            <p className="mx-auto mb-10 max-w-md text-sm text-muted-foreground/60">
              Preview the first 3 questions free. Full assessment &amp; personalized profile: $20.
            </p>
            <Link
              href={ia("/assessment")}
              className="group glow-cyan inline-flex items-center gap-2 rounded-md bg-uiia-cyan px-10 py-5 font-display text-lg font-semibold text-background transition-all duration-300 hover:bg-[oklch(0.88_0.15_192)]"
            >
              Start Free Preview
              <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <UiiaFooter variant="home" />
    </div>
  );
}
