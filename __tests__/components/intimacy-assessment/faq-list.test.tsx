import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FaqList } from "@/components/intimacy-assessment/faq-list";

const faqs = [
  { q: "Is my data stored?", a: "No. It stays in your browser." },
  { q: "Can I take it with my partner?", a: "Absolutely." },
];

describe("FaqList", () => {
  it("keeps answers in the page and opens one at a time", async () => {
    const { container } = render(<FaqList faqs={faqs} />);
    expect(container.textContent).toContain("No. It stays in your browser.");
    expect(container.querySelector("#uiia-faq-0")).toHaveAttribute("hidden");
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Is my data stored?" }));
    expect(container.querySelector("#uiia-faq-0")).not.toHaveAttribute("hidden");
    await user.click(screen.getByRole("button", { name: "Can I take it with my partner?" }));
    expect(container.querySelector("#uiia-faq-0")).toHaveAttribute("hidden");
    expect(screen.getByRole("button", { name: "Can I take it with my partner?" })).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("button", { name: "Can I take it with my partner?" }));
    expect(container.querySelector("#uiia-faq-1")).toHaveAttribute("hidden");
  });
});
