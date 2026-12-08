import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  REVIEW_COOKIE,
  ensureRobotsMeta,
  isValidReviewCookie,
  lockedPageHtml,
  makeReviewCookie,
  readCookie,
  reviewPasswordMatches,
} from "@/lib/review-gate";

describe("review password", () => {
  beforeEach(() => vi.stubEnv("REVIEW_PASSWORD", "open-review"));
  afterEach(() => vi.unstubAllEnvs());

  it("passes the right password and fails a wrong or empty one", () => {
    expect(reviewPasswordMatches("open-review")).toBe(true);
    expect(reviewPasswordMatches("open-reviewX")).toBe(false);
    expect(reviewPasswordMatches("")).toBe(false);
  });

  it("is not the blog password", () => {
    vi.stubEnv("GATED_POST_PASSWORD", "blog-pw");
    expect(reviewPasswordMatches("blog-pw")).toBe(false);
  });

  it("fails closed when REVIEW_PASSWORD is unset or empty", () => {
    for (const v of [undefined, ""]) {
      if (v === undefined) vi.unstubAllEnvs();
      else vi.stubEnv("REVIEW_PASSWORD", v);
      expect(reviewPasswordMatches("")).toBe(false);
      expect(reviewPasswordMatches("anything")).toBe(false);
      expect(makeReviewCookie()).toBeNull();
      expect(isValidReviewCookie("123.abc")).toBe(false);
    }
  });
});

describe("review cookie", () => {
  beforeEach(() => vi.stubEnv("REVIEW_PASSWORD", "open-review"));
  afterEach(() => vi.unstubAllEnvs());

  it("accepts a fresh cookie", () => {
    expect(isValidReviewCookie(makeReviewCookie())).toBe(true);
  });

  it("goes stale when the password changes", () => {
    const c = makeReviewCookie();
    vi.stubEnv("REVIEW_PASSWORD", "new-password");
    expect(isValidReviewCookie(c)).toBe(false);
  });

  it("rejects expired, tampered, malformed and missing cookies", () => {
    const now = Date.now();
    const c = makeReviewCookie(now)!;
    expect(isValidReviewCookie(c, now + 8 * 24 * 3600 * 1000)).toBe(false);
    const [exp, mac] = c.split(".");
    expect(isValidReviewCookie(`${Number(exp) + 9999}.${mac}`)).toBe(false);
    expect(isValidReviewCookie(`${exp}.${mac.replace(/./, mac[0] === "a" ? "b" : "a")}`)).toBe(false);
    expect(isValidReviewCookie(`${exp}.zz`)).toBe(false);
    expect(isValidReviewCookie(`x.${mac}`)).toBe(false);
    expect(isValidReviewCookie(`${exp}.${mac}.more`)).toBe(false);
    expect(isValidReviewCookie(`${exp}`)).toBe(false);
    expect(isValidReviewCookie("")).toBe(false);
    expect(isValidReviewCookie(undefined)).toBe(false);
  });
});

describe("helpers", () => {
  it("reads one cookie from a header", () => {
    expect(readCookie(`a=1; ${REVIEW_COOKIE}=xyz; b=2`, REVIEW_COOKIE)).toBe("xyz");
    expect(readCookie("a=1", REVIEW_COOKIE)).toBeUndefined();
    expect(readCookie(null, REVIEW_COOKIE)).toBeUndefined();
  });

  it("locked page names nothing about the article", () => {
    for (const html of [lockedPageHtml(), lockedPageHtml(true)]) {
      expect(html).toContain("<title>Review</title>");
      expect(html).toContain("noindex");
      expect(html).not.toMatch(/jetblue|velvet|og:|<meta[^>]+description|canonical|twitter/i);
    }
    expect(lockedPageHtml(true)).toContain("Incorrect password");
    expect(lockedPageHtml()).not.toContain("Incorrect password");
  });

  it("adds a robots tag only when missing", () => {
    const has = '<meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><p>x</p>';
    expect(ensureRobotsMeta(has)).toBe(has);
    expect(ensureRobotsMeta('<html><meta charset="utf-8"><p>x</p>')).toContain('<meta charset="utf-8"><meta name="robots" content="noindex');
    expect(ensureRobotsMeta("<html><head><title>t</title></head>")).toContain("<head><meta name=\"robots\"");
    expect(ensureRobotsMeta("<p>x</p>")).toMatch(/^<meta name="robots"/);
  });
});
