import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ShareButton } from "@/components/intimacy-assessment/share-button";

const URL = `${window.location.origin}/intimacy-assessment/assessment`;

function setNavigator(key: "share" | "clipboard", value: unknown) {
  Object.defineProperty(navigator, key, { value, configurable: true, writable: true });
}

describe("ShareButton", () => {
  afterEach(() => {
    setNavigator("share", undefined);
    vi.useRealTimers();
  });

  it("uses the phone's share sheet with the assessment link (never results)", async () => {
    const share = vi.fn(async () => {});
    setNavigator("share", share);
    render(<ShareButton />);
    await userEvent.setup().click(screen.getByRole("button", { name: /Share Assessment/ }));
    expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: URL, title: "Unified Intimacy Intelligence Assessment" }));
    expect(screen.queryByText("Link Copied")).not.toBeInTheDocument();
  });

  it("falls back to copying the link, then resets the label", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    setNavigator("share", vi.fn(async () => Promise.reject(new Error("cancel"))));
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<ShareButton />);
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    await user.click(screen.getByRole("button", { name: /Share Assessment/ }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining(URL));
    expect(screen.getByText("Link Copied")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(2600);
    });
    expect(screen.getByText("Share Assessment")).toBeInTheDocument();
  });

  it("asks the visitor to copy it by hand when the clipboard fails", async () => {
    const user = userEvent.setup();
    render(<ShareButton />);
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
    const prompt = vi.spyOn(window, "prompt").mockReturnValue(null);
    await user.click(screen.getByRole("button", { name: /Share Assessment/ }));
    expect(prompt).toHaveBeenCalledWith("Copy this link to share:", URL);
  });
});
