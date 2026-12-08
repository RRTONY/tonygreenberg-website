import Image from "next/image";
import Link from "next/link";

// Preserve the full-width Sanity photo and the original homepage copy.
// The scrim is directional so the text has contrast without dimming the bowl.
const HERO_IMAGE =
  "https://cdn.sanity.io/images/a3q1cyqs/production/4b0c5b229fd4f51c9134a30943d369cadbceab70-1200x670.webp";

export function HomeHero({ essayCount }: { essayCount: number }) {
  return (
    <section className="relative isolate flex min-h-[clamp(370px,48vh,460px)] items-start overflow-hidden bg-[#19120d] sm:items-center">
      <Image
        src={HERO_IMAGE}
        alt="Kintsugi bowl mended with gold, on a windowsill at sunset"
        fill
        fetchPriority="high"
        loading="eager"
        sizes="100vw"
        className="object-cover object-[89%_50%] sm:object-[center_58%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(18,12,7,0.92)_0%,rgba(18,12,7,0.67)_55%,rgba(18,12,7,0.12)_86%,transparent_100%)] sm:bg-[linear-gradient(90deg,rgba(18,12,7,0.92)_0%,rgba(18,12,7,0.76)_47%,rgba(18,12,7,0.22)_70%,transparent_84%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-264 px-5 pt-9 pb-24 sm:px-12 sm:py-10">
        <div className="mb-4 font-mono text-base tracking-[0.25em] text-[#ffe5aa] uppercase">
          Tony Greenberg
        </div>

        {/* Live keeps the page's one H1 as a descriptive, screen-reader-only
            title; the big headline below is display text. */}
        <h1 className="sr-only">Tony Greenberg: Strategist, Author &amp; Systems Thinker</h1>
        <p className="mb-3 font-heading text-[2rem] leading-[1.1] font-normal text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.4)] sm:text-[3.5rem]">
          I expose broken systems.
          <br />
          <span className="text-[#ffe5aa]">
            Then I build what comes next.
          </span>
        </p>

        <p className="mb-5 max-w-140 text-[1.0625rem]/[1.6] text-white">
          $10B+ in enterprise contracts priced, audited, and renegotiated
        </p>

        <Link
          href="/find-my"
          className="mb-3 inline-flex min-h-11 items-center rounded-sm bg-[#e7cd8c] px-8 py-2 font-mono text-base font-bold tracking-wide text-[#21180f] uppercase hover:bg-[#ffe5aa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Explore Assessments
        </Link>

        <div className="font-mono text-sm tracking-wide text-white">
          {essayCount} ESSAYS ·{" "}
          <a
            href="#essays-archive"
            className="inline-flex min-h-11 items-center text-[#ffe5aa] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            READ
          </a>
          {" · "}
          <Link href="/find-my" className="inline-flex min-h-11 items-center text-[#ffe5aa] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            DIAGNOSE
          </Link>
          {" · "}
          <Link href="/engage" className="inline-flex min-h-11 items-center text-[#ffe5aa] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Tell me what you’re building
          </Link>
        </div>
      </div>
    </section>
  );
}
