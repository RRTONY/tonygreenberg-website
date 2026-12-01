import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { formatNumber, formatSocialCurrency, scoreColor, SentimentBadge, SocialImpactPage } from "@/components/brockfolio/pages/social-impact";
import { dealFlow, dueDiligenceItems, investmentApplications, portfolioESG, pressWithInvestment } from "@/lib/content/brockfolio/pages/social-impact";

vi.mock("@/components/brockfolio/pages/social-impact-client", () => ({
  MissionQuoteBanner: () => <div data-testid="quote" />,
  EsgDistributionChart: () => <div data-testid="pie" />,
  EsgScoresChart: () => <div data-testid="bars" />,
  DeclineForm: () => <div data-testid="decline" />,
}));

describe("SocialImpactPage", () => {
  it("renders the hero and every tab", async () => {
    render(<SocialImpactPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Social Impact & Deal Flow" })).toBeInTheDocument();
    expect(screen.getByTestId("quote")).toBeInTheDocument();
    expect(screen.getByText(portfolioESG[0].investmentName)).toBeInTheDocument();
    const user = userEvent.setup();
    const checks: [string, string][] = [
      ["PR & Reputation", pressWithInvestment[0].title],
      ["Deal Flow", dealFlow[0].companyName],
      ["Due Diligence", dueDiligenceItems[0].investmentName],
      ["Applications", investmentApplications[0].companyName],
      ["Portfolio Marketing", "Media Inquiries"],
    ];
    for (const [tab, text] of checks) {
      await user.click(screen.getByRole("tab", { name: tab }));
      expect(screen.getAllByText(text).length).toBeGreaterThan(0);
    }
    await user.click(screen.getByRole("tab", { name: "Deal Flow" }));
    expect(screen.getByTestId("decline")).toBeInTheDocument();
  });

  it("formats and colors like the app", () => {
    expect(formatNumber(2_500_000)).toBe("2.5M");
    expect(formatNumber(2_500)).toBe("3K");
    expect(formatNumber(250)).toBe("250");
    expect(formatSocialCurrency(-2_500_000)).toBe("$-2.5M");
    expect(formatSocialCurrency(25_000)).toBe("$25K");
    expect(formatSocialCurrency(250)).toBe("$250");
    expect([90, 70, 40].map(scoreColor)).toEqual(["text-emerald-600", "text-amber-600", "text-rose-600"]);
    for (const s of ["Positive", "Negative", "Neutral"]) {
      render(<SentimentBadge sentiment={s} />);
      expect(screen.getByText(s)).toBeInTheDocument();
    }
  });
});
