import { ImageResponse } from "next/og";
import { UIIA_OG_IMAGE } from "@/lib/content/intimacy-assessment/seo";

// Share image for /intimacy-assessment/* (link previews). The UIIA app had none (its index.html set no
// og:image), so this is a card in its own look: the deep navy, the sacred-geometry mark, and its own words:
// the Home headline ("Map the invisible architecture of your intimacy", colored as on the page) and its
// og:title. Built at build time (static), 1200x630, used for Open Graph and X via UIIA_OG_IMAGE in
// src/lib/content/intimacy-assessment/seo.ts. Inline styles are how ImageResponse draws.

export const alt = UIIA_OG_IMAGE.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(160deg, #0A0E27 0%, #141a3a 60%, #0A0E27 100%)",
          color: "#E8EBF2",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="560" height="560" viewBox="0 0 32 32" style={{ position: "absolute", right: -60, top: 35, opacity: 0.35 }}>
          <circle cx="16" cy="16" r="14" fill="none" stroke="#00F0FF" strokeWidth="0.3" />
          <circle cx="16" cy="16" r="8" fill="none" stroke="#8B5CF6" strokeWidth="0.3" />
          <circle cx="16" cy="10" r="6" fill="none" stroke="#00F0FF" strokeWidth="0.15" />
          <circle cx="11" cy="19" r="6" fill="none" stroke="#00F0FF" strokeWidth="0.15" />
          <circle cx="21" cy="19" r="6" fill="none" stroke="#00F0FF" strokeWidth="0.15" />
          <circle cx="16" cy="16" r="1" fill="#00F0FF" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#00F0FF", fontSize: 24, letterSpacing: 6 }}>
          <div style={{ width: 48, height: 2, background: "#00F0FF" }} />
          10-MINUTE SCIENTIFIC FRAMEWORK
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, lineHeight: 1.05, marginTop: 28 }}>
          <div style={{ display: "flex" }}>
            Map the&nbsp;<span style={{ color: "#00F0FF" }}>invisible</span>
          </div>
          <div style={{ display: "flex" }}>
            architecture of&nbsp;<span style={{ color: "#FF6B5A" }}>your</span>
          </div>
          <div style={{ display: "flex", color: "#8B5CF6" }}>intimacy</div>
        </div>
        <div style={{ display: "flex", marginTop: 36, fontSize: 30, color: "#9AA3B5" }}>
          Unified Intimacy Intelligence Assessment · Tony Greenberg
        </div>
      </div>
    ),
    size,
  );
}
