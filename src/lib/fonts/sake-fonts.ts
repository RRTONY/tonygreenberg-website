import localFont from "next/font/local";

// Sake for Sake's Sake (/sake) faces, the four the Sake Manus app loaded from Google Fonts in its
// index.html: Cormorant Garamond (headings, the logo), Noto Sans (body), Noto Sans JP (Japanese text
// and the whole Austere look) and JetBrains Mono (scores). next/font instead of the <link>. Only the
// /sake layout imports this file. Noto Sans JP isn't preloaded: its Japanese glyphs come in
// unicode-range slices the browser fetches only when Japanese text is on screen.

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
  variable: "--font-sk-cormorant",
  display: "swap",
});

const notoSans = localFont({
  // Noto Sans, self-hosted (Google's latin files)
  src: [
    { path: "./files/noto-sans/noto-sans-latin-normal-300.woff2", weight: "300", style: "normal" },
    { path: "./files/noto-sans/noto-sans-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/noto-sans/noto-sans-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/noto-sans/noto-sans-latin-normal-600.woff2", weight: "600", style: "normal" },
    { path: "./files/noto-sans/noto-sans-latin-normal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sk-noto",
  display: "swap",
});

const notoSansJp = localFont({
  // Noto Sans JP, self-hosted (Google's latin files)
  src: [
    { path: "./files/noto-sans-jp/noto-sans-jp-latin-normal-300.woff2", weight: "300", style: "normal" },
    { path: "./files/noto-sans-jp/noto-sans-jp-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/noto-sans-jp/noto-sans-jp-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/noto-sans-jp/noto-sans-jp-latin-normal-600.woff2", weight: "600", style: "normal" },
    { path: "./files/noto-sans-jp/noto-sans-jp-latin-normal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sk-noto-jp",
  display: "swap",
  preload: false,
});

const jetbrains = localFont({
  // JetBrains Mono, self-hosted (Google's latin files)
  src: [
    { path: "./files/jetbrains-mono/jetbrains-mono-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./files/jetbrains-mono/jetbrains-mono-latin-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./files/jetbrains-mono/jetbrains-mono-latin-normal-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sk-mono",
  display: "swap",
});

export const sakeFontVariables = `${cormorant.variable} ${notoSans.variable} ${notoSansJp.variable} ${jetbrains.variable}`;
