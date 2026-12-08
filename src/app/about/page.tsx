import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PartnerQuotes } from "@/components/marketing/partner-quotes";
import { ArrowRight } from "lucide-react";

// Ported from legacy client/src/pages/About.tsx ("The Story"). Real content
// kept as-is. Reuses the Tony headshot and homepage hero image already
// rescued to Sanity in earlier phases rather than re-fetching them.
// "Back to the Essays" correctly points at "/" — that's the blog index in
// this app, matching the label, unlike other pages' "/" references which
// meant the old homepage.

export const metadata: Metadata = {
  title: "The Story",
  description:
    "Tony Greenberg founded RampRate in 2000. His work spans technology sourcing, capital, and the distribution of value.",
  alternates: { canonical: "/about" },
};

const HEADSHOT =
  "https://cdn.sanity.io/images/a3q1cyqs/production/adce8df75f9f9debc9faeeb90cbcbb5a9e07881a-980x1721.webp";
const HERO_IMAGE =
  "https://cdn.sanity.io/images/a3q1cyqs/production/4b0c5b229fd4f51c9134a30943d369cadbceab70-1200x670.webp";

const RECEIPTS = [
  { label: "Enterprise contracts priced, audited, and renegotiated", value: "$10B+" },
  { label: "Years of unsolicited opinions", value: "25+" },
];

const FEATURED_IN = [
  { name: "HuffPost", href: "https://www.huffpost.com/author/tony-greenberg" },
  { name: "Business Insider", href: "https://www.businessinsider.com/author/tony-greenberg" },
];

