"use client";

import { ArrowLeft, ArrowRight, Check, GripVertical } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { assessmentData, maxRankSelections } from "@/components/intimacy-assessment/assessment/data/assessment.data";
import type { AssessmentFlow } from "@/components/intimacy-assessment/assessment/hook/use-assessment";
import { PART_COLORS, PART_TITLES, questions } from "@/lib/content/intimacy-assessment/assessment-data";
import { signal } from "@/lib/content/intimacy-assessment/palette";

// Step 2: the question flow (the app's "QUESTION FLOW" block in Assessment.tsx): progress bar in the part's
// color, part label, the research note, the question (multiple choice, ranking or a 1-10 slider), and
// Previous / question dots / Next. Same markup and copy. Changes: inline colors -> palette.ts classes (the
// progress width is the one inline style, a number); framer's slide between questions is a tw-animate
// enter (the quick exit slide is dropped, and it's clipped so it can't widen a phone screen); the question
// dots got labels for screen readers. Live's
// payment gate after question 3 is not here (it never showed on live: the assessment is free).

const copy = assessmentData.questions;

export function StepQuestions({ flow }: { flow: AssessmentFlow }) {
  const { question, currentIdx, answers, currentPart, partColor, progress, isAnswered, isLast } = flow;
  const c = signal(partColor);
  const ranking = (answers[question.id] as string[]) || [];
  const rating = typeof answers[question.id] === "number" ? (answers[question.id] as number) : 5;
  const maxSelections = maxRankSelections(question.id);

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed top-16 right-0 left-0 z-40 h-1 bg-secondary">
        <div
          className={`h-full transition-[width] duration-400 ${c.bg}`}
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-label="Assessment progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        />
      </div>

      {/* overflow-x-clip: the 30px slide-in of each new question made the page briefly wider than a 375px
          phone (sideways scroll mid-animation); clipping keeps the slide without the overflow. */}
      <div className="container flex min-h-screen flex-col overflow-x-clip pt-24 pb-16">
        {/* Part indicator */}
        <div className="mb-2 flex items-center gap-3">
          <div className={`size-2 rounded-full ${c.bg}`} />
          <span className={`font-mono text-xs tracking-[0.2em] uppercase ${c.text}`}>
            {copy.part} {currentPart}: {PART_TITLES[currentPart]}
          </span>
          <span className="ml-auto font-mono text-xs text-muted-foreground">
            {currentIdx + 1} / {questions.length}
          </span>
        </div>

        {/* Scientific basis note */}
        {question.scientificBasis && (
          <p className="mb-4 max-w-2xl font-mono text-xs text-muted-foreground/50">{question.scientificBasis}</p>
        )}

        {/* Question */}
        <div key={question.id} className="flex flex-1 animate-in flex-col duration-300 fade-in slide-in-from-right-[30px]">
          <h2 className="mb-8 max-w-2xl font-display text-2xl font-bold text-foreground md:text-3xl">{question.text}</h2>

          {/* Multiple Choice */}
          {question.type === "multiple-choice" && question.options && (
            <div className="grid max-w-2xl grid-cols-1 gap-3">
              {question.options.map((opt) => {
                const selected = answers[question.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => flow.choose(question.id, opt.value)}
                    className={
                      selected
                        ? `group relative rounded-lg border p-5 text-left transition-all duration-300 ${c.selected}`
                        : "group relative rounded-lg border border-border bg-card/30 p-5 text-left transition-all duration-300 hover:bg-card/50"
                    }
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={
                          selected
                            ? `flex size-8 shrink-0 items-center justify-center rounded-md font-mono text-sm font-bold text-background transition-all ${c.bg}`
                            : "flex size-8 shrink-0 items-center justify-center rounded-md border border-border font-mono text-sm font-bold text-muted-foreground transition-all"
                        }
                      >
                        {selected ? <Check aria-hidden="true" className="size-4" /> : opt.label}
                      </span>
                      <span
                        className={
                          selected
                            ? "text-sm leading-relaxed text-foreground transition-colors"
                            : "text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground"
                        }
                      >
                        {opt.text}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Ranking */}
          {question.type === "ranking" && question.rankItems && (
            <div className="max-w-2xl">
              <p className="mb-4 text-sm text-muted-foreground">{question.id === 2 ? copy.rankAll : copy.rankTop}</p>
              <div className="grid grid-cols-1 gap-2">
                {question.rankItems.map((item) => {
                  const idx = ranking.indexOf(item);
                  const isSelected = idx >= 0;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => flow.toggleRank(question.id, item)}
                      className={
                        isSelected
                          ? `group relative rounded-lg border p-4 text-left transition-all duration-300 ${c.selected}`
                          : "group relative rounded-lg border border-border bg-card/30 p-4 text-left transition-all duration-300"
                      }
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={
                            isSelected
                              ? `flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold text-background transition-all ${c.bg}`
                              : "flex size-8 shrink-0 items-center justify-center rounded-full border border-border font-mono text-sm font-bold text-muted-foreground transition-all"
                          }
                        >
                          {isSelected ? idx + 1 : <GripVertical aria-hidden="true" className="size-3" />}
                        </span>
                        <span className={isSelected ? "text-sm text-foreground transition-colors" : "text-sm text-muted-foreground transition-colors"}>
                          {item}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">
                {ranking.length} / {maxSelections} {copy.selected}
              </p>
            </div>
          )}

          {/* Rating */}
          {question.type === "rating" && (
            <div className="max-w-2xl">
              <div className="mb-8">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">{question.ratingLabel?.low}</span>
                  <span className="font-mono text-xs text-muted-foreground">{question.ratingLabel?.high}</span>
                </div>
                <Slider
                  min={1}
                  max={10}
                  step={1}
                  value={[rating]}
                  onValueChange={([val]) => flow.rate(question.id, val)}
                  aria-label={question.text}
                  className="w-full"
                />
                <div className="mt-2 flex justify-between">
                  {Array.from({ length: 10 }, (_, i) => (
                    <span key={i} className="w-6 text-center font-mono text-xs text-muted-foreground/50">
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <span className={`font-display text-5xl font-bold ${c.text}`}>{rating}</span>
                <span className="ml-1 text-lg text-muted-foreground">/10</span>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-auto flex items-center justify-between border-t border-border/50 pt-8">
          <button
            type="button"
            onClick={flow.prev}
            disabled={currentIdx === 0}
            className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {copy.previous}
          </button>

          <div className="flex gap-1">
            {questions.map((q, i) => {
              const answered = answers[q.id] !== undefined;
              const dot = signal(PART_COLORS[q.part]).bg;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => flow.goTo(i)}
                  aria-label={`Question ${i + 1}`}
                  aria-current={i === currentIdx ? "step" : undefined}
                  className={
                    i === currentIdx
                      ? `h-2 w-6 rounded-full transition-all ${dot}`
                      : answered
                        ? `size-2 rounded-full opacity-60 transition-all ${dot}`
                        : "size-2 rounded-full bg-current opacity-20 transition-all"
                  }
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={flow.next}
            disabled={!isAnswered}
            className={
              isAnswered
                ? `flex items-center gap-2 rounded-md px-6 py-2 font-display text-sm font-medium transition-all duration-300 ${c.button}`
                : "flex items-center gap-2 rounded-md px-6 py-2 font-display text-sm font-medium transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-30"
            }
          >
            {isLast ? copy.finish : copy.next}
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </>
  );
}
