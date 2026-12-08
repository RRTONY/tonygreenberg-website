import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Droplets,
  Gauge,
  HardHat,
  Landmark,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { ClientProofBand } from "@/components/marketing/client-proof-band";

export const metadata: Metadata = {
  title: "Human Uptime | Data Center Human Infrastructure",
  description:
    "Human Uptime identifies the workforce, community, ratepayer, water, safety and governance risks that conventional data-center diligence misses.",
  alternates: { canonical: "/human-uptime" },
};

const PRESSURES = [
  {
    icon: HardHat,
    title: "Workforce fragility",
    body: "Critical-role shortages, thin succession coverage, contractor dependence, shift fatigue and preventable turnover.",
  },
  {
    icon: Users,
    title: "Community rejection",
    body: "Distrust around jobs, noise, traffic, tax incentives, water use and whether local people receive durable value.",
  },
  {
    icon: Zap,
    title: "Ratepayer exposure",
    body: "Large-load growth without a credible explanation of who pays, who carries stranded-asset risk and how the grid benefits.",
  },
  {
    icon: Droplets,
    title: "Resource conflict",
    body: "Cooling and power decisions made without a defensible account of local water stress, tradeoffs and mitigation.",
  },
  {
    icon: Landmark,
    title: "Permission failure",
    body: "Land, capital and interconnection pursued before municipal, Tribal, utility and neighborhood consent can survive scrutiny.",
  },
  {
    icon: Activity,
    title: "Operating strain",
    body: "Burnout, safety gaps, weak escalation paths and institutional knowledge concentrated in too few people.",
  },
];

const DELIVERABLES = [
  "Human Uptime Score across workforce, community, resources, safety and governance",
  "Human Load Map of people, institutions, promises and single points of failure",
  "Community Value Ledger showing what the project consumes, contributes and still needs to prove",
  "Workforce resilience plan covering roles, training partners, retention and succession",
  "Evidence-ranked risk register with owner, severity, next move and business consequence",
  "100-day stabilization plan plus a board, lender or public-authority brief",
];

const ENGAGEMENTS = [
  {
    label: "Focused",
    title: "Signal Check",
    scope: "One site. One decision. A rapid evidence scan.",
    outcome:
      "A decision-ready risk register, Human Uptime Score and clear recommendation on where deeper work is justified.",
  },
  {
    label: "Program",
    title: "Field Program",
    scope: "One development or operating campus. The full human system.",
    outcome:
      "Stakeholder, workforce, community-value and governance plans aligned into one executable 100-day program.",
  },
  {
    label: "Enterprise",
    title: "Portfolio Office",
    scope: "Multiple sites, markets or counterparties. Continuous oversight.",
    outcome:
      "A shared operating standard, portfolio dashboard, recurring risk review and evidence trail for leaders and capital partners.",
  },
];

const USE_CASES = [
  {
    number: "01",
    title: "The project with permits but no public trust",
    trigger:
      "A planned campus faces organized opposition over water, electricity bills, construction disruption or incentives.",
    intervention:
      "Human Uptime separates verified impacts from rumor, maps the decision makers, tests the benefit claims and builds a Community Value Ledger.",
    result:
      "Leadership gets a credible negotiation position and a 100-day plan before the public narrative hardens into the project schedule.",
  },
  {
    number: "02",
    title: "The operator running on heroic employees",
    trigger:
      "Hiring is slow, junior operators leave, senior knowledge is concentrated and the facility depends on overtime or contractors.",
    intervention:
      "Human Uptime maps critical roles, shift and fatigue risk, training capacity, succession gaps and the real reasons people stay or leave.",
    result:
      "The operator gets a workforce resilience plan tied to reliability, safety, retention and realistic local talent pipelines.",
  },
  {
    number: "03",
    title: "The investor who diligenced everything except the humans",
    trigger:
      "The model covers land, power, cooling, chips and customers, but assumes community approval, staffing and political support will simply appear.",
    intervention:
      "Human Uptime adds human-infrastructure diligence to the investment case and tests every material promise against available evidence.",
    result:
      "The investment committee sees the missing liabilities, responsible owners and mitigation path before capital makes uncertainty expensive.",
  },
];

