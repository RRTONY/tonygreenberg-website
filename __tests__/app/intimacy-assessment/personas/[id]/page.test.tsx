import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import { pageProps, renderServer } from "@tests/helpers/render";
import Page, { dynamicParams, generateMetadata, generateStaticParams } from "@/app/intimacy-assessment/personas/[id]/page";

vi.mock("@/components/intimacy-assessment/pages/personas", () => ({
  UiiaPersonas: ({ initialId }: { initialId: string }) => <div data-testid="page">{initialId}</div>,
}));

describe("/intimacy-assessment/personas/[id]", () => {
  it("builds the three personas statically and nothing else", () => {
    expect(generateStaticParams()).toEqual([{ id: "sarah" }, { id: "marcus" }, { id: "jordan" }]);
    expect(dynamicParams).toBe(false);
  });

  it("opens the profiles page on that persona, with its own title and description", async () => {
    const meta = await generateMetadata(pageProps({ id: "marcus" }));
    expect(meta.title).toEqual({ absolute: "Marcus Taylor, 41, Software Architect | UIIA" });
    expect(String(meta.description)).toMatch(/^Dismissive-Avoidant, Exploring Non-Monogamy/);
    expect(meta.alternates?.canonical).toBe("/intimacy-assessment/personas/marcus");
    const { container } = await renderServer(Page(pageProps({ id: "marcus" })));
    expect(screen.getByTestId("page")).toHaveTextContent("marcus");
    expect(container.querySelector('script[type="application/ld+json"]')).not.toBeNull();
  });

  it("is a 404 for an unknown persona", async () => {
    expect(await generateMetadata(pageProps({ id: "nobody" }))).toEqual({});
    await expect(Page(pageProps({ id: "nobody" }))).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
