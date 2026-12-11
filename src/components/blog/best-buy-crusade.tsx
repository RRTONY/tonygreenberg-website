import localFont from "next/font/local";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ArrowRight, ScanLine, FileText, Clock3, CheckCircle2 } from "lucide-react";
import { PortableText, portableTextComponents } from "@/lib/sanity/portable-text";
import { PostComments } from "@/components/blog/engagement/post-comments";
import { BlogShareBar } from "@/components/blog/blog-share-bar";

const stone = localFont({ src: "../../lib/fonts/files/cinzel/cinzel-latin-normal-600.woff2", variable: "--crusade-stone", display: "swap" });
const archive = localFont({ src: "../../lib/fonts/files/special-elite/special-elite-latin-normal-400.woff2", variable: "--crusade-archive", display: "swap" });
const future = localFont({ src: "../../lib/fonts/files/space-grotesk/space-grotesk-latin-normal.woff2", weight: "400 700", variable: "--crusade-future", display: "swap" });

type Body = Parameters<typeof PortableText>[0]["value"];
type Block = { _key?: string; _type?: string; style?: string; children?: { text?: string }[] };
type Chapter = { title: string; id: string; blocks: NonNullable<Body> };

const chapterNames = ["The premise","Origins","The transaction","The appointment","The invoice","The invisible ledger","The resolution office","Other customers","California enforcement","Community","Recovery charter","Accountability scorecard","Right of reply","Evidence register","The Crusades"];

function chaptersFrom(body: Body): Chapter[] {
  const chapters: Chapter[] = [];
  let current: Chapter | undefined;
  for (const item of (Array.isArray(body) ? body : body ? [body] : [])) {
    const block = item as Block;
    if (block._type === "block" && block.style === "h2") {
      current = { title: block.children?.map((span) => span.text ?? "").join("").replace(/^\d+\s*\/\s*/, "") || "Investigation", id: "chapter-" + chapters.length, blocks: [] };
      chapters.push(current);
    } else {
      if (!current) {
        current = { title: "The investigation", id: "chapter-0", blocks: [] };
        chapters.push(current);
      }
      (current.blocks as typeof item[]).push(item);
    }
  }
  return chapters;
}

const steps = [
  { index: "01", title: "Speakers", text: "Original purchase" },
  { index: "02", title: "Return", text: "Speakers returned" },
  { index: "03", title: "Credit", text: "Applied to a television" },
  { index: "04", title: "Delivery", text: "Appointment failed" },
  { index: "05", title: "Recovery", text: "Customer arranged transport" },
];

const questions = ["Reconcile the transactions", "Explain dispatch and cancellation", "Review designated contacts", "Investigate reported calls", "Assess the invoice", "Offer a reasoned remedy"];

function ScreenArtwork() {
  return (
    <svg viewBox="0 0 660 480" role="img" aria-label="Conceptual illustration of a television screen interrupted by a failed delivery signal, not an incident photograph" className="h-auto w-full">
      <defs>
        <pattern id="crusade-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#d9d2c5" strokeWidth="1"/></pattern>
        <pattern id="crusade-scan" width="4" height="6" patternUnits="userSpaceOnUse"><path d="M0 3H4" stroke="#ded5c5" strokeWidth="1"/></pattern>
        <linearGradient id="crusade-screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fdfcf6"/><stop offset="1" stopColor="#e7dfcb"/></linearGradient>
      </defs>
      <rect x="12" y="12" width="636" height="456" fill="url(#crusade-grid)" stroke="#d9d2c5"/>
      <path d="M12 44V12H44M616 12H648V44M12 436V468H44M616 468H648V436" fill="none" stroke="#ad3026" strokeWidth="3"/>
      <circle cx="330" cy="229" r="191" fill="none" stroke="#d0c6b6" strokeDasharray="4 7"/>
      <rect x="70" y="84" width="520" height="304" rx="3" fill="#222d36"/>
      <rect x="81" y="95" width="498" height="282" fill="url(#crusade-screen)"/>
      <rect x="81" y="95" width="498" height="282" fill="url(#crusade-scan)"/>
      <path d="M91 235H195L214 207L232 263L256 180L278 250H315M345 235H569" stroke="#263e50" strokeWidth="4" fill="none"/>
      <path d="M330 95L304 172L340 208L320 270L349 308L330 377" stroke="#ad3026" strokeWidth="4" fill="none"/>
      <rect x="151" y="148" width="358" height="48" fill="#fdfcf6" stroke="#ad3026" strokeWidth="2" transform="rotate(-5 330 172)"/>
      <text x="330" y="179" fontFamily="monospace" fontSize="21" textAnchor="middle" fill="#ad3026" fontWeight="bold" transform="rotate(-5 330 172)">DELIVERY / FAILED</text>
      <path d="M290 388L268 425H392L370 388" fill="none" stroke="#222d36" strokeWidth="7"/>
      <path d="M233 426H427" stroke="#222d36" strokeWidth="3"/>
      <text x="28" y="40" fontFamily="monospace" fontSize="12" fill="#4a5964">FIG. 01 / FAILURE TRANSFER</text>
      <text x="632" y="452" textAnchor="end" fontFamily="monospace" fontSize="12" fill="#4a5964">SANTA MONICA / 2026</text>
    </svg>
  );
}

