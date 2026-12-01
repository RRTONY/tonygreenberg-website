// The assessment flow's UI copy, from the UIIA app's client/src/pages/Assessment.tsx (2026-12-01), as live
// showed it. Live never showed the payment version of these screens (its access check always said "paid"),
// so only the paid wording is here: "Your Assessment Awaits", "15 questions", "Begin Assessment". The
// questions and scoring are in src/lib/content/intimacy-assessment/assessment-data.ts.

export const assessmentData = {
  intro: {
    eyebrow: "Your Assessment Awaits",
    title: "Charting Your Intimacy Terrain",
    body: "You're about to answer 15 questions across 5 domains. There are no right or wrong answers — only honest ones. This assessment works best when you respond with your first instinct rather than overthinking.",
    start: "Begin Assessment",
    note: "Estimated time: 10 minutes. Your answers are processed locally and never stored on a server.",
  },
  questions: {
    part: "Part",
    /** Ranking prompt for question 2 (rank all four fears) and the other ranking questions (top 3). */
    rankAll: "Tap to rank from most feared (1) to least feared (4):",
    rankTop: "Tap to select your top 3 in order of priority:",
    selected: "selected",
    previous: "Previous",
    next: "Next",
    finish: "See Results",
  },
} as const;

/** How many items a ranking question takes: question 2 ranks all four, the others a top 3 (the app's rule). */
export function maxRankSelections(questionId: number) {
  return questionId === 2 ? 4 : 3;
}
