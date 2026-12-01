import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import {
  DocumentChecklistView,
  DocumentProgress,
  FitBadge,
  fitBadgeGrade,
  fitGrade,
  PortfolioFitScore,
  RiskMeter,
  SynergyBadge,
  SynergyNetwork,
  TrustBadge,
} from "@/components/brockfolio/pages/impact-parts";
import { portfolioData } from "@/lib/content/brockfolio/portfolio-data";

describe("impact parts", () => {
  it("grades fit scores across every band", () => {
    for (const s of [95, 85, 75, 65, 55, 30]) {
      expect(fitBadgeGrade(s).grade).toBeTruthy();
      expect(fitGrade(s).grade).toBeTruthy();
    }
  });

  it("renders every small display at low, mid and high scores", () => {
    for (const s of [20, 55, 90]) {
      const { container } = render(
        <>
          <TrustBadge score={s} />
          <RiskMeter score={s / 10} />
          <RiskMeter score={s} />
          <SynergyBadge score={s} connections={3} />
          <DocumentProgress completeness={s} />
          <FitBadge fitScore={s} />
          <PortfolioFitScore trustScore={s} synergyScore={s} documentCompleteness={s} />
        </>,
      );
      expect(container.textContent).not.toBe("");
    }
  });

  it("renders the checklist and synergy network for real investments", () => {
    for (const inv of portfolioData.slice(0, 4)) {
      const { container } = render(
        <>
          <DocumentChecklistView documents={inv.documents} completeness={inv.documentCompleteness} />
          <SynergyNetwork investment={inv} allInvestments={portfolioData} />
        </>,
      );
      expect(container.textContent).not.toBe("");
    }
  });
});
