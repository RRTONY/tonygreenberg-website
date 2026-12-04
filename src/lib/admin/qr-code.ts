import "server-only";
import QRCode from "qrcode";

// QR codes for the editing tool (Sam's connector list, Nov 27: "native share
// and QR"). Server-side only: a PNG of the link, made here, then stored in
// Sanity by the tool so it gets a permanent public address.

export const QR_MIN_PX = 300;
export const QR_MAX_PX = 2000;
export const QR_DEFAULT_PX = 1000;

export function checkQrTarget(raw: unknown): { ok: true; url: string } | { ok: false; error: string } {
  const text = String(raw ?? "").trim();
  let u: URL;
  try {
    u = new URL(text);
  } catch {
    return { ok: false, error: "url must be a full web address, e.g. https://tonygreenberg.com/thanksdoing" };
  }
  if (u.protocol !== "https:") {
    return { ok: false, error: "url must start with https:// (phones warn about plain http links)." };
  }
  if (text.length > 1000) {
    return { ok: false, error: "That link is too long for a QR code people can scan easily; use a shorter link." };
  }
  return { ok: true, url: u.toString() };
}

export function clampQrSize(raw: unknown): number {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n) || n <= 0) return QR_DEFAULT_PX;
  return Math.min(QR_MAX_PX, Math.max(QR_MIN_PX, n));
}

// Black on white with a quiet zone, error correction "M" (survives ~15% damage
// or a small logo), which is what printed cards and slides need.
export function makeQrPng(url: string, sizePx: number): Promise<Buffer> {
  return QRCode.toBuffer(url, {
    type: "png",
    width: sizePx,
    margin: 4,
    errorCorrectionLevel: "M",
    color: { dark: "#000000", light: "#ffffff" },
  });
}
