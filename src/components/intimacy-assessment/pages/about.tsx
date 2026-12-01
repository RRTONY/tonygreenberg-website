import Link from "next/link";
import { AlertTriangle, ArrowRight, Award, Beaker, BookOpen, Scale, Users, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/liquidsun/motion";
import { DomainValidityList } from "@/components/intimacy-assessment/domain-validity-list";
import { FaqList } from "@/components/intimacy-assessment/faq-list";
import { UiiaFooter } from "@/components/intimacy-assessment/uiia-footer";
import { COMPOSITE_VALIDITY } from "@/lib/content/intimacy-assessment/assessment-data";
import { ia } from "@/lib/content/intimacy-assessment/nav";
import { signal, type SignalHex } from "@/lib/content/intimacy-assessment/palette";

// Ported from the UIIA app's client/src/pages/About.tsx ("The Science", 2026-12-01): same sections, copy and
// classes. Mechanical changes only: wouter -> next/link, framer-motion -> tw-animate classes / <Reveal>,
// inline hex colors -> palette.ts classes, the two collapsible lists are small client components that keep
// closed panels in the HTML (domain-validity-list.tsx, faq-list.tsx); the rest is a Server Component.
// Removed: the "Support This Research" donation banner (DonationBanner variant="full"). Its only button
// went to a placeholder Stripe link (https://buy.stripe.com/REPLACE_WITH_YOUR_DONATION_LINK in the app's
// stripeConfig.ts) that was never set up, so on live it was a dead link; a donation box with no way to
// donate isn't shown. Put it back if Tony sets up a real donation link.

const CARD_ENTER = "animate-in fade-in slide-in-from-bottom-5 duration-500 fill-mode-both";

const faqs = [
  {
    q: 'How scientifically valid is this assessment?',
    a: 'Each domain of the UIIA is built on instruments with established psychometric properties. Attachment questions draw from the ECR-R (α = 0.94), communication from Gottman\'s validated coding systems (93.6% predictive accuracy for divorce), sexuality from the Dual Control Model (α = 0.80–0.89), values from Schwartz\'s PVQ-RR (validated in 82 countries), and emotional intelligence from the MSCEIT (α = 0.91). The composite instrument is in its initial validation phase — we\'re transparent about what\'s established and what\'s still being tested.',
  },
  {
    q: 'What\'s the difference between this and a clinical assessment?',
    a: 'Clinical instruments like the ECR-R or MSCEIT are administered in controlled settings with standardized norms. The UIIA adapts validated constructs into an accessible self-report format. It\'s designed for self-awareness and partner dialogue, not clinical diagnosis. Think of it as a research-grade compass, not a GPS — it shows you the right direction with high confidence, but the exact coordinates require professional calibration.',
  },
  {
    q: 'Is my data stored or shared?',
    a: 'No. All assessment processing happens locally in your browser using client-side JavaScript. Your answers are never sent to a server, stored in a database, or shared with anyone. When you close the tab, your data disappears. This is by design — intimacy data is sacred.',
  },
  {
    q: 'Can I take this with my partner?',
    a: 'Absolutely — and we recommend it. Take the assessment individually, then share your results. The compatibility section will help you understand where you align and where you\'ll need to negotiate. Gottman\'s research shows that couples who understand each other\'s attachment patterns and communication styles report 35-40% higher relationship satisfaction.',
  },
  {
    q: 'What if I don\'t like my results?',
    a: 'Your results aren\'t a judgment — they\'re a map of where you are right now. Attachment styles can change ("earned security" is well-documented in the literature). Sexual shame can decrease with practice. Communication patterns can evolve with awareness. The growth edges section gives you specific, research-backed practices to work on each area.',
  },
  {
    q: 'How is this different from other relationship quizzes?',
    a: 'Most assessments measure one dimension (attachment OR love languages OR sexual compatibility). The UIIA integrates five empirically-validated domains into a single profile, showing how they interact. Your attachment style affects your sexuality (Birnbaum et al., 2006), which affects your communication (Gottman, 1994), which affects your values expression (Schwartz, 2012). No other free tool synthesizes all five.',
  },
  {
    q: 'Should I answer based on how I am now or how I want to be?',
    a: 'Answer based on your current patterns and instincts, not your aspirations. Self-report validity research (Paulhus, 1991) shows that "ideal self" responses reduce assessment accuracy by 30-40%. The assessment is most useful when it reflects where you actually are. Honesty produces the most actionable results.',
  },
  {
    q: 'Can attachment styles really change?',
    a: 'Yes. Research on "earned security" (Roisman et al., 2002) shows that through therapy, healthy relationships, and intentional practice, people can shift from insecure to secure attachment. EFT (Emotionally Focused Therapy) has a 75% recovery rate for distressed couples (Johnson, 2008). The growth edges in your results provide specific pathways for this transformation.',
  },
  {
    q: 'Is this a substitute for therapy?',
    a: 'No. This assessment is a self-awareness tool, not a clinical intervention. If your results reveal significant distress or trauma patterns, we strongly recommend working with a licensed therapist — particularly one trained in EFT (Emotionally Focused Therapy) or attachment-based approaches. The ICEEFT.com directory is a good starting point.',
  },
  {
    q: 'How will this assessment improve over time?',
    a: 'We have a structured roadmap: v1.1 (Q2 2026) adds norming data from 1,000+ respondents, v1.2 (Q3 2026) applies Item Response Theory for question optimization, v2.0 (Q4 2026) introduces adaptive testing, and v3.0 (Q4 2027) adds AI-enhanced interpretation. Each version will be more precise than the last.',
  },
  {
    q: 'What are the limitations of this assessment?',
    a: 'We believe in radical transparency. Key limitations: (1) Self-report measures are subject to social desirability bias, (2) cross-domain interactions are modeled but not yet empirically validated as a composite, (3) individual questions are adapted from validated instruments, not identical reproductions, (4) scoring algorithms use weighted heuristics informed by research, not direct psychometric calibration, and (5) sample diversity in original studies skews Western, educated, and heteronormative. We\'re actively working to address each of these.',
  },
];

const stats: { value: string; label: string; color: SignalHex }[] = [
  { value: "40+", label: "Years of Research", color: "#00F0FF" },
  { value: "500K+", label: "Study Participants", color: "#8B5CF6" },
  { value: "82", label: "Countries Validated", color: "#22D3A8" },
  { value: "500+", label: "Peer-Reviewed Papers", color: "#F59E0B" },
];

const methods: { icon: LucideIcon; label: string; desc: string; color: SignalHex }[] = [
  { icon: Beaker, label: "Psychometrically Informed", desc: "Every question maps to validated instruments with published Cronbach's alpha, test-retest reliability, and cross-cultural validation data.", color: "#00F0FF" },
  { icon: Scale, label: "Weighted Scoring", desc: "Domain weights reflect clinical importance: Attachment (30%), Communication (25%), Sexual (20%), Values (15%), EI (10%) — based on meta-analytic effect sizes.", color: "#8B5CF6" },
  { icon: Users, label: "Integrated Profile", desc: "Unlike siloed assessments, we model cross-domain interactions. Your attachment affects your sexuality, which affects your communication, which affects your values.", color: "#FF6B5A" },
];

const established = [
  "Each domain draws from instruments with α > 0.80 (good to excellent reliability)",
  "Attachment and values instruments validated across 50+ and 82 countries respectively",
  "Gottman's communication research has 40+ years of longitudinal data",
  "All referenced instruments have published convergent and discriminant validity",
  "Effect sizes range from medium (d = 0.45) to very large (94% predictive accuracy)",
  "Total research base exceeds 500,000 participants across all domains",
];

const books = [
  { title: "Attached", author: "Amir Levine & Rachel Heller", topic: "Attachment science for adults", year: 2010 },
  { title: "Hold Me Tight", author: "Dr. Sue Johnson", topic: "Emotionally Focused Therapy", year: 2008 },
  { title: "The Seven Principles for Making Marriage Work", author: "Dr. John Gottman", topic: "Relationship success predictors", year: 1999 },
  { title: "Mating in Captivity", author: "Esther Perel", topic: "Desire vs. security paradox", year: 2006 },
  { title: "Come As You Are", author: "Emily Nagoski", topic: "Dual Control Model & responsive desire", year: 2015 },
  { title: "Polysecure", author: "Jessica Fern", topic: "Attachment in non-monogamy", year: 2020 },
  { title: "Attachment in Adulthood", author: "Mikulincer & Shaver", topic: "Definitive academic reference", year: 2007 },
  { title: "Emotional Intelligence", author: "Daniel Goleman", topic: "EQ foundations", year: 1995 },
  { title: "The Body Keeps the Score", author: "Bessel van der Kolk", topic: "Trauma & somatic healing", year: 2014 },
];

export function UiiaAbout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="pt-24 pb-16">
        <div className="container">
          <div className="animate-in duration-600 fade-in fill-mode-both slide-in-from-bottom-5">
            <span className="mb-3 block font-mono text-xs tracking-[0.3em] text-uiia-violet uppercase">The Science</span>
            <h1 className="mb-6 max-w-3xl font-display text-3xl font-bold text-foreground md:text-5xl">
              Built on 40+ years of peer-reviewed relationship research
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              The Unified Intimacy Intelligence Assessment synthesizes validated instruments from attachment science, the
              Gottman Institute, sexual response research, values psychology, and emotional intelligence into a single
              integrated framework. Every question maps to published research. Every score has a citation.
            </p>
          </div>
        </div>
      </section>

      {/* Aggregate Stats */}
      <section className="py-12">
        <div className="container">
          <div className="grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                margin="0px"
                delay={i * 0.1}
                enter={CARD_ENTER}
                className="rounded-lg border border-border/30 bg-card/20 p-5 text-center"
              >
                <div className={`mb-1 font-mono text-3xl font-bold ${signal(stat.color).text}`}>{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Cards */}
      <section className="py-12">
        <div className="container">
          <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
            {methods.map((item, i) => (
              <Reveal
                key={item.label}
                margin="0px"
                delay={i * 0.1}
                enter={CARD_ENTER}
                className="rounded-lg border border-border/50 bg-card/30 p-6"
              >
                <item.icon aria-hidden="true" className={`mb-4 size-6 ${signal(item.color).text}`} />
                <h3 className="mb-2 font-display font-semibold text-foreground">{item.label}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Domain Validity */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-4 max-w-4xl font-display text-2xl font-bold text-foreground md:text-3xl">
            Five research domains — with full psychometric data
          </h2>
          <p className="mb-10 max-w-2xl text-muted-foreground">
            Click each domain to see the specific instruments, reliability coefficients, validation data, and seminal
            papers that inform your scores.
          </p>
          <DomainValidityList />
        </div>
      </section>

      {/* Transparency: Limitations */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-4 max-w-4xl font-display text-2xl font-bold text-foreground md:text-3xl">
            Radical transparency: what we know and what we don&apos;t
          </h2>
          <p className="mb-8 max-w-2xl text-muted-foreground">
            Good science requires honesty about limitations. Here&apos;s exactly where the UIIA stands and what we&apos;re
            doing to improve.
          </p>
          <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-uiia-cyan/20 bg-uiia-cyan/5 p-6">
              <div className="mb-4 flex items-center gap-2">
                <Award aria-hidden="true" className="size-5 text-uiia-cyan" />
                <h3 className="font-display font-semibold text-foreground">What&apos;s Established</h3>
              </div>
              <ul className="space-y-3">
                {established.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-uiia-cyan" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-6">
              <div className="mb-4 flex items-center gap-2">
                <AlertTriangle aria-hidden="true" className="size-5 text-amber-400" />
                <h3 className="font-display font-semibold text-foreground">Current Limitations</h3>
              </div>
              <ul className="space-y-3">
                {COMPOSITE_VALIDITY.limitations.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Improvement Roadmap */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-4 max-w-4xl font-display text-2xl font-bold text-foreground md:text-3xl">
            How this assessment gets better over time
          </h2>
          <p className="mb-10 max-w-2xl text-muted-foreground">
            The UIIA is a living instrument. Like the research it&apos;s built on, it evolves with new data, new
            participants, and new scientific findings.
          </p>
          <div className="max-w-3xl">
            <div className="space-y-6">
              {COMPOSITE_VALIDITY.futureImprovements.map((item, i) => (
                <Reveal
                  key={item.version}
                  margin="0px"
                  delay={i * 0.08}
                  enter="animate-in fade-in slide-in-from-left-[10px] duration-400 fill-mode-both"
                  className="flex items-start gap-5"
                >
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex size-10 items-center justify-center rounded-full border-2 border-uiia-cyan/30 bg-uiia-cyan/5">
                      <span className="font-mono text-xs font-bold text-uiia-cyan">{item.version}</span>
                    </div>
                    {i < COMPOSITE_VALIDITY.futureImprovements.length - 1 && <div className="mt-2 h-8 w-px bg-border/30" />}
                  </div>
                  <div className="pt-1.5">
                    <span className="block font-mono text-xs text-muted-foreground/60">{item.date}</span>
                    <p className="text-sm leading-relaxed text-foreground">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key References */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-10 max-w-4xl font-display text-2xl font-bold text-foreground md:text-3xl">Essential reading</h2>
          <div className="grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <div key={book.title} className="rounded-md border border-border/30 bg-card/20 p-4">
                <div className="flex items-start gap-3">
                  <BookOpen aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-uiia-violet" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{book.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {book.author} ({book.year})
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground/60">{book.topic}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-10 max-w-4xl font-display text-2xl font-bold text-foreground md:text-3xl">
            Frequently asked questions
          </h2>
          <FaqList faqs={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container text-center">
          <h2 className="mb-6 font-display text-3xl font-bold text-foreground md:text-4xl">
            Ready to map your intimacy landscape?
          </h2>
          <p className="mx-auto mb-4 max-w-xl text-lg text-muted-foreground">
            15 questions. 10 minutes. Decades of science distilled into actionable self-knowledge.
          </p>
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
        </div>
      </section>

      <UiiaFooter variant="standard" />
    </div>
  );
}
