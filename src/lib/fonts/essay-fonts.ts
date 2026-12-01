import localFont from "next/font/local";

// The four faces live's essay pages use (legacy BlogPost.tsx, checked against
// tonygreenberg.com's computed styles 2026-10-07): Libre Baskerville body,
// Cormorant Garamond italic section titles, IM Fell English for the contents
// sidebar, drop cap, summary and pull quotes, Fraunces for the hero title.
// Loaded only by app/blog/[slug] (the classes go on its wrapper), so the rest
// of the site doesn't download them. Mapped to font-essay / font-essay-heading
// / font-fell / font-fraunces in globals.css.

const libreBaskerville = localFont({
  // Libre Baskerville, self-hosted (Google's latin files)
  src: [
    { path: "./files/libre-baskerville/libre-baskerville-latin-italic-400.woff2", weight: "400", style: "italic" },
    { path: "./files/libre-baskerville/libre-baskerville-latin-italic-700.woff2", weight: "700", style: "italic" },
    { path: "./files/libre-baskerville/libre-baskerville-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/libre-baskerville/libre-baskerville-latin-normal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const cormorant = localFont({
  // Cormorant Garamond, self-hosted (Google's latin files)
  src: [
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-italic-500.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-cormorant-face",
  display: "swap",
  preload: false,
});

const imFell = localFont({
  // IM Fell English, self-hosted (Google's latin files)
  src: [
    { path: "./files/im-fell-english/im-fell-english-latin-italic-400.woff2", weight: "400", style: "italic" },
    { path: "./files/im-fell-english/im-fell-english-latin-normal-400.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-im-fell",
  display: "swap",
  preload: false,
});

const fraunces = localFont({
  // Fraunces, self-hosted (Google's latin files)
  src: [
    { path: "./files/fraunces/fraunces-latin-normal-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-fraunces-face",
  display: "swap",
});

export const essayFontVariables = `${libreBaskerville.variable} ${cormorant.variable} ${imFell.variable} ${fraunces.variable}`;
