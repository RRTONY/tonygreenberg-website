# Fonts are self-hosted (next/font/local), not next/font/google

> Turbopack's Google-font loader fails builds at random. Every face the site uses lives in
> `src/lib/fonts/files/<family>/` and is loaded with `next/font/local`.

**What happened (2026-11-30):** PR #63 (Intimacy Assessment) failed every Netlify preview build with
`Module not found: Can't resolve '@vercel/turbopack-next/internal/font/google/font'` /
"next/font/google queries have exactly one entry" (Next 16.3.1, Turbopack). It was DM Sans (Aqueous)
on Netlify three times in a row, cache cleared or not; locally the same build then failed on Inter.
The same bug broke two production builds on 2026-11-27 and local builds since 2026-11-04 ("a
different font each run"). It's inside Turbopack's compiled font replacer, so it can't be patched
here. `next build --webpack` runs out of memory on this site. Self-hosting removes the Google-font
step from the build entirely: two clean builds back to back, 0 calls to fonts.googleapis.com.

**How the files were made:** Google's own `latin` woff2 files, fetched from the css2 API with a
Chrome user agent for exactly the weights/styles each face used (variable fonts come as one file
with a weight range like `"300 700"`). Each family folder has its licence (`OFL.txt`, or
`LICENSE.txt` for Special Elite, Apache 2.0). Same CSS variables, `display` and `preload` as before,
so pages look the same.

**Adding a face:** download the `latin` woff2 for the weights you need into
`src/lib/fonts/files/<family>/` with its licence, then
`localFont({ src: [{ path: "./files/<family>/<file>.woff2", weight: "400", style: "normal" }], variable: "--font-x", display: "swap" })`
in a `src/lib/fonts/*-fonts.ts` file. Font tests mock `next/font/local` (see `__tests__/setup.ts`
and `__tests__/lib/fonts/*.test.ts`).