export default function HumanUptimePage() {
  return (
    <div className="bg-background text-foreground">
      <section className="overflow-hidden bg-[#09111f] px-5 py-16 text-[#F7F3E8] sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.24em] text-brand-gold-light uppercase">
              RampRate Human Infrastructure
            </p>
            <h1 className="mt-5 max-w-4xl font-heading text-4xl/[1.05] font-semibold sm:text-6xl/[1.02]">
              Your servers may be ready.
              <span className="mt-2 block text-brand-gold-light">Are the humans?</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg/[1.7] text-white/72 sm:text-xl/[1.7]">
              Human Uptime finds the workforce, community, ratepayer, water, safety and political
              risks that conventional data-center diligence leaves outside the model.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/engage"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-brand-gold-light px-6 py-3 font-mono text-sm font-semibold tracking-[0.08em] text-[#09111f] uppercase"
              >
                Run the Human Uptime Scan
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a
                href="#engagements"
                className="inline-flex min-h-11 items-center rounded-sm border border-white/25 px-6 py-3 font-mono text-sm tracking-[0.08em] text-white/90 uppercase"
              >
                See engagement levels
              </a>
            </div>
          </div>

          <div className="relative border border-white/12 bg-white/[0.035] p-6 sm:p-8">
            <p className="font-mono text-[0.68rem] tracking-[0.22em] text-white/45 uppercase">
              The infrastructure stack
            </p>
            <div className="mt-6 space-y-3">
              {[
                ["Silicon", "Engineered"],
                ["Power", "Modeled"],
                ["Cooling", "Modeled"],
                ["Network", "Modeled"],
                ["Humans", "Usually assumed"],
              ].map(([system, status], index) => (
                <div
                  key={system}
                  className={
                    index === 4
                      ? "flex items-center justify-between border border-brand-gold-light/50 bg-brand-gold-light/10 px-4 py-3"
                      : "flex items-center justify-between border border-white/10 px-4 py-3"
                  }
                >
                  <span className="font-heading text-lg">{system}</span>
                  <span
                    className={
                      index === 4
                        ? "font-mono text-xs tracking-wide text-brand-gold-light uppercase"
                        : "font-mono text-xs tracking-wide text-white/45 uppercase"
                    }
                  >
                    {status}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm/[1.65] text-white/55">
              Five nines of technical ambition. The surrounding human system often gets the
              leftover nine.
            </p>
          </div>
        </div>
      </section>

      <ClientProofBand tone="dark" />

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.22em] text-brand-gold uppercase">
              The risk nobody owns
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-5xl">
              The human crisis is already part of the infrastructure.
            </h2>
            <p className="mt-5 text-lg/[1.75] text-foreground/70">
              This is not an ESG sidecar. It is schedule risk, operating reliability, capital
              protection and permission to keep operating.
            </p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {PRESSURES.map((pressure) => (
              <article key={pressure.title} className="bg-background p-6 sm:p-7">
                <pressure.icon aria-hidden="true" className="size-6 text-brand-gold" />
                <h3 className="mt-5 font-heading text-xl font-semibold">{pressure.title}</h3>
                <p className="mt-3 text-[0.97rem]/[1.7] text-foreground/68">{pressure.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3efe5] px-5 py-16 text-[#18243a] sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#795f27] uppercase">
              What arrives
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">
              Evidence before theater.
            </h2>
            <p className="mt-5 text-lg/[1.7] text-[#18243a]/70">
              Every conclusion is separated into verified fact, company assertion, community
              perception, missing evidence and unresolved decision.
            </p>
          </div>
          <div className="grid gap-3">
            {DELIVERABLES.map((deliverable) => (
              <div key={deliverable} className="flex gap-3 border-b border-[#18243a]/12 py-4">
                <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#795f27]" />
                <p className="text-[1rem]/[1.65]">{deliverable}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="engagements" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.22em] text-brand-gold uppercase">
              Engagement scale
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-5xl">
              Start with the size of the decision.
            </h2>
            <p className="mt-5 text-lg/[1.75] text-foreground/70">
              The work scales from a focused diagnostic to a portfolio operating system. Scope is
              set by complexity, exposure and the number of human systems involved.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {ENGAGEMENTS.map((engagement, index) => (
              <article
                key={engagement.title}
                className={
                  index === 1
                    ? "border border-brand-gold/45 bg-brand-gold/5 p-7"
                    : "border border-border bg-card p-7"
                }
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[0.68rem] tracking-[0.2em] text-brand-gold uppercase">
                    {engagement.label}
                  </p>
                  <Gauge aria-hidden="true" className="size-5 text-brand-gold" />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-semibold">{engagement.title}</h3>
                <p className="mt-3 font-medium text-foreground/85">{engagement.scope}</p>
                <p className="mt-5 text-[0.96rem]/[1.7] text-foreground/65">{engagement.outcome}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            No menu pricing. The right scope follows the risk, not a decorative package name.
          </p>
        </div>
      </section>

      <section className="bg-[#0d1727] px-5 py-16 text-[#F7F3E8] sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs tracking-[0.22em] text-brand-gold-light uppercase">
            Three use cases
          </p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl font-semibold sm:text-5xl">
            Where Human Uptime pays for itself.
          </h2>
          <div className="mt-10 grid gap-px overflow-hidden border border-white/12 bg-white/12 lg:grid-cols-3">
            {USE_CASES.map((useCase) => (
              <article key={useCase.number} className="bg-[#0d1727] p-7">
                <p className="font-mono text-xs tracking-[0.18em] text-brand-gold-light">
                  {useCase.number}
                </p>
                <h3 className="mt-4 font-heading text-2xl font-semibold">{useCase.title}</h3>
                <div className="mt-6 space-y-5 text-[0.95rem]/[1.7]">
                  <div>
                    <p className="font-mono text-[0.65rem] tracking-[0.16em] text-white/45 uppercase">
                      Trigger
                    </p>
                    <p className="mt-2 text-white/72">{useCase.trigger}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.65rem] tracking-[0.16em] text-white/45 uppercase">
                      Intervention
                    </p>
                    <p className="mt-2 text-white/72">{useCase.intervention}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.65rem] tracking-[0.16em] text-white/45 uppercase">
                      Business result
                    </p>
                    <p className="mt-2 text-white/90">{useCase.result}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 text-center sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <ShieldCheck aria-hidden="true" className="mx-auto size-8 text-brand-gold" />
          <h2 className="mt-6 font-heading text-3xl font-semibold sm:text-5xl">
            Make the project bankable to people.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg/[1.75] text-foreground/70">
            Start with one site, one decision and the evidence already available. We will tell you
            what is real, what is assumed and what can become expensive.
          </p>
          <Link
            href="/engage"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#0d1727] px-7 py-3 font-mono text-sm font-semibold tracking-[0.08em] text-brand-gold-light uppercase"
          >
            Start the Human Uptime Scan
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
