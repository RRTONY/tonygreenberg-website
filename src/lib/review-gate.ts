import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// Password gate for the private review pages (M9). Separate from the blog gate
// (gated-posts.ts): its own REVIEW_PASSWORD, its own cookie, scoped to the review
// path. With REVIEW_PASSWORD unset everything fails closed (nobody gets in).
export const REVIEW_PATH = "/jetblue-velvet-rope";
export const REVIEW_COOKIE = "tg_review_jb";
export const REVIEW_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function password(): string | null {
  return process.env.REVIEW_PASSWORD || null;
}

export function reviewPasswordMatches(attempt: string): boolean {
  const secret = password();
  if (!secret) return false;
  const a = createHash("sha256").update(attempt).digest();
  const b = createHash("sha256").update(secret).digest();
  return timingSafeEqual(a, b);
}

function sign(expires: string, secret: string): string {
  return createHmac("sha256", secret).update(`review:${REVIEW_PATH}:${expires}`).digest("hex");
}

// Cookie value "<expiry seconds>.<hmac>". The HMAC key is the password, so a changed
// password makes every old cookie stale.
export function makeReviewCookie(now = Date.now()): string | null {
  const secret = password();
  if (!secret) return null;
  const expires = String(Math.floor(now / 1000) + REVIEW_MAX_AGE);
  return `${expires}.${sign(expires, secret)}`;
}

export function isValidReviewCookie(value: string | undefined | null, now = Date.now()): boolean {
  const secret = password();
  if (!secret || !value) return false;
  const [expires, mac, ...rest] = value.split(".");
  if (!expires || !mac || rest.length || !/^\d+$/.test(expires)) return false;
  if (Number(expires) * 1000 < now) return false;
  const a = Buffer.from(mac, "hex");
  const b = Buffer.from(sign(expires, secret), "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export function readCookie(header: string | null, name: string): string | undefined {
  for (const part of (header ?? "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return undefined;
}

// Locked page: nothing about the article. No title, no description, no og tags,
// and no mention of the page's own address (the form posts to the current URL).
export function lockedPageHtml(wrong = false): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow, noarchive"><title>Review</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f4ef;color:#1a1a1a;font:16px/1.4 system-ui,sans-serif}form{display:grid;gap:12px;width:min(320px,86vw)}input,button{font:inherit;padding:10px 12px;border-radius:6px;border:1px solid #bbb}button{background:#1a1a1a;color:#fff;border-color:#1a1a1a;cursor:pointer}p{margin:0;color:#b00020;font-size:14px}</style></head><body><form method="post"><label for="p">Password</label><input id="p" name="password" type="password" autocomplete="current-password" required autofocus>${wrong ? "<p role=\"alert\">Incorrect password.</p>" : ""}<button type="submit">Continue</button></form></body></html>`;
}

// The stored file already carries a robots tag; add one when it is missing.
export function ensureRobotsMeta(html: string): string {
  if (/<meta[^>]+name=["']robots["']/i.test(html)) return html;
  const tag = '<meta name="robots" content="noindex, nofollow, noarchive">';
  if (/<meta[^>]+charset[^>]*>/i.test(html)) return html.replace(/(<meta[^>]+charset[^>]*>)/i, `$1${tag}`);
  if (/<head[^>]*>/i.test(html)) return html.replace(/(<head[^>]*>)/i, `$1${tag}`);
  return tag + html;
}
