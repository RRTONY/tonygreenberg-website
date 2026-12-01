"use client";

import { useEffect, useRef } from "react";
import type { ProfileResult } from "@/lib/content/intimacy-assessment/assessment-data";

// The results page's five-point radar chart, ported unchanged from the UIIA app's Results.tsx RadarChart
// (2026-12-01). Two changes: the 300px size is a class instead of a style set from the effect, and the
// labels use the section's Space Mono as next/font loaded it (the canvas reads its own computed font-mono
// family, since next/font renames the face). A text list of the same scores sits right under the chart.

const LABELS = ["Attachment", "Communication", "Sexual", "Values", "Emotional IQ"];
const COLORS = ["#00F0FF", "#8B5CF6", "#FF6B5A", "#22D3A8", "#F59E0B"];
const SIZE = 300;

export function RadarChart({ scores }: { scores: ProfileResult["scores"] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const fontFamily = getComputedStyle(canvas).fontFamily || "monospace";

    const cx = SIZE / 2;
    const cy = SIZE / 2;
    const r = 120;
    const values = [scores.attachment, scores.communication, scores.sexual, scores.values, scores.emotionalIntelligence];
    const n = LABELS.length;

    for (let ring = 1; ring <= 4; ring++) {
      const rr = (r * ring) / 4;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const x = cx + Math.cos(angle) * rr;
        const y = cy + Math.sin(angle) * rr;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const idx = i % n;
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      const val = values[idx] / 100;
      const x = cx + Math.cos(angle) * r * val;
      const y = cy + Math.sin(angle) * r * val;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.fillStyle = "rgba(0, 240, 255, 0.08)";
    ctx.fill();
    ctx.strokeStyle = "rgba(0, 240, 255, 0.5)";
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      const val = values[i] / 100;
      const x = cx + Math.cos(angle) * r * val;
      const y = cy + Math.sin(angle) * r * val;

      const grad = ctx.createRadialGradient(x, y, 0, x, y, 8);
      grad.addColorStop(0, COLORS[i] + "80");
      grad.addColorStop(1, COLORS[i] + "00");
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = COLORS[i];
      ctx.fill();

      const lx = cx + Math.cos(angle) * (r + 20);
      const ly = cy + Math.sin(angle) * (r + 20);
      ctx.font = `11px ${fontFamily}`;
      ctx.fillStyle = COLORS[i];
      ctx.textAlign = angle > Math.PI / 2 && angle < Math.PI * 1.5 ? "right" : Math.abs(angle + Math.PI / 2) < 0.1 ? "center" : "left";
      ctx.textBaseline = "middle";
      ctx.fillText(`${LABELS[i]} ${values[i]}`, lx, ly);
    }
  }, [scores]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`Radar chart: ${LABELS.map((l, i) => `${l} ${[scores.attachment, scores.communication, scores.sexual, scores.values, scores.emotionalIntelligence][i]}`).join(", ")}`}
      className="mx-auto size-[300px] font-mono"
    />
  );
}
