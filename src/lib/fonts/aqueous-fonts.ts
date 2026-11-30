import localFont from "next/font/local";

// Aqueous (/aqueous) faces, the same three the Aqueous Manus app loaded from Google Fonts in its
// index.html: Cormorant Garamond (headings, the logo), DM Sans (body) and JetBrains Mono (`.font-data`
// numbers). next/font instead of the <link>. Only the /aqueous layout imports this file.

const cormorant = localFont({
  // Cormorant Garamond, self-hosted (Google's latin files)
  src: [
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-italic-400.woff2", weight: "400", style: "italic" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-italic-500.woff2", weight: "500", style: "italic" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-italic-600.woff2", weight: "600", style: "italic" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-italic-700.woff2", weight: "700", style: "italic" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-normal-600.woff2", weight: "600", style: "normal" },
    { path: "./files/cormorant-garamond/cormorant-garamond-latin-normal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-aq-cormorant",
  display: "swap",
});

// DM Sans is self-hosted (the same Google "latin" variable files, weights 300-700, normal + italic,
// SIL OFL, see files/dm-sans/OFL.txt) because Next 16's Turbopack Google-font loader failed on it on
// Netlify builds of the Intimacy Assessment branch (2026-11-30, "next/font/google queries have exactly one
// entry"). Same CSS variable, so the Aqueous pages look identical.
const dmSans = localFont({
  src: [
    { path: "./files/dm-sans/dm-sans-latin-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./files/dm-sans/dm-sans-latin-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-aq-dm-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const jetbrains = localFont({
  // JetBrains Mono, self-hosted (Google's latin files)
  src: [
    { path: "./files/jetbrains-mono/jetbrains-mono-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/jetbrains-mono/jetbrains-mono-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/jetbrains-mono/jetbrains-mono-latin-normal-600.woff2", weight: "600", style: "normal" },
    { path: "./files/jetbrains-mono/jetbrains-mono-latin-normal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-aq-mono",
  display: "swap",
});

export const aqueousFontVariables = `${cormorant.variable} ${dmSans.variable} ${jetbrains.variable}`;
