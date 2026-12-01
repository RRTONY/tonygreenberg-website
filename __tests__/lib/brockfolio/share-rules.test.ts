import { describe, expect, it } from "vitest";
import {
  hashSharePassword,
  isValidShareToken,
  newGrantId,
  newShareToken,
  shareTokenState,
  validateShareLinkInput,
  verifySharePassword,
} from "@/lib/brockfolio/share-rules";

const now = Date.parse("2026-12-01T12:00:00Z");
const live = { is_active: true, expires_at: "2026-12-08T12:00:00Z", max_views: 6, current_views: 2 };

describe("share tokens", () => {
  it("generates 32-char URL-safe tokens and grants that pass the format check", () => {
    const t = newShareToken();
    expect(t).toHaveLength(32);
    expect(isValidShareToken(t)).toBe(true);
    expect(newGrantId()).toMatch(/^[A-Za-z0-9_-]{32}$/);
  });
  it("rejects bad formats before any database lookup", () => {
    for (const bad of ["", "short", "a".repeat(65), "x".repeat(30) + "/.", "' or 1=1 --aaaaaaaaaaaaaaaa", 42, null]) {
      expect(isValidShareToken(bad)).toBe(false);
    }
  });
});

describe("share passwords", () => {
  it("hashes with a salt and verifies only the right password", () => {
    const h1 = hashSharePassword("secret1");
    const h2 = hashSharePassword("secret1");
    expect(h1).toMatch(/^scrypt:[a-f0-9]{32}:[a-f0-9]{64}$/);
    expect(h1).not.toBe(h2);
    expect(verifySharePassword("secret1", h1)).toBe(true);
    expect(verifySharePassword("secret2", h1)).toBe(false);
  });
  it("never accepts a missing or malformed hash", () => {
    expect(verifySharePassword("x", null)).toBe(false);
    expect(verifySharePassword("x", "plain-text")).toBe(false);
    expect(verifySharePassword("x", "scrypt:00:abcd")).toBe(false);
  });
});

describe("shareTokenState", () => {
  it("covers every state", () => {
    expect(shareTokenState(null, now)).toBe("not-found");
    expect(shareTokenState({ ...live, is_active: false }, now)).toBe("revoked");
    expect(shareTokenState({ ...live, expires_at: "2026-12-01T11:59:59Z" }, now)).toBe("expired");
    expect(shareTokenState({ ...live, expires_at: "garbage" }, now)).toBe("expired");
    expect(shareTokenState({ ...live, current_views: 6 }, now)).toBe("exhausted");
    expect(shareTokenState(live, now)).toBe("active");
  });
});

describe("validateShareLinkInput", () => {
  it("accepts the app's defaults and rejects out-of-range values", () => {
    expect(validateShareLinkInput({ password: "abcd", maxViews: 6, expiresInDays: 7 })).toBeNull();
    expect(validateShareLinkInput({ password: "abc", maxViews: 6, expiresInDays: 7 })).toMatch(/password/);
    expect(validateShareLinkInput({ password: "abcd", maxViews: 0, expiresInDays: 7 })).toMatch(/Views/);
    expect(validateShareLinkInput({ password: "abcd", maxViews: 6, expiresInDays: 400 })).toMatch(/Expiry/);
    expect(validateShareLinkInput({ password: "abcd", maxViews: 6, expiresInDays: 7, label: "x".repeat(256) })).toMatch(/label/);
  });
});
