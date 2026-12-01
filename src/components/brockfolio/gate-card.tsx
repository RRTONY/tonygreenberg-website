import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

// The glass card the Manus app's PasswordGate used for its sign-in and "Access Restricted" screens,
// reused for the gate's own screens (no access, session expired) and the share-link states. No
// portfolio data. The app's background video (a Manus CDN file) isn't carried over; the dark gradient
// and floating-orb layer stay.
export function GateCard({
  icon: Icon,
  tone = "neutral",
  title,
  children,
}: {
  icon: LucideIcon;
  tone?: "neutral" | "danger";
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/20 to-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        <div className="w-full max-w-lg animate-in duration-500 fade-in zoom-in-90">
          <div
            className={
              tone === "danger"
                ? "relative rounded-3xl border border-red-500/30 bg-red-950/30 p-8 text-center shadow-2xl backdrop-blur-2xl md:p-10"
                : "relative rounded-3xl border border-white/20 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-2xl md:p-10"
            }
          >
            <div
              className={
                tone === "danger"
                  ? "mx-auto mb-6 flex size-20 items-center justify-center rounded-full border border-red-500/30 bg-red-500/20"
                  : "bf-glow-ring mx-auto mb-6 flex size-20 items-center justify-center rounded-full border border-white/30 bg-linear-to-br from-cyan-500/30 to-violet-500/30 backdrop-blur-xl"
              }
            >
              <Icon className={tone === "danger" ? "size-10 text-red-400" : "size-10 text-white"} aria-hidden="true" />
            </div>
            <h1 className="mb-3 text-2xl font-bold text-white">{title}</h1>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