export function BestBuyCrusade({ title, body, slug, categoryHref }: { title: string; body: Body; slug: string; categoryHref: string }) {
  const chapters = chaptersFrom(body);
  return (
    <article className={`${stone.variable} ${archive.variable} ${future.variable} min-h-screen bg-[#f5f1e8] text-[#202b33] [font-family:var(--crusade-future)]`}>
      <nav aria-label="Crusade navigation" className="flex flex-wrap items-center justify-between gap-x-4 border-b border-[#b9ad98] px-5 py-3 sm:px-10 lg:px-16">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase"><ScanLine className="size-5 text-[#ad3026]" aria-hidden="true"/> Tony Greenberg / Crusades</Link>
        <div className="flex flex-wrap gap-x-5 text-xs font-bold tracking-wider uppercase">
          <a href="#record" className="inline-flex min-h-11 items-center hover:underline">The record</a>
          <a href="#chapter-10" className="inline-flex min-h-11 items-center hover:underline">The charter</a>
          <Link href={categoryHref} className="inline-flex min-h-11 items-center gap-1 hover:underline">All Crusades <ArrowUpRight className="size-3.5" aria-hidden="true"/></Link>
        </div>
      </nav>
      <header className="relative isolate overflow-hidden border-b border-[#b9ad98] bg-[#faf7ef]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_calc(12.5%-1px),#e8e1d4_calc(12.5%-1px),#e8e1d4_12.5%)] opacity-45"/>
        <div className="relative mx-auto grid min-h-[78svh] max-w-[1600px] items-center gap-8 px-5 py-12 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-16 lg:py-20">
          <div className="min-w-0">
            <p className="mb-7 flex flex-wrap items-center gap-3 text-sm tracking-widest uppercase [font-family:var(--crusade-archive)]"><span className="inline-block size-2.5 rounded-full bg-[#ad3026]"/> Independent case file / 04 Dec 2026</p>
            <h1 className="max-w-[15ch] text-[clamp(2.65rem,5.9vw,6.8rem)] leading-[0.99] tracking-[-0.055em] [font-family:var(--crusade-stone)] font-semibold"><span className="block text-[0.48em] leading-[1.4] tracking-[0.06em] text-[#ad3026]">Best Buy:</span> The customer is not your unpaid employee.</h1>
            <p className="mt-7 max-w-[34ch] text-[clamp(1.15rem,2.3vw,1.85rem)] leading-snug [font-family:var(--crusade-archive)]">From the Sound of Music to the sound of silence.</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#44545e]">A Santa Monica delivery dispute. A Minnesota memory. An investigation into what happens when companies transfer the cost of failure to the people they serve.</p>
            <a href="#record" className="mt-8 inline-flex min-h-12 items-center gap-3 border-b-2 border-[#ad3026] py-2 text-sm font-bold tracking-widest uppercase">Enter the evidence room <ArrowDown className="size-5" aria-hidden="true"/></a>
          </div>
          <div className="min-w-0"><ScreenArtwork/><p className="mt-3 text-center text-xs tracking-wider text-[#4a5964] uppercase">Conceptual artwork / not an incident photograph</p></div>
        </div>
      </header>
      <section id="record" aria-label="Case numbers" className="scroll-mt-5 border-b border-[#b9ad98] bg-[#eae4d7]">
        <div className="mx-auto grid max-w-[1600px] divide-y divide-[#b9ad98] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[{ n: "09", label: "Calls reported", note: "Firsthand account" }, { n: "$406.09", label: "Technician invoice", note: "Balance due; allocation pending" }, { n: "$0", label: "Compensation offered", note: "Written decision, December 10" }].map((metric) => (
            <div key={metric.label} className="px-5 py-8 sm:px-8 lg:px-14 lg:py-12">
              <p className="text-xs tracking-[0.16em] uppercase [font-family:var(--crusade-archive)]">{metric.label}</p>
              <p className="mt-2 text-[clamp(3rem,6vw,6.5rem)] leading-none font-bold tracking-[-0.075em] text-[#ad3026] tabular-nums">{metric.n}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#44545e]">{metric.note}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1600px] px-5 py-14 sm:px-10 lg:px-16 lg:py-24" aria-labelledby="transaction-heading">
        <p className="text-sm tracking-widest text-[#ad3026] uppercase [font-family:var(--crusade-archive)]">Exhibit 00 / transaction reconstruction</p>
        <h2 id="transaction-heading" className="mt-4 max-w-4xl text-[clamp(2rem,4.5vw,4.8rem)] leading-tight tracking-tight [font-family:var(--crusade-stone)]">One return. An entirely different delivery.</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed">Customer account, subject to reconciliation against the original receipts and credit ledger.</p>
        <ol className="mt-10 grid border-y border-[#b9ad98] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-[#b9ad98]">
          {steps.map((step) => <li key={step.index} className="border-b border-[#b9ad98] px-4 py-7 last:border-b-0 lg:border-b-0"><div className="flex items-center justify-between"><span className="text-sm text-[#ad3026] [font-family:var(--crusade-archive)]">{step.index}</span><ArrowRight className="size-4 text-[#685849]" aria-hidden="true"/></div><p className="mt-7 text-2xl font-bold tracking-tight">{step.title}</p><p className="mt-2 text-base text-[#44545e]">{step.text}</p></li>)}
        </ol>
      </section>
      <aside className="border-y border-[#b9ad98] bg-[#fffdf7] px-5 py-14 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-[1480px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div><p className="text-xs tracking-widest text-[#ad3026] uppercase [font-family:var(--crusade-archive)]">The unanswered record / Dec 10</p><h2 className="mt-4 text-[clamp(2rem,4.3vw,4.5rem)] leading-tight [font-family:var(--crusade-stone)]">A denial is not an explanation.</h2><p className="mt-5 max-w-md text-lg leading-relaxed text-[#44545e]">The executive office said it reviewed the circumstances with local leadership. Its written response did not explain these issues.</p></div>
          <div className="border-t border-[#b9ad98]">{questions.map((q, i) => <div key={q} className="grid grid-cols-[2rem_1fr] items-center gap-2 border-b border-[#b9ad98] py-4 sm:grid-cols-[2rem_1fr_auto]"><span className="text-sm text-[#ad3026] [font-family:var(--crusade-archive)]">{String(i+1).padStart(2,"0")}</span><span className="text-lg font-medium">{q}</span><span className="col-start-2 text-xs font-bold tracking-widest text-[#ad3026] uppercase sm:col-start-auto">Unanswered</span></div>)}</div>
        </div>
      </aside>
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-14 sm:px-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-16 lg:py-20">
        <aside aria-label="Investigation contents" className="lg:sticky lg:top-6 lg:self-start">
          <p className="mb-4 flex items-center gap-2 text-xs tracking-widest uppercase [font-family:var(--crusade-archive)]"><FileText className="size-4" aria-hidden="true"/> Dossier / 14 chapters</p>
          <ol className="grid grid-cols-2 gap-x-4 border-t border-[#b9ad98] lg:grid-cols-1">{chapters.map((c,i)=><li key={c.id} className="border-b border-[#d9d2c5]"><a href={`#${c.id}`} className="flex min-h-11 items-center gap-2 py-2 text-xs leading-snug hover:text-[#ad3026] hover:underline"><span className="text-[#ad3026] tabular-nums">{String(i).padStart(2,"0")}</span>{chapterNames[i] || c.title}</a></li>)}</ol>
        </aside>
        <div className="min-w-0">
          <div className="mb-12 border-b border-[#b9ad98] pb-8">
            <p className="text-xs tracking-widest uppercase [font-family:var(--crusade-archive)]">Narrative by Tony Greenberg / independent investigation</p>
            <BlogShareBar path={`/blog/${slug}`} title={title}/>
          </div>
          {chapters.map((chapter,i) => (
            <section key={chapter.id} id={chapter.id} className="mb-12 scroll-mt-8 border-b border-[#b9ad98] pb-12 lg:mb-20 lg:pb-20">
              <div className="mb-7 flex items-baseline gap-4 sm:gap-7"><span aria-hidden="true" className="shrink-0 text-3xl font-bold tracking-tight text-[#ad3026] sm:text-5xl">{String(i).padStart(2,"0")}</span><h2 className="min-w-0 text-[clamp(1.65rem,3.2vw,3.5rem)] leading-tight tracking-tight [font-family:var(--crusade-stone)]">{chapter.title}</h2></div>
              <div className="max-w-[76ch] text-[1.125rem] leading-[1.8]"><PortableText value={chapter.blocks} components={{...portableTextComponents,block:{...portableTextComponents.block,normal:({children})=><p className="mb-5 text-[1.125rem] leading-[1.8] text-[#283740] sm:text-xl">{children}</p>}}}/></div>
              {i===5 && <blockquote className="mt-9 border-y border-[#ad3026] py-9 text-[clamp(1.6rem,3.5vw,3.6rem)] leading-tight tracking-tight text-[#ad3026] [font-family:var(--crusade-archive)]">The cost did not disappear. It was transferred to the customer.</blockquote>}
              {i===13 && <div className="mt-7 grid gap-3 sm:grid-cols-2">{["A / Scheduling","B / Confirmed window","C / Technician report","D / Alternative transportation","E / Itemized invoice","F / Corporate correspondence"].map((label)=><div key={label} className="flex items-center gap-3 border border-[#b9ad98] bg-[#fffdf7] p-4"><FileText className="size-5 shrink-0 text-[#ad3026]" aria-hidden="true"/><div><p className="font-bold">{label}</p><p className="text-xs text-[#44545e]">Exhibit description / original not displayed</p></div></div>)}</div>}
            </section>
          ))}
          <section aria-label="Join the discussion" className="border border-[#b9ad98] bg-[#fffdf7] p-5 sm:p-9">
            <h2 className="text-2xl [font-family:var(--crusade-stone)]">Your experience belongs in the record.</h2>
            <p className="my-5 text-lg leading-relaxed">Share first-person experiences, evidence, corrections and successful resolutions. Do not include private addresses, account numbers or employee contact details.</p>
            <PostComments slug={slug} title={title}/>
          </section>
        </div>
      </div>
      <footer className="border-t border-[#b9ad98] bg-[#eae4d7] px-5 py-14 sm:px-10 lg:px-16"><div className="mx-auto max-w-[1480px]"><p className="flex items-center gap-2 text-xs tracking-widest uppercase [font-family:var(--crusade-archive)]"><CheckCircle2 className="size-4 text-[#ad3026]" aria-hidden="true"/> Independent editorial project</p><p className="mt-5 max-w-5xl text-[clamp(2rem,5.6vw,5.5rem)] leading-[1.08] tracking-tight [font-family:var(--crusade-stone)]">A community is not a market segment.</p><div className="mt-8 flex flex-wrap gap-6"><Link href={categoryHref} className="inline-flex min-h-11 items-center gap-2 border-b border-[#ad3026] font-bold">Explore the Crusades <ArrowUpRight className="size-4" aria-hidden="true"/></Link><a href="#chapter-12" className="inline-flex min-h-11 items-center gap-2 border-b border-[#ad3026] font-bold"><Clock3 className="size-4" aria-hidden="true"/> Right of reply</a></div></div></footer>
    </article>
  );
}
