import { describe, expect, it } from "vitest";
import {
  calculateResults,
  COMPOSITE_VALIDITY,
  DOMAIN_VALIDITY,
  PART_COLORS,
  PART_TITLES,
  questions,
  type UserAnswers,
} from "@/lib/content/intimacy-assessment/assessment-data";

const optionValues = (id: number) => questions.find((q) => q.id === id)!.options?.map((o) => o.value) ?? [];
const rankItems = (id: number) => questions.find((q) => q.id === id)!.rankItems ?? [];

function answersWith(pick: (values: string[]) => string, rating: number): UserAnswers {
  const answers: UserAnswers = {};
  for (const q of questions) {
    if (q.type === "multiple-choice") answers[q.id] = pick(optionValues(q.id));
    else if (q.type === "ranking") answers[q.id] = rankItems(q.id).slice(0, q.id === 2 ? 4 : 3);
    else answers[q.id] = rating;
  }
  return answers;
}

describe("UIIA assessment data", () => {
  it("has 15 questions across 5 parts with unique ids", () => {
    expect(questions).toHaveLength(15);
    expect(new Set(questions.map((q) => q.id)).size).toBe(15);
    expect(new Set(questions.map((q) => q.part))).toEqual(new Set([1, 2, 3, 4, 5]));
    for (const part of [1, 2, 3, 4, 5]) {
      expect(PART_COLORS[part]).toMatch(/^#[0-9A-F]{6}$/);
      expect(PART_TITLES[part]).toBeTruthy();
      expect(DOMAIN_VALIDITY[part].seminalPapers.length).toBeGreaterThan(0);
    }
    expect(COMPOSITE_VALIDITY.futureImprovements.length).toBeGreaterThan(0);
  });

  it("names the five real domains", () => {
    expect(Object.values(PART_TITLES)).toEqual([
      "Attachment Foundation",
      "Communication & Conflict",
      "Sexual & Erotic Alignment",
      "Values & Life Structure",
      "Emotional Intelligence",
    ]);
  });

  it("scores every combination of first, last and middle answers into a complete profile", () => {
    const pickers = [(v: string[]) => v[0], (v: string[]) => v[v.length - 1], (v: string[]) => v[1], (v: string[]) => v[2] ?? v[0]];
    for (const pick of pickers) {
      for (const rating of [1, 4, 6, 9]) {
        const r = calculateResults(answersWith(pick, rating));
        for (const score of Object.values(r.scores)) {
          expect(score).toBeGreaterThanOrEqual(0);
          expect(score).toBeLessThanOrEqual(100);
        }
        expect(r.attachmentCore.type).toBeTruthy();
        expect(r.communicationStyle.type).toBeTruthy();
        expect(r.eroticSignature.type).toBeTruthy();
        expect(r.growthEdges.length).toBeGreaterThan(0);
        expect(r.resources.immediate.length).toBeGreaterThan(0);
        expect(r.compatibility.thriveWith.length).toBeGreaterThan(0);
        expect(r.validity.scientificGrade).toMatch(/^[A-F][+-]?$/);
        expect(r.valuesAlignment.topPriorities.length).toBeLessThanOrEqual(3);
      }
    }
  });

  it("still returns a profile for an empty set of answers", () => {
    const r = calculateResults({});
    expect(r.sexualBaseline.frequency).toBe("Not specified");
    expect(r.valuesAlignment.topPriorities).toEqual([]);
  });

  it("has no Manus URL in the data", () => {
    expect(JSON.stringify({ questions, DOMAIN_VALIDITY, COMPOSITE_VALIDITY })).not.toMatch(/manuscdn|manus-storage|\/api\/img\//);
  });
});
