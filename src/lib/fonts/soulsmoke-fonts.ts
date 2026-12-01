import localFont from "next/font/local";

// SoulSmoke (/soul-smoke) faces, the same four the SoulSmoke app loaded from Google Fonts
// (Cinzel Decorative titles, Cinzel headings, Cormorant body, Special Elite mono), plus Inter for
// its "Aficionado" reading mode. Only the /soul-smoke layout imports this file, so no other page
// loads these fonts. The CSS variables are read by src/app/soul-smoke/soulsmoke.css.

const cinzelDecorative = localFont({
  // Cinzel Decorative, self-hosted (Google's latin files)
  src: [
    { path: "./files/cinzel-decorative/cinzel-decorative-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/cinzel-decorative/cinzel-decorative-latin-normal-700.woff2", weight: "700", style: "normal" },
    { path: "./files/cinzel-decorative/cinzel-decorative-latin-normal-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-ss-cinzel-decorative",
  display: "swap",
});

const cinzel = localFont({
  // Cinzel, self-hosted (Google's latin files)
  src: [
    { path: "./files/cinzel/cinzel-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/cinzel/cinzel-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/cinzel/cinzel-latin-normal-600.woff2", weight: "600", style: "normal" },
    { path: "./files/cinzel/cinzel-latin-normal-700.woff2", weight: "700", style: "normal" },
    { path: "./files/cinzel/cinzel-latin-normal-800.woff2", weight: "800", style: "normal" },
    { path: "./files/cinzel/cinzel-latin-normal-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-ss-cinzel",
  display: "swap",
  preload: false,
});

const cormorant = localFont({
  // Cormorant, self-hosted (Google's latin files)
  src: [
    { path: "./files/cormorant/cormorant-latin-italic-300.woff2", weight: "300", style: "italic" },
    { path: "./files/cormorant/cormorant-latin-italic-400.woff2", weight: "400", style: "italic" },
    { path: "./files/cormorant/cormorant-latin-italic-500.woff2", weight: "500", style: "italic" },
    { path: "./files/cormorant/cormorant-latin-italic-600.woff2", weight: "600", style: "italic" },
    { path: "./files/cormorant/cormorant-latin-italic-700.woff2", weight: "700", style: "italic" },
    { path: "./files/cormorant/cormorant-latin-normal-300.woff2", weight: "300", style: "normal" },
    { path: "./files/cormorant/cormorant-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/cormorant/cormorant-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/cormorant/cormorant-latin-normal-600.woff2", weight: "600", style: "normal" },
    { path: "./files/cormorant/cormorant-latin-normal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ss-cormorant",
  display: "swap",
});

const specialElite = localFont({
  // Special Elite, self-hosted (Google's latin files)
  src: [
    { path: "./files/special-elite/special-elite-latin-normal-400.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-ss-special-elite",
  display: "swap",
  preload: false,
});

const inter = localFont({
  // Inter, self-hosted (Google's latin files)
  src: [
    { path: "./files/inter/inter-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/inter/inter-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/inter/inter-latin-normal-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-ss-inter",
  display: "swap",
  preload: false,
});

export const soulsmokeFontVariables = `${cinzelDecorative.variable} ${cinzel.variable} ${cormorant.variable} ${specialElite.variable} ${inter.variable}`;
