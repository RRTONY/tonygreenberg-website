import localFont from "next/font/local";

// LiquidSun (/liquid-sun) body face: Space Mono, which the LiquidSun app loaded from Google Fonts
// for its body text (index.css `font-body`). The app's link also loaded Cinzel Decorative and
// Uncial Antiqua, but no page used them, so they are not loaded here. Its headings asked for
// "Playfair Display" without loading it, so visitors saw the browser's serif; that stack is kept
// as-is in liquidsun.css. Only the /liquid-sun layout imports this file.

const spaceMono = localFont({
  // Space Mono, self-hosted (Google's latin files)
  src: [
    { path: "./files/space-mono/space-mono-latin-italic-400.woff2", weight: "400", style: "italic" },
    { path: "./files/space-mono/space-mono-latin-italic-700.woff2", weight: "700", style: "italic" },
    { path: "./files/space-mono/space-mono-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/space-mono/space-mono-latin-normal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ls-space-mono",
  display: "swap",
});

export const liquidsunFontVariables = spaceMono.variable;
