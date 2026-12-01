#!/usr/bin/env node
// Brockfolio leak check (docs/ai/project_brockfolio_port.md).
//
// 1. Collects distinctive string literals (names, quotes, dollar figures) from the server-only
//    portfolio data in src/lib/content/brockfolio/**.
// 2. Greps every file under .next/static (the JavaScript and CSS any visitor can download) for them.
// 3. With --base=<url> (a running `pnpm start`), requests every /brockfolio route signed out and
//    checks: 307 to /login?next=..., Cache-Control private + no-store, X-Robots-Tag noindex, and
//    none of the literals in the response body.
//
// Usage: pnpm build && node scripts/check-brockfolio-leaks.mjs [--base=http://localhost:3000]
// Exits 1 on any hit or failed header check.

import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const base = process.argv.find((a) => a.startsWith("--base="))?.slice(7);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// String literals without interpolation. "Distinctive" = a dollar figure, or at least 12
// characters containing a capitalised word (names, places, quotes, headlines). Short generic labels
// ("Active", "Real Estate") are skipped: they also appear in ordinary UI code.
const LITERAL = /"((?:[^"\\\n]|\\.){6,})"|'((?:[^'\\\n]|\\.){6,})'|`([^`$\\\n]{6,})`/g;
const literals = new Set();
for (const file of walk(path.join(root, "src/lib/content/brockfolio"))) {
  if (!file.endsWith(".ts")) continue;
  const src = readFileSync(file, "utf8")
    .split("\n")
    .filter((l) => !/^\s*(\/\/|\*|\/\*|import )/.test(l))
    .join("\n");
  for (const m of src.matchAll(LITERAL)) {
    const s = (m[1] ?? m[2] ?? m[3]).replace(/\\(.)/g, "$1");
    const dollar = /\$\d[\d.,]*\s?(?:[KMB]|million|billion)/i.test(s);
    if (dollar || (s.length >= 12 && /[A-Z][a-z]/.test(s) && /\s/.test(s))) literals.add(s);
  }
}
// Drop literals the rest of the site also uses (place names, "Supply chain"...): a hit on those
// says nothing about Brockfolio.
const elsewhere = walk(path.join(root, "src"))
  .filter((f) => /\.(ts|tsx|md|json)$/.test(f) && !f.includes(`${path.sep}brockfolio`))
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");
// Generic category labels the client components need as style-map keys or checklist labels
// (investment types, property and company statuses, document names). They describe no company, person or figure.
const GENERIC = new Set(["Convertible Note", "Exit Planned", "409A Valuation", "Board Minutes", "Under Renovation", "In Litigation"]);
const list = [...literals].filter((s) => !elsewhere.includes(s) && !GENERIC.has(s));
console.log(`literals: ${list.length} (of ${literals.size}; the rest also appear outside Brockfolio)`);

let failures = 0;

const staticFiles = walk(path.join(root, ".next/static")).filter((f) => /\.(js|css|json|txt|html)$/.test(f));
let staticHits = 0;
for (const f of staticFiles) {
  const body = readFileSync(f, "utf8");
  for (const s of list) {
    if (body.includes(s) || body.includes(JSON.stringify(s).slice(1, -1))) {
      staticHits++;
      console.log(`STATIC HIT ${path.relative(root, f)}: ${s.slice(0, 80)}`);
    }
  }
}
console.log(`static files: ${staticFiles.length}, hits: ${staticHits}`);
failures += staticHits;

if (base) {
  const appDir = path.join(root, "src/app/brockfolio");
  const routes = new Set(["/brockfolio", "/brockfolio/share/abcdefghijklmnopqrstuvwxyz012345"]);
  for (const f of walk(appDir)) {
    if (!f.endsWith("page.tsx")) continue;
    const rel = path.relative(appDir, path.dirname(f)).split(path.sep).filter((s) => !/^\(.*\)$/.test(s));
    if (rel.some((s) => s.startsWith("["))) continue;
    routes.add(`/brockfolio${rel.length ? `/${rel.join("/")}` : ""}`);
  }
  // Every app path the catch-all still answers.
  const nav = readFileSync(path.join(root, "src/components/brockfolio/nav.ts"), "utf8");
  for (const m of nav.matchAll(/^\s+"(\/[a-z-]+)": "/gm)) routes.add(`/brockfolio${m[1]}`);

  let bodyHits = 0;
  for (const route of [...routes].sort()) {
    const res = await fetch(base + route, { redirect: "manual" });
    const body = await res.text();
    const loc = res.headers.get("location") ?? "";
    const cc = res.headers.get("cache-control") ?? "";
    const robots = res.headers.get("x-robots-tag") ?? "";
    const publicPage = route === "/brockfolio/no-access" || route === "/brockfolio/expired" || route.startsWith("/brockfolio/share/");
    const redirectOk = publicPage || (res.status === 307 && loc.includes(`/login?next=${encodeURIComponent(route)}`));
    const headersOk = /private/.test(cc) && /no-store/.test(cc) && /noindex/.test(robots);
    const hits = list.filter((s) => body.includes(s));
    for (const h of hits) console.log(`  BODY HIT ${route}: ${h.slice(0, 80)}`);
    bodyHits += hits.length;
    if (!redirectOk || !headersOk || hits.length) failures++;
    console.log(
      `${redirectOk && headersOk && !hits.length ? "ok  " : "FAIL"} ${res.status} ${route} -> ${loc || "-"} | ${cc} | ${robots} | hits ${hits.length}`,
    );
  }
  console.log(`routes: ${routes.size}, body hits: ${bodyHits}`);
}

process.exit(failures ? 1 : 0);
