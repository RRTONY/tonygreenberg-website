import { ImageResponse } from "next/og";

// Browser-tab icon for /intimacy-assessment/*. The UIIA app's own /favicon.ico was Manus's default, and the
// site's "G" monogram would look the same as every other page, so this is the app's sacred-geometry mark
// (the nav logo: cyan and violet rings around a cyan dot) on its deep navy. Inline styles are how
// ImageResponse draws (same as src/app/icon.tsx).
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0E27",
          borderRadius: 6,
        }}
      >
        <svg width="30" height="30" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="none" stroke="#00F0FF" strokeWidth="1.5" opacity="0.8" />
          <circle cx="16" cy="16" r="8" fill="none" stroke="#8B5CF6" strokeWidth="1.5" />
          <circle cx="16" cy="10" r="6" fill="none" stroke="#00F0FF" strokeWidth="0.8" opacity="0.5" />
          <circle cx="11" cy="19" r="6" fill="none" stroke="#00F0FF" strokeWidth="0.8" opacity="0.5" />
          <circle cx="21" cy="19" r="6" fill="none" stroke="#00F0FF" strokeWidth="0.8" opacity="0.5" />
          <circle cx="16" cy="16" r="2.5" fill="#00F0FF" />
        </svg>
      </div>
    ),
    size,
  );
}
