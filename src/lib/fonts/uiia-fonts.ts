import localFont from "next/font/local";

// Unified Intimacy Intelligence Assessment (/intimacy-assessment) faces, the three the UIIA Manus app loaded
// from Google Fonts in its index.html: Space Grotesk (headings, `font-display`), IBM Plex Sans (body) and
// Space Mono (labels and scores, `font-mono`). Only the /intimacy-assessment layout imports this file.
//
// Self-hosted (Google's own "latin" files, SIL OFL, licences in ./files/*/OFL.txt) rather than
// next/font/google: with these three added, Turbopack's Google-font loader failed every Netlify build
// of this branch (2026-11-30, "next/font/google queries have exactly one entry"), while main kept
// building. Same weights, styles and CSS variables as before, so the pages look the same.

const spaceGrotesk = localFont({
  src: [{ path: "./files/space-grotesk/space-grotesk-latin-normal.woff2", weight: "300 700", style: "normal" }],
  variable: "--font-uiia-grotesk",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const plexSans = localFont({
  src: [
    { path: "./files/ibm-plex-sans/ibm-plex-sans-latin-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./files/ibm-plex-sans/ibm-plex-sans-latin-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-uiia-plex",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const spaceMono = localFont({
  src: [
    { path: "./files/space-mono/space-mono-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./files/space-mono/space-mono-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-uiia-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

export const uiiaFontVariables = `${spaceGrotesk.variable} ${plexSans.variable} ${spaceMono.variable}`;
