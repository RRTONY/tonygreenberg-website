import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DomainValidityList } from "@/components/intimacy-assessment/domain-validity-list";
import { DOMAIN_VALIDITY } from "@/lib/content/intimacy-assessment/assessment-data";

describe("DomainValidityList", () => {
  it("keeps every domain's data in the page, with the first open", async () => {
    const { container } = render(<DomainValidityList />);
    // all five panels are rendered (closed ones hidden), so the papers are in the HTML
    for (const id of [1, 2, 3, 4, 5]) expect(container.textContent).toContain(DOMAIN_VALIDITY[id].seminalPapers[0].title);
    const first = screen.getByRole("button", { name: /Attachment Foundation/ });
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(container.querySelector("#uiia-domain-2")).toHaveAttribute("hidden");
    expect(screen.getByRole("link", { name: /DOI: 10.1037/ })).toHaveAttribute("href", "https://doi.org/10.1037/0022-3514.78.2.350");

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /Communication & Conflict/ }));
    expect(container.querySelector("#uiia-domain-2")).not.toHaveAttribute("hidden");
    expect(container.querySelector("#uiia-domain-1")).toHaveAttribute("hidden");
    await user.click(screen.getByRole("button", { name: /Communication & Conflict/ }));
    expect(container.querySelector("#uiia-domain-2")).toHaveAttribute("hidden");
  });
});
