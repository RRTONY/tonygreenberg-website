import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  formatLifeCurrency,
  gradeColor,
  InvestmentLifePage,
  valueScoreBox,
  valueScoreColor,
} from "@/components/brockfolio/pages/investment-life";
import {
  artCollection,
  brockFirsts,
  bucketList,
  investmentLifePress,
  lifetimeInvestments,
  loans,
  politicalCampaigns,
} from "@/lib/content/brockfolio/pages/investment-life";

describe("InvestmentLifePage", () => {
  it("opens on the overview and shows every tab's data", async () => {
    render(<InvestmentLifePage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Investment Life of Brock Pierce");
    expect(screen.getByText("Investment Grade Distribution")).toBeInTheDocument();
    const user = userEvent.setup();
    const checks: [string, string][] = [
      ["All Investments", lifetimeInvestments[0].name],
      ["Brock's Firsts", brockFirsts[0].achievement],
      ["Bucket List", bucketList[0].goal],
      ["Loans", loans[0].borrower],
      ["Art Collection", artCollection[0].title],
      ["Press Coverage", investmentLifePress[0].title],
      ["Political History", politicalCampaigns[0].office],
    ];
    for (const [tab, text] of checks) {
      await user.click(screen.getByRole("tab", { name: tab }));
      expect(screen.getAllByText(text).length).toBeGreaterThan(0);
    }
  });

  it("sorts the press newest first", () => {
    const dates = investmentLifePress.map((a) => new Date(a.date).getTime());
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });

  it("formats and colors like the app", () => {
    expect(formatLifeCurrency(2_500_000_000)).toBe("$2.5B");
    expect(formatLifeCurrency(2_500_000)).toBe("$2.5M");
    expect(formatLifeCurrency(2_500)).toBe("$3K");
    expect(formatLifeCurrency(250)).toBe("$250");
    expect(gradeColor("A+")).toContain("emerald");
    expect(gradeColor("B")).toContain("cyan");
    expect(gradeColor("C")).toContain("amber");
    expect(gradeColor("D")).toContain("orange");
    expect(gradeColor("F")).toContain("red");
    expect([8, 2, -3, -8].map(valueScoreColor)).toEqual(["text-emerald-400", "text-cyan-400", "text-amber-400", "text-red-400"]);
    expect([8, 2, -3, -8].map(valueScoreBox).every((c) => c.startsWith("border-"))).toBe(true);
  });
});
