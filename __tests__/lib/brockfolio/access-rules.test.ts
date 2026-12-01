import { describe, expect, it } from "vitest";
import { isSessionExpired, parseEmailList, roleForEmail, SESSION_LIMIT_MS, sessionExpiresAt } from "@/lib/brockfolio/access-rules";

const env = { BROCKFOLIO_OWNER_EMAILS: " Owner@Example.com, both@x.com ", BROCKFOLIO_PARTNER_EMAILS: "partner@x.com,both@x.com,,nope" };

describe("parseEmailList", () => {
  it("trims, lowercases and drops blanks and non-emails", () => {
    expect(parseEmailList(" A@x.com, ,b@Y.COM,junk")).toEqual(["a@x.com", "b@y.com"]);
    expect(parseEmailList(undefined)).toEqual([]);
    expect(parseEmailList("")).toEqual([]);
  });
});

describe("roleForEmail", () => {
  it("gives owner, partner or null", () => {
    expect(roleForEmail("owner@example.com", env)).toBe("owner");
    expect(roleForEmail("  PARTNER@x.com ", env)).toBe("partner");
    expect(roleForEmail("stranger@x.com", env)).toBeNull();
  });
  it("prefers owner when listed twice", () => {
    expect(roleForEmail("both@x.com", env)).toBe("owner");
  });
  it("fails closed with no email or no lists", () => {
    expect(roleForEmail(null, env)).toBeNull();
    expect(roleForEmail("", env)).toBeNull();
    expect(roleForEmail("owner@example.com", {})).toBeNull();
  });
});

describe("session length", () => {
  const signedIn = "2026-12-01T10:00:00.000Z";
  const start = Date.parse(signedIn);
  it("is 20 minutes for owners and 24 hours for partners", () => {
    expect(SESSION_LIMIT_MS.owner).toBe(20 * 60 * 1000);
    expect(sessionExpiresAt("owner", signedIn)).toBe(start + 20 * 60 * 1000);
    expect(sessionExpiresAt("partner", signedIn)).toBe(start + 24 * 3600 * 1000);
  });
  it("expires exactly at the limit", () => {
    expect(isSessionExpired("owner", signedIn, start + 20 * 60 * 1000 - 1)).toBe(false);
    expect(isSessionExpired("owner", signedIn, start + 20 * 60 * 1000)).toBe(true);
    expect(isSessionExpired("partner", signedIn, start + 23 * 3600 * 1000)).toBe(false);
  });
  it("treats a missing or bad sign-in time as expired", () => {
    expect(sessionExpiresAt("partner", null)).toBe(0);
    expect(isSessionExpired("partner", "not a date", start)).toBe(true);
  });
});
