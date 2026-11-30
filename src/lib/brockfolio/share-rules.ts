import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// Time-limited share links (/brockfolio/share/<token>): the pure rules, kept apart from Supabase so
// they can be unit-tested. Ported from the Manus app's accessToken router (server/routers.ts):
// a random token, a password, a view limit (default 6) and an expiry (default 7 days). Changes:
// - the password is stored as a salted scrypt hash (the app stored it in plain text, "In production,
//   hash this"), and compared in constant time;
// - the token is checked against a strict format before it reaches the database;
// - nothing from the dashboard is sent until the password is right: the locked screen shows only
//   what the app's did (views left, expiry date).

export const SHARE_DEFAULT_MAX_VIEWS = 6;
export const SHARE_DEFAULT_EXPIRES_DAYS = 7;
/** How long a correct password keeps the shared view open in that browser. */
export const SHARE_GRANT_MS = 60 * 60 * 1000;
/** Wrong passwords from one IP before it is blocked (the owner can unblock it in Session Analytics). */
export const SHARE_MAX_FAILED_ATTEMPTS = 5;

const TOKEN_RE = /^[A-Za-z0-9_-]{24,64}$/;

export function isValidShareToken(token: unknown): token is string {
  return typeof token === "string" && TOKEN_RE.test(token);
}

/** 32 URL-safe characters, like the app's nanoid(32). */
export function newShareToken(): string {
  return randomBytes(24).toString("base64url");
}

export function newGrantId(): string {
  return randomBytes(24).toString("base64url");
}

export function hashSharePassword(password: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 32);
  return `scrypt:${salt.toString("hex")}:${hash.toString("hex")}`;
}

export function verifySharePassword(password: string, stored: string | null | undefined): boolean {
  if (!stored) return false;
  const [scheme, saltHex, hashHex] = stored.split(":");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  if (expected.length !== 32) return false;
  const actual = scryptSync(password, Buffer.from(saltHex, "hex"), 32);
  return timingSafeEqual(actual, expected);
}

export type ShareTokenRecord = {
  is_active: boolean;
  expires_at: string;
  max_views: number;
  current_views: number;
};

export type ShareTokenState = "not-found" | "revoked" | "expired" | "exhausted" | "active";

export function shareTokenState(record: ShareTokenRecord | null | undefined, now: number): ShareTokenState {
  if (!record) return "not-found";
  if (!record.is_active) return "revoked";
  const expires = Date.parse(record.expires_at);
  if (Number.isNaN(expires) || now >= expires) return "expired";
  if (record.current_views >= record.max_views) return "exhausted";
  return "active";
}

export type ShareLinkInput = { password: string; maxViews: number; expiresInDays: number; label?: string };

/** Same limits as the app's zod schema: password ≥ 4, 1-100 views, 1-365 days, label ≤ 255. */
export function validateShareLinkInput(input: Partial<ShareLinkInput>): string | null {
  if (typeof input.password !== "string" || input.password.length < 4 || input.password.length > 200) {
    return "Use a password of at least 4 characters.";
  }
  if (!Number.isInteger(input.maxViews) || (input.maxViews as number) < 1 || (input.maxViews as number) > 100) {
    return "Views must be a whole number from 1 to 100.";
  }
  if (!Number.isInteger(input.expiresInDays) || (input.expiresInDays as number) < 1 || (input.expiresInDays as number) > 365) {
    return "Expiry must be 1 to 365 days.";
  }
  if (input.label !== undefined && (typeof input.label !== "string" || input.label.length > 255)) {
    return "Keep the label under 255 characters.";
  }
  return null;
}
