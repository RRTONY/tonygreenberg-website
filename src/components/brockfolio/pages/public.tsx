import { ArrowUpRight, Sparkles } from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import {
  publicAllocation,
  publicCopy,
  publicMapLines,
  publicMapMarkers,
  publicPrivacyDefaults,
  publicStatsRow,
} from "@/lib/content/brockfolio/pages/public";
import { Reveal } from "../motion";
import { Button } from "../ui";
import { PublicPrivacyShell } from "./public-client";

// The Manus app's Public View (client/src/pages/PublicDashboard.tsx, route "/public", no
// DashboardLayout), as a Server Component: every section renders here after the gate and is handed to
// the client shell (public-client.tsx), which only shows or hides them. Also rendered by the share
// page (/brockfolio/share/<token>) once a link's password has been accepted.
// framer-motion → CSS: mount fades are tw-animate classes, whileInView is <Reveal>, the bobbing scroll
// arrow is bf-bob. The hero's grain texture was a CSS data-URI background; here it is the same
// feTurbulence noise as an inline SVG layer. The map's breathing rings were SMIL <animate> in the app
// and still are.

const INK = "#0c0c0c";
const EARTH = "#2d3436";
const SAND = "#dfe6e9";
const MOSS = "#00b894";
const PAPER = "#faf9f7";

