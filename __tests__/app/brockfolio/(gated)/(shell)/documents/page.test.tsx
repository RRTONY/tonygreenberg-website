import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Route, { metadata } from "@/app/brockfolio/(gated)/(shell)/documents/page";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";

vi.mock("@/lib/brockfolio/access", () => ({ requireBrockfolioAccess: vi.fn() }));
vi.mock("@/components/brockfolio/pages/documents", () => ({ DocumentsPage: () => <div data-testid="page" /> }));

describe("/brockfolio/documents route", () => {
  it("is private and runs the gate before rendering", async () => {
    expect(metadata.robots).toMatchObject({ index: false });
    const { getByTestId } = render(await Route());
    expect(requireBrockfolioAccess).toHaveBeenCalledWith("/brockfolio/documents");
    expect(getByTestId("page")).toBeInTheDocument();
  });

  it("renders nothing when the gate redirects", async () => {
    vi.mocked(requireBrockfolioAccess).mockRejectedValueOnce(new Error("NEXT_REDIRECT:/login"));
    await expect(Route()).rejects.toThrow("NEXT_REDIRECT");
  });
});
