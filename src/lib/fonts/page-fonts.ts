import localFont from "next/font/local";

// Title faces live uses outside the essays (measured on tonygreenberg.com
// 2026-10-07): Fraunces on Kava, /akbar and /attention-theft (2026-10-09), Space Grotesk on HumanOS,
// Cormorant Garamond on /living-declaration. A page opts in by putting
// `pageFontVariables` on its wrapper and using font-fraunces / font-grotesk /
// font-cormorant; pages that don't import this file never load these fonts.
// (Essays have their own set: essay-fonts.ts.)

const fraunces = localFont({
  // Fraunces, self-hosted (Google's latin files)
  src: [
    { path: "./files/fraunces/fraunces-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/fraunces/fraunces-latin-normal-700.woff2", weight: "700", style: "normal" },
    { path: "./files/fraunces/fraunces-latin-normal-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-fraunces-face",
  display: "swap",
  preload: false,
});

const spaceGrotesk = localFont({
  // Space Grotesk, self-hosted (Google's latin files)
  src: [
    { path: "./files/space-grotesk/space-grotesk-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/space-grotesk/space-grotesk-latin-normal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: false,
});

const cormorant = localFont({
  // Cormorant Garamond, self-hosted (Google's latin files)
  src: [
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-italic-400.woff2", weight: "400", style: "italic" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-italic-500.woff2", weight: "500", style: "italic" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-italic-600.woff2", weight: "600", style: "italic" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-normal-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-cormorant-face",
  display: "swap",
  preload: false,
});

export const pageFontVariables = `${fraunces.variable} ${spaceGrotesk.variable} ${cormorant.variable}`;
