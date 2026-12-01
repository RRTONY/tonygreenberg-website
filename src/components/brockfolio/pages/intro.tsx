import Link from "next/link";
import { ArrowRight, ChevronDown, Crown, Globe, Heart, Rocket, Star, Target, TrendingUp, Zap, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { introCopy, introImpactNumbers, introJourney, introStats, type IntroIcon } from "@/lib/content/brockfolio/pages/intro";
import { Button } from "../ui";
import { Reveal } from "../motion";
import { bf } from "../nav";
import { HeroFade, ImpactNumber } from "./intro-client";

// The Manus app's Intro page (client/src/pages/Intro.tsx, route "/"), as a Server Component: its copy
// and figures render on the server after the gate and never ship as browser code. Only the counters
// and the hero's scroll fade are client islands (intro-client.tsx).
// framer-motion → CSS: mount entrances are tw-animate classes with the app's delays and durations,
// whileInView is <Reveal>, the endless orb / ring / bob / particle loops are bf- keyframes.
// The app's two hero pictures (a glass sphere and a phoenix) were signed Manus CDN links that no
// longer load ("Unknown Key"), so there was no file to rescue; a CSS glass orb with the same glow
// stands in for each until the owner supplies the images (docs/ai/project_brockfolio_port.md).

const ICONS: Record<IntroIcon, LucideIcon> = {
  star: Star,
  rocket: Rocket,
  zap: Zap,
  target: Target,
  trending: TrendingUp,
  crown: Crown,
  heart: Heart,
};

// GlassOrb, one literal class string per orb (size, position, color, blur and its own delay).
const ORBS = [
  "left-[10%] top-[10%] size-[400px] bg-[radial-gradient(circle,rgba(0,255,209,0.15),transparent_70%)] blur-[80px]",
  "left-[70%] top-[20%] size-[300px] bg-[radial-gradient(circle,rgba(139,92,246,0.2),transparent_70%)] blur-[60px] [animation-delay:2s]",
  "left-[20%] top-[60%] size-[250px] bg-[radial-gradient(circle,rgba(255,107,107,0.15),transparent_70%)] blur-[50px] [animation-delay:4s]",
  "left-[80%] top-[70%] size-[350px] bg-[radial-gradient(circle,rgba(255,215,0,0.15),transparent_70%)] blur-[70px] [animation-delay:1s]",
  "left-[50%] top-[40%] size-[200px] bg-[radial-gradient(circle,rgba(59,130,246,0.15),transparent_70%)] blur-[40px] [animation-delay:3s]",
];

function GlassCard({ children, className, delayClass }: { children: ReactNode; className?: string; delayClass?: string }) {
  return (
    <div
      className={cn(
        "relative animate-in overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl duration-800 ease-out fill-mode-both fade-in slide-in-from-bottom-8",
        delayClass,
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-transparent" />
      {children}
    </div>
  );
}

// Stagger for the six small stat cards (the app's delay 1.0 … 1.5 s).
const STAT_DELAYS = ["delay-1000", "delay-1100", "delay-1200", "delay-1300", "delay-1400", "delay-1500"];

// The app re-rolled Math.random() on every mount; a fixed pseudo-random set keeps the render pure
// (react-hooks/purity) and looks the same. Runtime-style numbers → inline style.
function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}
const PARTICLES = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  x: seeded(i * 5 + 1) * 100,
  y: seeded(i * 5 + 2) * 100,
  size: seeded(i * 5 + 3) * 4 + 1,
  duration: seeded(i * 5 + 4) * 20 + 10,
  delay: seeded(i * 5 + 5) * 5,
}));

