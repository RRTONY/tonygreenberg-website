import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { AllTabTrigger, PlatformFilterItem, PlatformFilterProvider, PlatformRow } from "@/components/brockfolio/pages/reputation-client";
import { Tabs, TabsList } from "@/components/brockfolio/ui-client";

function Harness() {
  return (
    <PlatformFilterProvider>
      <Tabs defaultValue="all">
        <TabsList>
          <AllTabTrigger>All</AllTabTrigger>
        </TabsList>
      </Tabs>
      <table>
        <tbody>
          <PlatformRow platform="reddit">
            <td>reddit row</td>
          </PlatformRow>
        </tbody>
      </table>
      <PlatformFilterItem platform="reddit"><span>reddit item</span></PlatformFilterItem>
      <PlatformFilterItem platform="twitter"><span>twitter item</span></PlatformFilterItem>
    </PlatformFilterProvider>
  );
}

describe("platform filter", () => {
  it("filters to the clicked platform and clears with All", () => {
    render(<Harness />);
    expect(screen.getByText("twitter item")).toBeInTheDocument();
    fireEvent.click(screen.getByText("reddit row"));
    expect(screen.queryByText("twitter item")).toBeNull();
    expect(screen.getByText("reddit item")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "All" }));
    expect(screen.getByText("twitter item")).toBeInTheDocument();
  });

  it("works without a provider (no-op setter)", () => {
    render(
      <table>
        <tbody>
          <PlatformRow platform="x">
            <td>lonely</td>
          </PlatformRow>
        </tbody>
      </table>,
    );
    fireEvent.click(screen.getByText("lonely"));
    expect(screen.getByText("lonely")).toBeInTheDocument();
  });
});
