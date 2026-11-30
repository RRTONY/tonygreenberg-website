import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  CitationsTab,
  CorrectionalTab,
  CrisisTab,
  DimensionsTab,
  MethodologyPage,
  OverviewTab,
  SentimentTab,
  UHNWFrameworksTab,
} from "@/components/brockfolio/pages/methodology";
import {
  citations,
  correctionalActions,
  epsteinCrisisAssessment,
  methodologyDescriptions,
  uhnwFrameworks,
} from "@/lib/content/brockfolio/methodology-data";
import { dimensionsByWeight, methodologyCopy, methodologyScores, sentimentByCompound } from "@/lib/content/brockfolio/pages/methodology";

describe("MethodologyPage", () => {
  it("renders the header, score banner and the overview tab first", () => {
    render(<MethodologyPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Credibility Measurement Index" })).toBeInTheDocument();
    expect(screen.getByText(String(methodologyScores.composite))).toBeInTheDocument();
    expect(screen.getByText(methodologyCopy.preCrisisNote)).toBeInTheDocument();
    expect(screen.getByText(methodologyDescriptions.overview)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View Reputation Dashboard/ })).toHaveAttribute("href", "/brockfolio/reputation");
  });

  it("switches tabs", async () => {
    render(<MethodologyPage />);
    await userEvent.click(screen.getByRole("tab", { name: /Academic Citations/ }));
    expect(screen.getByText(citations[0].title)).toBeInTheDocument();
  });
});

describe("Methodology tabs", () => {
  it("overview marks the current score range", () => {
    render(<OverviewTab />);
    expect(screen.getByText("← Current")).toBeInTheDocument();
    expect(screen.getByText(methodologyDescriptions.limitations)).toBeInTheDocument();
  });

  it("dimensions show weights and open a card", () => {
    render(<DimensionsTab />);
    const d = dimensionsByWeight[0];
    expect(screen.getByText(`${d.weight}% weight`, { exact: false })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(d.name) }));
    expect(screen.getByText(d.rationale)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(d.name) }));
    expect(screen.queryByText(d.rationale)).toBeNull();
  });

  it("sentiment lists every article", () => {
    render(<SentimentTab />);
    for (const a of sentimentByCompound) expect(screen.getAllByText(a.title).length).toBeGreaterThan(0);
    expect(screen.getByText(methodologyCopy.sourceTiers.t1)).toBeInTheDocument();
  });

  it("crisis shows the assessment and its actions", () => {
    render(<CrisisTab />);
    expect(screen.getByText(epsteinCrisisAssessment.crisisType)).toBeInTheDocument();
    for (const a of epsteinCrisisAssessment.responseActions) expect(screen.getByText(a.action)).toBeInTheDocument();
  });

  it("correctional lists actions by category", () => {
    render(<CorrectionalTab />);
    expect(screen.getByText(`+${methodologyScores.totalRecoveryPotential}`)).toBeInTheDocument();
    expect(screen.getByText(correctionalActions[0].title)).toBeInTheDocument();
  });

  it("citations list every source", () => {
    render(<CitationsTab />);
    for (const c of citations) expect(screen.getAllByText(c.title).length).toBeGreaterThan(0);
    expect(screen.getByText("gdeltproject.org")).toBeInTheDocument();
  });

  it("UHNW tab features one framework and expands the others one at a time", () => {
    render(<UHNWFrameworksTab />);
    const featured = uhnwFrameworks.find((f) => f.id === methodologyCopy.featuredFrameworkId)!;
    const [first, second] = uhnwFrameworks.filter((f) => f.id !== featured.id);
    expect(screen.getByText(featured.methodology)).toBeInTheDocument();
    expect(screen.queryByText(first.methodology)).toBeNull();
    const firstBtn = screen.getByRole("button", { name: new RegExp(first.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) });
    fireEvent.click(firstBtn);
    expect(screen.getByText(first.methodology)).toBeInTheDocument();
    const secondBtn = screen.getByRole("button", { name: new RegExp(second.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) });
    fireEvent.click(secondBtn);
    expect(screen.queryByText(first.methodology)).toBeNull();
    expect(within(secondBtn.parentElement!).getByText("Learn more")).toBeInTheDocument();
    fireEvent.click(secondBtn);
    expect(screen.queryByText(second.methodology)).toBeNull();
  });
});
