"use client";

import { StepIntro } from "@/components/intimacy-assessment/assessment/components/step-intro";
import { StepQuestions } from "@/components/intimacy-assessment/assessment/components/step-questions";
import { useAssessment, type AssessmentFlow } from "@/components/intimacy-assessment/assessment/hook/use-assessment";

// The UIIA assessment (the app's client/src/pages/Assessment.tsx, 2026-12-01) as a step registry
// (CONTRIBUTING rule 19): 1 = intro, 2 = the 15 questions. State and actions live in hook/use-assessment.ts.

const STEPS: Record<AssessmentFlow["step"], (props: { flow: AssessmentFlow }) => React.ReactNode> = {
  1: StepIntro,
  2: StepQuestions,
};

export function UiiaAssessment() {
  const flow = useAssessment();
  const Step = STEPS[flow.step];
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Step flow={flow} />
    </div>
  );
}