function Grain({ id, className }: { id: string; className: string }) {
  return (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full", className)}>
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

function ArtisticMap() {
  return (
    <div className="relative aspect-video w-full overflow-hidden">
      <svg viewBox="0 0 900 500" className="size-full bg-[#faf9f7]" role="img" aria-label="Where Capital Meets Conscience: impact by country">
        <defs>
          <pattern id="bf-public-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke={SAND} strokeWidth="0.5" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="900" height="500" fill="url(#bf-public-grid)" />

        <text x="40" y="60" className="font-serif" fontSize="32" fill={INK} fontWeight="300" letterSpacing="-1">
          Where Capital
        </text>
        <text x="40" y="95" className="font-serif" fontSize="32" fill={MOSS} fontWeight="600" letterSpacing="-1">
          Meets Conscience
        </text>

        <ellipse cx="200" cy="200" rx="120" ry="80" fill={SAND} opacity="0.3" />
        <ellipse cx="500" cy="180" rx="80" ry="60" fill={SAND} opacity="0.2" />
        <ellipse cx="700" cy="220" rx="100" ry="70" fill={SAND} opacity="0.25" />

        {publicMapLines.map((d) => (
          <path key={d} d={d} fill="none" stroke={MOSS} strokeWidth="1" opacity="0.15" strokeDasharray="4 4" />
        ))}

        {publicMapMarkers.map((m) => (
          <g key={m.id}>
            <circle cx={m.x} cy={m.y} r={m.size + 8} fill="none" stroke={MOSS} strokeWidth="1" opacity="0.3">
              <animate attributeName="r" values={`${m.size + 5};${m.size + 15};${m.size + 5}`} dur="4s" begin={`${m.delay}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.3;0.1;0.3" dur="4s" begin={`${m.delay}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={m.x} cy={m.y} r={m.size} fill={PAPER} stroke={INK} strokeWidth="2" />
            <circle cx={m.x} cy={m.y} r={m.size * 0.4} fill={MOSS} />
            <text x={m.x} y={m.y - m.size - 12} textAnchor="middle" fontSize="11" fill={INK} fontWeight="600" letterSpacing="0.5">
              {m.country}
            </text>
            <text x={m.x} y={m.y + m.size + 16} textAnchor="middle" fontSize="9" fill={EARTH} opacity="0.6">
              {m.lives}
            </text>
          </g>
        ))}

        <text x="820" y="480" fontSize="8" fill={EARTH} opacity="0.3" textAnchor="end">
          &quot;Perfect scale is boring. Clarity wins.&quot;
        </text>
        <g transform="translate(40, 440)">
          <circle cx="0" cy="0" r="4" fill={MOSS} />
          <text x="12" y="4" fontSize="9" fill={EARTH}>
            impact concentration
          </text>
        </g>
      </svg>
    </div>
  );
}

const STAT_DELAYS = ["", "delay-100", "delay-200", "delay-300"];

const FOCUS_AREAS = [
  { title: "Environmental", desc: "Clean energy. Carbon reduction. Regenerative agriculture.", dot: "bg-[#00b894]" },
  { title: "Social", desc: "Healthcare access. Financial inclusion. Education.", dot: "bg-[#fdcb6e]" },
  { title: "Governance", desc: "Transparent reporting. Ethical leadership. Accountability.", dot: "bg-[#6c5ce7]" },
];

export function PublicView() {
  const hero = (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-stone-900 px-8 pb-24">
      <Grain id="bf-public-grain-hero" className="opacity-30" />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="animate-in duration-1000 delay-200 fill-mode-both fade-in slide-in-from-bottom-10">
          <h1 className="font-serif text-6xl leading-[0.9] font-light tracking-tighter text-stone-100 md:text-8xl lg:text-9xl">
            Where money
            <br />
            <span className="text-emerald-400">learns</span>
            <br />
            to mean
            <br />
            something
          </h1>
          <p className="mt-12 max-w-md text-sm tracking-[0.2em] text-stone-500 uppercase">{publicCopy.heroTagline}</p>
        </div>
      </div>
      <div className="bf-bob absolute right-8 bottom-8">
        <ArrowUpRight aria-hidden="true" className="size-6 rotate-135 text-stone-600" />
      </div>
    </section>
  );

  const sections = {
    showImpactMetrics: (
      <section className="bg-stone-50 px-8 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-16 md:grid-cols-4 md:gap-24">
            {publicStatsRow.map((s, i) => (
              <div key={s.label} className={cn("animate-in text-left duration-600 fill-mode-both fade-in slide-in-from-bottom-5", STAT_DELAYS[i])}>
                <p className="font-serif text-5xl font-light tracking-tighter text-stone-900 md:text-7xl">{s.value}</p>
                <p className="mt-2 text-xs tracking-[0.3em] text-stone-400 uppercase">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    ),
    showGeographicMap: (
      <section className="bg-white px-8 py-16">
        <div className="mx-auto max-w-7xl">
          <ArtisticMap />
        </div>
      </section>
    ),
    showInvestmentTypes: (
      <section className="bg-stone-100 px-8 py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal enter="fade-in">
            <p className="mb-16 text-xs tracking-[0.3em] text-stone-400 uppercase">Capital allocation</p>
          </Reveal>
          <div className="space-y-4">
            {publicAllocation.map((item, index) => (
              <Reveal key={item.code} enter="fade-in slide-in-from-left-5" delay={index * 0.05}>
                <div className="group cursor-pointer" style={{ "--asset-color": item.color } as CSSProperties}>
                  <div className="flex items-baseline justify-between gap-4 border-b border-stone-200 pb-4 transition-all duration-300 group-hover:border-stone-900">
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-4">
                      <span className="font-serif text-4xl font-light tracking-tighter text-stone-900 transition-colors duration-300 group-hover:text-(--asset-color) md:text-6xl">
                        {item.name}
                      </span>
                      <span className="text-xs tracking-[0.2em] text-stone-400 uppercase">{item.code}</span>
                    </div>
                    <span className="text-2xl font-light text-stone-400 transition-colors duration-300 group-hover:text-stone-900 md:text-4xl">
                      {item.allocation}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    ),
    showMissionStatement: (
      <section className="relative overflow-hidden bg-stone-900 px-8 py-48">
        <Grain id="bf-public-grain-quote" className="opacity-20" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <Reveal enter="fade-in slide-in-from-bottom-5">
            <blockquote className="font-serif text-3xl leading-tight font-light tracking-tight text-stone-100 md:text-5xl">
              {`\u201C${publicCopy.quote}\u201D`}
            </blockquote>
          </Reveal>
          <Reveal enter="fade-in" delay={0.3}>
            <p className="mt-8 text-sm tracking-[0.2em] text-emerald-400 uppercase">Investment Philosophy</p>
          </Reveal>
        </div>
      </section>
    ),
    showESGRatings: (
      <section className="bg-white px-8 py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal enter="fade-in">
            <p className="mb-16 text-xs tracking-[0.3em] text-stone-400 uppercase">Focus areas</p>
          </Reveal>
          <div className="grid grid-cols-1 gap-px bg-stone-200 md:grid-cols-3">
            {FOCUS_AREAS.map((item, index) => (
              <Reveal key={item.title} enter="fade-in slide-in-from-bottom-5" delay={index * 0.1} className="group cursor-pointer bg-white p-12">
                <div className={cn("mb-8 size-2 rounded-full transition-transform duration-300 group-hover:scale-300", item.dot)} />
                <h3 className="mb-4 font-serif text-2xl font-light tracking-tight text-stone-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-stone-500">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    ),
    showContactForm: (
      <section className="bg-stone-50 px-8 py-32">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs tracking-[0.3em] text-stone-400 uppercase">Inquiries</p>
            <h2 className="font-serif text-4xl font-light tracking-tighter text-stone-900 md:text-6xl">
              Let&apos;s talk about
              <br />
              <span className="text-emerald-600">what matters</span>
            </h2>
          </div>
          <Button type="button" className="rounded-none bg-stone-900 px-8 py-6 text-sm tracking-widest text-white uppercase hover:bg-stone-800">
            Get in touch
            <ArrowUpRight aria-hidden="true" className="ml-2 size-4" />
          </Button>
        </div>
      </section>
    ),
  };

  const footer = (
    <footer className="border-t border-stone-800 bg-stone-900 px-8 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-2">
          <Sparkles aria-hidden="true" className="size-4 text-emerald-400" />
          <span className="text-sm text-stone-400">{publicCopy.footerBrand}</span>
        </div>
        <div className="text-right">
          <p className="text-xs text-stone-600">© 2025 All rights reserved. Content protected.</p>
        </div>
      </div>
    </footer>
  );

  return <PublicPrivacyShell brand={publicCopy.brand} initial={publicPrivacyDefaults} hero={hero} sections={sections} footer={footer} />;
}
