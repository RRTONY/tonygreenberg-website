"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { calculateResults, PART_COLORS, questions, type UserAnswers } from "@/lib/content/intimacy-assessment/assessment-data";
import { ia } from "@/lib/content/intimacy-assessment/nav";
import { maxRankSelections } from "@/components/intimacy-assessment/assessment/data/assessment.data";

// The ONE state for the assessment flow (CONTRIBUTING rule 19), ported from the UIIA app's Assessment.tsx
// (2026-12-01): which screen (1 intro, 2 questions), the current question, the answers, and the actions.
// Same rules as the app: a ranking question needs at least 3 picks, a rating question needs the slider
// moved, and finishing scores the answers in the browser, keeps them in this tab's sessionStorage under the
// app's keys and opens the results. The app's payment gate and its "?paid=true" handling are gone (live
// never showed them; the assessment is free), see docs/ai/project_intimacy_assessment_port.md.

export const RESULTS_KEY = "uiia-results";
export const ANSWERS_KEY = "uiia-answers";

export type AssessmentStep = 1 | 2;

export function useAssessment() {
  const router = useRouter();
  const [step, setStep] = useState<AssessmentStep>(1);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});

  const question = questions[currentIdx];
  const progress = (currentIdx / questions.length) * 100;
  const currentPart = question.part;
  const partColor = PART_COLORS[currentPart];
  const isLast = currentIdx === questions.length - 1;

  const isAnswered = useMemo(() => {
    const a = answers[question.id];
    if (a === undefined || a === null) return false;
    if (question.type === "ranking") return Array.isArray(a) && a.length >= 3;
    if (question.type === "rating") return typeof a === "number";
    return true;
  }, [answers, question]);

  const start = useCallback(() => setStep(2), []);

  const choose = useCallback((questionId: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const rate = useCallback((questionId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const toggleRank = useCallback((questionId: number, item: string) => {
    setAnswers((prev) => {
      const current = (prev[questionId] as string[]) || [];
      if (current.includes(item)) return { ...prev, [questionId]: current.filter((i) => i !== item) };
      if (current.length >= maxRankSelections(questionId)) return prev;
      return { ...prev, [questionId]: [...current, item] };
    });
  }, []);

  const next = useCallback(() => {
    if (!isLast) {
      setCurrentIdx((prev) => prev + 1);
      return;
    }
    const results = calculateResults(answers);
    sessionStorage.setItem(RESULTS_KEY, JSON.stringify(results));
    sessionStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
    router.push(ia("/results"));
  }, [isLast, answers, router]);

  const prev = useCallback(() => setCurrentIdx((i) => Math.max(0, i - 1)), []);
  const goTo = useCallback((index: number) => setCurrentIdx(index), []);

  // Back to the top for each new question (the app did the same).
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentIdx]);

  return {
    step,
    currentIdx,
    answers,
    question,
    progress,
    currentPart,
    partColor,
    isAnswered,
    isLast,
    start,
    choose,
    rate,
    toggleRank,
    next,
    prev,
    goTo,
  };
}

export type AssessmentFlow = ReturnType<typeof useAssessment>;
