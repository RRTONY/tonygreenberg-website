import { decodeEntities } from "@/lib/admin/seo-check";

// Broken-link check for one live page (Sam's connector list, Nov 27: "QA tools:
// broken links"). Reads the page's links, pictures and media, asks each one
// whether it still answers, and sorts them into ok / broken / blocked.
// "blocked" = an outside site that refuses robots (401/403/429): not proof the
// link is dead, so a person should open it by hand.

export type LinkKind = "link" | "image" | "media";

export interface FoundLink {
  url: string;
  kind: LinkKind;
  internal: boolean;
}

export interface LinkResult extends FoundLink {
  status: number | null;
  result: "ok" | "broken" | "blocked";
  error?: string;
}

export interface LinkCheckReport {
  page: string;
  pageStatus: number;
  checked: number;
  /** Found on the page but not checked (over MAX_LINKS or out of time). */
  skipped: number;
  broken: LinkResult[];
  blocked: LinkResult[];
  okCount: number;
}

const SITE_URL = (
  process.env.MCP_SITE_ORIGIN ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://tonygreenberg.com"
).replace(/\/+$/, "");

export const MAX_LINKS = 120;
const CONCURRENCY = 12;
const TIMEOUT_MS = 8_000;
// Netlify cuts a request off at about 26s, so stop starting new checks after
// this and report the rest as skipped rather than lose the whole answer.
export const BUDGET_MS = 18_000;
const UA = "TonyGreenberg-MCP-Link-Check/1.0";

const ATTRS: [RegExp, LinkKind][] = [
  [/<a\b[^>]*?\shref=["']([^"']+)["']/gi, "link"],
  [/<img\b[^>]*?\ssrc=["']([^"']+)["']/gi, "image"],
  [/<(?:video|audio|source)\b[^>]*?\ssrc=["']([^"']+)["']/gi, "media"],
];

function isPrivateHost(host: string): boolean {
  const h = host.toLowerCase().replace(/^\[|\]$/g, "");
  return (
    h === "localhost" ||
    h.endsWith(".localhost") ||
    h.endsWith(".internal") ||
    h.endsWith(".local") ||
    /^[\d.]+$/.test(h) ||
    h.includes(":")
  );
}

// Pure: every checkable http(s) address on the page, once each, in page order.
export function extractLinks(html: string, pageUrl: string): FoundLink[] {
  const page = new URL(pageUrl);
  const seen = new Map<string, FoundLink>();
  for (const [re, kind] of ATTRS) {
    for (const m of html.matchAll(re)) {
      const raw = decodeEntities(m[1].trim());
      if (!raw || raw.startsWith("#") || /^(mailto|tel|sms|javascript|data|blob):/i.test(raw)) continue;
      let u: URL;
      try {
        u = new URL(raw, page);
      } catch {
        continue;
      }
      if (u.protocol !== "http:" && u.protocol !== "https:") continue;
      if (isPrivateHost(u.hostname)) continue;
      u.hash = "";
      const url = u.toString();
      if (!seen.has(url)) {
        seen.set(url, { url, kind, internal: u.origin === page.origin });
      }
    }
  }
  return [...seen.values()];
}

// Pure: what a status code means for the report.
export function classify(status: number | null, internal: boolean): LinkResult["result"] {
  if (status === null) return "broken";
  if (status < 400) return "ok";
  if (!internal && (status === 401 || status === 403 || status === 429 || status === 999)) {
    return "blocked";
  }
  return "broken";
}

// Node's fetch hides the real reason in err.cause.code; say it in plain words.
export function describeError(err: unknown): { error: string; answered: boolean } {
  const e = err as { name?: string; message?: string; cause?: { code?: string } };
  const code = e?.cause?.code ?? "";
  if (e?.name === "TimeoutError") return { error: "timed out", answered: false };
  if (code === "ENOTFOUND") return { error: "the domain no longer exists (no DNS)", answered: false };
  if (code === "ECONNREFUSED") return { error: "the server refused the connection", answered: false };
  if (/CERT|TLS|SSL|ERR_SSL/i.test(code)) return { error: "security certificate problem", answered: false };
  // The site did answer, just with more headers than Node accepts (Gemini).
  if (code === "UND_ERR_HEADERS_OVERFLOW") {
    return { error: "answered, but too big for an automatic check: open it by hand", answered: true };
  }
  return { error: code || e?.message || "network error", answered: false };
}

async function probe(url: string): Promise<{ status: number | null; error?: string; answered?: boolean }> {
  const go = (method: "HEAD" | "GET") =>
    fetch(url, {
      method,
      redirect: "follow",
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  try {
    let res = await go("HEAD");
    // Plenty of servers refuse HEAD but serve GET fine.
    if (res.status === 405 || res.status === 403 || res.status === 501 || res.status === 404) {
      res = await go("GET");
      await res.body?.cancel();
    }
    return { status: res.status };
  } catch (err) {
    const { error, answered } = describeError(err);
    return { status: null, error, answered };
  }
}

export async function checkPageLinks(
  path: string,
  budgetMs: number = BUDGET_MS,
): Promise<LinkCheckReport> {
  const deadline = Date.now() + budgetMs;
  const pageUrl = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const res = await fetch(pageUrl, {
    headers: { "User-Agent": UA },
    signal: AbortSignal.timeout(TIMEOUT_MS * 2),
  });
  const html = await res.text();
  const found = extractLinks(html, res.url || pageUrl);
  const todo = found.slice(0, MAX_LINKS);

  const slots: (LinkResult | undefined)[] = new Array(todo.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, todo.length) }, async () => {
      while (next < todo.length && Date.now() < deadline) {
        const i = next++;
        const { status, error, answered } = await probe(todo[i].url);
        slots[i] = {
          ...todo[i],
          status,
          result: answered && !todo[i].internal ? "blocked" : classify(status, todo[i].internal),
          ...(error ? { error } : {}),
        };
      }
    }),
  );
  const results = slots.filter((r): r is LinkResult => r !== undefined);

  return {
    page: pageUrl,
    pageStatus: res.status,
    checked: results.length,
    skipped: found.length - results.length,
    broken: results.filter((r) => r.result === "broken"),
    blocked: results.filter((r) => r.result === "blocked"),
    okCount: results.filter((r) => r.result === "ok").length,
  };
}