function Particles() {
  const particles = PARTICLES;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="bf-particle absolute rounded-full bg-white/20 opacity-0"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function CssOrbImage({ label, className }: { label: string; className: string }) {
  return (
    <div role="img" aria-label={label} className={cn("relative mx-auto", className)}>
      <div className="absolute inset-[12%] rounded-full border border-white/20 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.45),rgba(0,255,209,0.25)_35%,rgba(139,92,246,0.3)_70%,rgba(5,5,8,0.6))] shadow-[0_0_60px_rgba(0,255,209,0.4)]" />
      <div className="absolute inset-0 -z-10 rounded-full bg-linear-to-br from-cyan-500/20 to-violet-500/20 blur-3xl" />
    </div>
  );
}

const ctaButton =
  "group bg-linear-to-r from-cyan-500 to-violet-500 py-6 text-lg font-semibold text-white hover:opacity-90";

export function IntroPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050508]">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-linear-to-br from-[#0a0a15] via-[#0d0d1a] to-[#050510]" />
        {ORBS.map((orb) => (
          <div key={orb} className={cn("bf-float-orb pointer-events-none absolute rounded-full", orb)} />
        ))}
        <Particles />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-size-[100px_100px] opacity-[0.03]" />
      </div>

      <HeroFade className="relative flex min-h-screen flex-col items-center justify-center px-6">
        <div className="relative animate-in duration-1200 ease-out fade-in zoom-in-80">
          <div className="bf-spin-slow absolute -inset-8 rounded-full border border-cyan-500/20 bg-[conic-gradient(from_0deg,transparent,rgba(0,255,209,0.1),transparent,rgba(139,92,246,0.1),transparent)]" />

          <div className="relative rounded-3xl border border-white/10 bg-white/5 p-12 text-center shadow-[0_0_100px_rgba(0,255,209,0.1),0_0_200px_rgba(139,92,246,0.05),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl md:p-16">
            <div className="bf-bob relative mx-auto mb-8 size-48 md:size-64">
              <CssOrbImage label="Portfolio Universe" className="size-full" />
            </div>

            <h1 className="mb-4 animate-in font-display text-5xl font-bold tracking-tight text-white delay-300 duration-800 fill-mode-both fade-in slide-in-from-bottom-5 md:text-7xl">
              Brock<span className="text-cyan-400">folio</span>
            </h1>

            <p className="mx-auto mb-8 max-w-lg animate-in text-xl font-light text-white/60 delay-500 duration-800 fill-mode-both fade-in md:text-2xl">
              {introCopy.tagline}
            </p>

            <blockquote className="mx-auto mb-10 max-w-md animate-in text-lg text-cyan-400/80 italic delay-700 duration-800 fill-mode-both fade-in slide-in-from-bottom-5 md:text-xl">
              {introCopy.quote}
            </blockquote>

            <div className="animate-in delay-900 duration-800 fill-mode-both fade-in slide-in-from-bottom-5">
              <Button asChild size="lg" className={cn(ctaButton, "px-8")}>
                <Link href={bf("/dashboard")}>
                  Enter Portfolio
                  <ArrowRight aria-hidden="true" className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-in delay-1500 fill-mode-both fade-in">
          <div className="bf-nudge-down flex flex-col items-center text-white/40">
            <p className="mb-2 text-sm">Scroll to explore</p>
            <ChevronDown aria-hidden="true" className="size-5" />
          </div>
        </div>
      </HeroFade>

      <section className="relative flex min-h-screen items-center justify-center px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal enter="animate-in fade-in slide-in-from-bottom-8 duration-500">
            <h2 className="mb-4 text-center font-display text-4xl font-bold text-white md:text-5xl">
              Impact at <span className="text-cyan-400">Scale</span>
            </h2>
          </Reveal>
          <Reveal enter="animate-in fade-in duration-500">
            <p className="mb-16 text-center text-lg text-white/50">{introCopy.impactSubtitle}</p>
          </Reveal>

          <Reveal enter="animate-in fade-in zoom-in-80 duration-1000" className="mb-12 flex justify-center">
            <div className="relative h-80 w-64 md:h-96 md:w-80">
              <CssOrbImage label="Phoenix Rise - Transformation" className="size-full" />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-violet-500/20 to-cyan-500/10 blur-3xl" />
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
            {introImpactNumbers.map((n) => (
              <ImpactNumber key={n.label} {...n} />
            ))}
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 md:grid-cols-6">
            {introStats.map((s, i) => (
              <GlassCard key={s.label} delayClass={STAT_DELAYS[i]} className="p-4 text-center">
                <p className={cn("text-2xl font-bold", s.color)}>{s.value}</p>
                <p className="mt-1 text-xs text-white/50">{s.label}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="relative flex min-h-screen items-center justify-center px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal enter="animate-in fade-in slide-in-from-bottom-8 duration-500">
            <h2 className="mb-4 text-center font-display text-4xl font-bold text-white md:text-5xl">
              The <span className="text-violet-400">Journey</span>
            </h2>
          </Reveal>
          <Reveal enter="animate-in fade-in duration-500">
            <p className="mb-16 text-center text-lg text-white/50">{introCopy.journeySubtitle}</p>
          </Reveal>

          <div className="space-y-8">
            {introJourney.map((m, index) => {
              const Icon = ICONS[m.icon];
              return (
                <Reveal
                  key={m.year}
                  delay={index * 0.1}
                  className="flex items-start gap-4"
                  enter={
                    index % 2 === 0
                      ? "animate-in fade-in slide-in-from-left-12 duration-600 fill-mode-both"
                      : "animate-in fade-in slide-in-from-right-12 duration-600 fill-mode-both"
                  }
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-linear-to-br from-cyan-500/20 to-violet-500/20">
                    <Icon aria-hidden="true" className="size-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="font-mono text-sm text-cyan-400">{m.year}</p>
                    <h3 className="font-sans text-lg font-semibold tracking-tight text-white">{m.title}</h3>
                    <p className="mt-1 text-sm text-white/50">{m.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative flex min-h-[60vh] items-center justify-center px-6 py-20">
        <GlassCard className="max-w-2xl p-12 text-center md:p-16">
          <Reveal enter="animate-in fade-in zoom-in-90 duration-500">
            <Globe aria-hidden="true" className="mx-auto mb-6 size-16 text-cyan-400" />
            <h2 className="mb-4 font-display text-3xl font-bold text-white md:text-4xl">Ready to Explore?</h2>
            <p className="mb-8 text-lg text-white/60">Dive into the complete portfolio intelligence dashboard</p>
            <Button asChild size="lg" className={cn(ctaButton, "px-10")}>
              <Link href={bf("/dashboard")}>
                Enter Brockfolio
                <ArrowRight aria-hidden="true" className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </Reveal>
        </GlassCard>
      </section>

      <footer className="relative py-8 text-center text-sm text-white/30">
        <p>© 2025 Brockfolio™ · Portfolio Intelligence Platform</p>
      </footer>
    </div>
  );
}