export default function AboutPage() {
  return (
    <div>
      <div className="relative flex min-h-[70vh] items-center overflow-hidden">
        <Image src={HERO_IMAGE} alt="" fill fetchPriority="high" loading="eager" className="object-cover brightness-[0.35]" />
        <div className="relative z-10 mx-auto flex max-w-3xl flex-wrap items-center gap-10 px-6 py-16 sm:px-10">
          <Image
            src={HEADSHOT}
            alt="Tony Greenberg"
            width={200}
            height={200}
            sizes="(min-width: 640px) 208px, 160px"
            className="size-40 shrink-0 rounded-md border-2 border-brand-gold-light/40 object-cover object-top sm:size-52"
          />
          <div className="min-w-70 flex-1">
            <p className="mb-4 font-mono text-xs tracking-[0.25em] text-brand-gold-light uppercase">
              The Story
            </p>
            <h1 className="mb-5 font-heading text-[clamp(2rem,4.5vw,3.2rem)]/[1.15] font-normal text-white">
              The broken things
              <br />
              <span className="text-brand-gold-light">taught me everything.</span>
            </h1>
            <p className="max-w-120 text-[1.15rem]/[1.8] text-white/75">
              I founded RampRate in 2000 after working in the early internet industry. These days I spend my time on technology infrastructure, ownership, capital and the people affected by those decisions. I still have more questions than answers.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[39rem] px-5 py-8 text-[1.1875rem]/[1.8] sm:px-10 sm:text-lg/[1.85]">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-brand-gold uppercase dark:text-brand-gold-light">
          Chapter One
        </p>
        <h2 className="mb-6 font-heading text-2xl font-normal text-foreground">
          Before the systems, there was the question.
        </h2>
        <p className="mb-6 text-foreground/80">
          It started with retail. Boutique shops, direct-response marketing, the unglamorous work
          of selling things to people who didn&apos;t know they needed them. The 1990s were a
          masterclass in hustle: launching businesses, selling businesses, learning that the
          distance between a good idea and a dead company is about six months of cash flow and one
          honest conversation nobody wants to have.
        </p>
        <p className="mb-6 text-foreground/80">
          I joined Exodus Communications in 1997, worked in marketing and sales, and was there for its 1998 IPO. Then came VStream, later renamed Raindance Communications, where I ran sales and marketing. Exodus taught me what happens when a company grows faster than its judgment.
        </p>
        <blockquote className="my-8 border-l-2 border-brand-gold-light pl-6 font-heading text-xl text-foreground/70">
          &ldquo;The infrastructure that actually matters? Meaning itself.&rdquo;
        </blockquote>
      </div>

      <div className="mx-auto max-w-[39rem] border-t border-border px-5 py-8 text-[1.1875rem]/[1.8] sm:px-10 sm:text-lg/[1.85]">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-brand-gold uppercase dark:text-brand-gold-light">
          Chapter Two
        </p>
        <h2 className="mb-6 font-heading text-2xl font-normal text-foreground">
          $10 billion in truth-telling.
        </h2>
        <p className="mb-6 text-foreground/80">
          I started RampRate because technology buyers often had less pricing information than the companies selling to them. We built the SPY Index to compare infrastructure prices and help buyers negotiate. Our work has included Microsoft, Disney, Goldman Sachs and Nike. See our <Link href="/clients" className="underline">named client list</Link>.
        </p>
        <p className="mb-6 text-foreground/80">
          Eighteen years of saving companies hundreds of millions of dollars. And then the
          question that changed everything: what is all this money for? Saving a
          corporation $40 million on cloud infrastructure is satisfying. But if that $40 million
          goes into stock buybacks while the planet burns, the victory is hollow. The work needed
          to point somewhere.
        </p>
        <div className="my-8 rounded-md bg-brand-gold/5 p-6">
          <p className="mb-4 font-mono text-xs tracking-[0.2em] text-brand-gold uppercase">
            The Receipts
          </p>
          <div className="space-y-2">
            {RECEIPTS.map((item) => (
              <div key={item.label} className="flex items-baseline justify-between border-b border-border py-2">
                <span className="text-foreground/70">{item.label}</span>
                <span className="font-mono font-semibold text-brand-gold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[39rem] border-t border-border px-5 py-8 text-[1.1875rem]/[1.8] sm:px-10 sm:text-lg/[1.85]">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-brand-gold uppercase dark:text-brand-gold-light">
          Chapter Three
        </p>
        <h2 className="mb-6 font-heading text-2xl font-normal text-foreground">
          Where the work went next.
        </h2>
        <p className="mb-6 text-foreground/80">
          ImpactSoul explores how cultural assets and new forms of ownership can support communities and public benefit. In January 2023, <a href="https://www.globenewswire.com/news-release/2023/01/19/2591648/0/en/A-New-Collaboration-in-Advanced-Communities.html" className="underline">DEVxDAO and XPRIZE announced a grant exceeding €3 million</a>. RampRate helped coordinate the collaboration.
        </p>
        <p className="mb-6 text-foreground/80">
          I have invested in psychedelic medicine ventures, including MycoMedica Life Sciences. I am interested in what researchers can establish about these treatments, who can access them and how the risks are managed.
        </p>
        <p className="mb-6 text-foreground/80">
          Spoke at the Humanity+ Summit at Harvard in 2010 on the convergence of humanity and technology. Keynoted at Davos. I have contributed to HuffPost and Business Insider.
        </p>
        <blockquote className="my-8 border-l-2 border-brand-gold-light pl-6 font-heading text-xl text-foreground/70">
          &ldquo;Everyone and their golden retriever is doing AI and data centers. The question
          isn&apos;t what to build. It&apos;s what&apos;s worth building.&rdquo;
        </blockquote>
      </div>

      <div className="mx-auto max-w-[39rem] px-5 pb-8 text-[1.1875rem]/[1.8] sm:px-10 sm:text-lg/[1.85]">
        <div className="rounded-lg bg-linear-to-br from-[#11111A] to-[#20162C] p-8 text-[#F5F0E0]">
          <p className="mb-3 font-mono text-xs tracking-[0.17em] text-brand-gold-light uppercase">
            What I am thinking about now
          </p>
          <p className="mb-3 font-heading text-2xl leading-snug">
            AI is a memory machine with an energy problem. The people solving the energy problem
            will quietly decide what the future gets to remember.
          </p>
          <p className="mb-4 text-[#F5F0E0]/70">
            I am following the collision of AI buildout, nuclear manufacturing, and the trust
            layer underneath every serious system.
          </p>
          <Link
            href="/blog/energy-is-money-money-is-memory"
            className="inline-block border-b border-brand-gold-light/50 font-mono text-xs tracking-wide text-brand-gold-light uppercase"
          >
            <span className="inline-flex items-center gap-1.5">
              Read the field note
              <ArrowRight aria-hidden="true" className="size-[1em] shrink-0" />
            </span>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[39rem] border-t border-border px-5 py-8 text-[1.1875rem]/[1.8] sm:px-10 sm:text-lg/[1.85]">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-brand-gold uppercase dark:text-brand-gold-light">
          The Muse
        </p>
        <h2 className="mb-5 font-heading text-2xl font-normal text-foreground">
          Clarisse Abelarde
        </h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          Behind every relentless builder is someone who reminds them why beauty matters. Clarisse
          Abelarde, artist, partner, constant source of inspiration for creativity and love for
          humankind. Her work is a permanent influence on everything here.
        </p>
        {/* Her own site (owner gave the address, 2026-10-09); live still links an old
            *.manus.space copy. */}
        <a
          href="https://clarisseartist.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-brand-gold/30 text-brand-gold"
        >
          clarisseartist.com
        </a>
      </div>

      <div className="bg-muted/30 px-6 py-6 text-center">
        <p className="mb-5 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
          Selected publications
        </p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {FEATURED_IN.map((outlet) => (
            <a key={outlet.name} href={outlet.href} className="font-heading font-semibold text-foreground/70 underline">
              {outlet.name}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-215 px-6 py-16">
        <p className="mb-6 text-center font-mono text-[0.72rem] tracking-[0.2em] text-brand-gold uppercase dark:text-brand-gold-light">
          What They Say
        </p>
        <PartnerQuotes count={3} />
      </div>

      <div className="bg-[#0A0A10] px-6 py-14 text-center">
        <p className="mb-5 font-mono text-xs tracking-[0.25em] text-brand-gold-light uppercase">
          What Happens Next
        </p>
        <h2 className="mx-auto mb-6 max-w-xl font-heading text-2xl leading-relaxed text-white/90">
          Bring me a problem worth working on.
        </h2>
        <p className="mx-auto mb-8 max-w-md text-white/50">
          If you are working on a difficult infrastructure decision, a new ownership model or a story that needs evidence, tell me what is at stake and where you are stuck.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:tony@tonygreenberg.com"
            className="inline-flex items-center rounded-sm bg-brand-gold-light px-6 py-2.5 font-mono text-xs tracking-wide text-[#0A0A10] min-h-11 md:min-h-6"
          >
            Reach Out
          </a>
          <Link
            href="/ecosystem"
            className="rounded-sm border border-brand-gold-light/40 px-6 py-2.5 font-mono text-xs tracking-wide text-brand-gold-light"
          >
            Explore the work
          </Link>
        </div>
        <p className="mt-6 font-mono text-xs text-white/55">Santa Monica · Aspen · At Large</p>
      </div>

      <div className="border-t border-border py-6 text-center">
        <Link href="/" className="inline-flex items-center font-mono text-sm tracking-wide text-brand-gold min-h-11 md:min-h-6">
          <span className="inline-flex items-center gap-1.5">
            Back to the Essays
            <ArrowRight aria-hidden="true" className="size-[1em] shrink-0" />
          </span>
        </Link>
      </div>
    </div>
  );
}
