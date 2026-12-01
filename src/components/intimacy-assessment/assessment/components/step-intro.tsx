"use client";

import { ArrowRight } from "lucide-react";
import { ParticleField } from "@/components/intimacy-assessment/particle-field";
import { UiiaBackdrop } from "@/components/intimacy-assessment/uiia-backdrop";
import { assessmentData } from "@/components/intimacy-assessment/assessment/data/assessment.data";
import type { AssessmentFlow } from "@/components/intimacy-assessment/assessment/hook/use-assessment";
import { PART_COLORS, PART_TITLES } from "@/lib/content/intimacy-assessment/assessment-data";
import { uiiaImages } from "@/lib/content/intimacy-assessment/images";
import { signal } from "@/lib/content/intimacy-assessment/palette";

// Step 1: the intro screen (the app's "INTRO SCREEN" block in Assessment.tsx), as live showed it.

const copy = assessmentData.intro;

export function StepIntro({ flow }: { flow: AssessmentFlow }) {
  return (
    <div className="relative flex min-h-screen items-center">
      <div className="absolute inset-0">
        <UiiaBackdrop image={uiiaImages.assessment} className="opacity-30" priority />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-background/50" />
      </div>
      <ParticleField count={25} />
      <div className="relative z-10 container pt-24">
        <div className="mx-auto max-w-2xl animate-in text-center duration-600 fade-in fill-mode-both slide-in-from-bottom-5">
          <span className="mb-4 block font-mono text-xs tracking-[0.3em] text-uiia-cyan uppercase">{copy.eyebrow}</span>
          <h1 className="mb-6 font-display text-4xl font-bold text-foreground md:text-5xl">{copy.title}</h1>
          <p className="mb-4 text-lg leading-relaxed text-muted-foreground">{copy.body}</p>

          <div className="mt-6 mb-10 grid grid-cols-1 gap-3 sm:grid-cols-5">
            {Object.entries(PART_TITLES).map(([part, title]) => (
              <div key={part} className="rounded-md border border-border/50 bg-card/30 p-3">
                <div className={`mb-2 size-2 rounded-full ${signal(PART_COLORS[Number(part)]).bg}`} />
                <p className="text-xs font-medium text-foreground">{title}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={flow.start}
              className="group glow-cyan inline-flex items-center justify-center gap-2 rounded-md bg-uiia-cyan px-8 py-4 font-display font-semibold text-background transition-all duration-300 hover:bg-[oklch(0.88_0.15_192)]"
            >
              {copy.start}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <p className="mt-8 text-xs text-muted-foreground/60">{copy.note}</p>
        </div>
      </div>
    </div>
  );
}
