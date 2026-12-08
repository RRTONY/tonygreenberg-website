// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/jetblue-velvet-rope/route";
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";
import { REVIEW_COOKIE, makeReviewCookie } from "@/lib/review-gate";

const URL_ = "https://tonygreenberg.com/jetblue-velvet-rope";
const ARTICLE = '<!doctype html><html><meta charset="utf-8"><title>JetBlue Put Tuesday</title><main>SECRET-BODY</main></html>';
const CRAWLERS = [
  "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
  "Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)",
  "LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)",
];

function mockStorage(result: { data: Blob | null; error: unknown }) {
  const download = vi.fn(async () => result);
  const from = vi.fn(() => ({ download }));
  vi.mocked(createServiceRoleClient).mockReturnValue({ storage: { from } } as never);
  return { download, from };
}
const get = (headers: Record<string, string> = {}) => GET(new Request(URL_, { headers }));
const post = (pw: string, headers: Record<string, string> = {}) => {
  const body = new URLSearchParams({ password: pw });
  return POST(new Request(URL_, { method: "POST", body, headers }));
};
const expectPrivateHeaders = (r: Response) => {
  expect(r.headers.get("x-robots-tag")).toBe("noindex, nofollow, noarchive");
  expect(r.headers.get("cache-control")).toBe("private, no-store");
  expect(r.headers.get("referrer-policy")).toBe("no-referrer");
};

describe("/jetblue-velvet-rope", () => {
  beforeEach(() => {
    vi.stubEnv("REVIEW_PASSWORD", "open-review");
    vi.mocked(isServiceRoleConfigured).mockReturnValue(true);
  });
  afterEach(() => vi.unstubAllEnvs());

  it("with no cookie returns the form only, never touching storage", async () => {
    const { download } = mockStorage({ data: new Blob([ARTICLE]), error: null });
    const r = await get();
    const html = await r.text();
    expect(r.status).toBe(200);
    expect(html).toContain("<title>Review</title>");
    expect(html).not.toMatch(/jetblue|velvet|SECRET-BODY|og:/i);
    expectPrivateHeaders(r);
    expect(download).not.toHaveBeenCalled();
  });

  it.each(CRAWLERS)("crawler %s gets the same form", async (ua) => {
    const { download } = mockStorage({ data: new Blob([ARTICLE]), error: null });
    const r = await get({ "user-agent": ua });
    const html = await r.text();
    expect(html).toBe(await (await get()).text());
    expect(html).not.toMatch(/jetblue|velvet|SECRET-BODY|og:/i);
    expect(download).not.toHaveBeenCalled();
  });

  it("a stale or forged cookie gets the form", async () => {
    mockStorage({ data: new Blob([ARTICLE]), error: null });
    const r = await get({ cookie: `${REVIEW_COOKIE}=9999999999.deadbeef` });
    expect(await r.text()).toContain("<title>Review</title>");
  });

  it("with a valid cookie serves the stored article with private headers and a robots tag", async () => {
    const { from, download } = mockStorage({ data: new Blob([ARTICLE]), error: null });
    const r = await get({ cookie: `${REVIEW_COOKIE}=${makeReviewCookie()}` });
    const html = await r.text();
    expect(r.status).toBe(200);
    expect(html).toContain("SECRET-BODY");
    expect(html).toContain('<meta name="robots" content="noindex, nofollow, noarchive">');
    expectPrivateHeaders(r);
    expect(from).toHaveBeenCalledWith("review-private");
    expect(download).toHaveBeenCalledWith("jetblue-velvet-rope.html");
  });

  it("with REVIEW_PASSWORD unset nobody gets the article", async () => {
    const cookie = `${REVIEW_COOKIE}=${makeReviewCookie()}`;
    vi.unstubAllEnvs();
    mockStorage({ data: new Blob([ARTICLE]), error: null });
    expect(await (await get({ cookie })).text()).not.toContain("SECRET-BODY");
    vi.useFakeTimers();
    const p = post("");
    await vi.runAllTimersAsync();
    expect((await p).status).toBe(401);
    vi.useRealTimers();
  });

  it("503s without leaking when storage fails or is not configured", async () => {
    const cookie = { cookie: `${REVIEW_COOKIE}=${makeReviewCookie()}` };
    mockStorage({ data: null, error: { message: "boom" } });
    const bad = await get(cookie);
    expect(bad.status).toBe(503);
    expect(await bad.text()).toBe("Unavailable");
    vi.mocked(isServiceRoleConfigured).mockReturnValue(false);
    expect((await get(cookie)).status).toBe(503);
  });

  it("a wrong password fails after a short delay and sets no cookie", async () => {
    vi.useFakeTimers();
    const p = post("nope");
    await vi.advanceTimersByTimeAsync(800);
    const r = await p;
    vi.useRealTimers();
    expect(r.status).toBe(401);
    expect(r.headers.get("set-cookie")).toBeNull();
    expect(await r.text()).toContain("Incorrect password");
    expectPrivateHeaders(r);
  });

  it("the right password redirects back and sets a path-scoped HttpOnly cookie", async () => {
    const r = await post("open-review", { "x-forwarded-proto": "https" });
    expect(r.status).toBe(303);
    expect(r.headers.get("location")).toBe("/jetblue-velvet-rope");
    const c = r.headers.get("set-cookie")!;
    expect(c).toContain(`${REVIEW_COOKIE}=`);
    expect(c).toContain("Path=/jetblue-velvet-rope");
    expect(c).toMatch(/HttpOnly/);
    expect(c).toMatch(/Secure/);
    expect((await post("open-review")).headers.get("set-cookie")).not.toMatch(/Secure/);
  });

  it("a POST with no form body counts as a wrong password", async () => {
    vi.useFakeTimers();
    const p = POST(new Request(URL_, { method: "POST", body: "{bad", headers: { "content-type": "application/json" } }));
    await vi.runAllTimersAsync();
    expect((await p).status).toBe(401);
    vi.useRealTimers();
  });
});
