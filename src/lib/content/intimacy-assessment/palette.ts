// The UIIA app's five signal colors (cyan, violet, coral, phosphor, amber: one per domain, PART_COLORS in
// assessment-data.ts) as full literal Tailwind class strings. The app set these colors with inline styles
// computed from a hex value (`style={{ color: d.color, backgroundColor: `${color}10` }}`); this site doesn't
// use inline styles for static colors and Tailwind only generates classes it can read whole in the source,
// so every variant the pages need is written out here once per color. The hex-with-alpha suffixes are the
// app's own (`${color}10` = #RRGGBB10, about 6% opacity).

export type SignalHex = "#00F0FF" | "#8B5CF6" | "#FF6B5A" | "#22D3A8" | "#F59E0B";

export type SignalClasses = {
  /** text in the color */
  text: string;
  /** solid fill (dots, rules, progress bar) */
  bg: string;
  /** a selected answer card: colored border on a 6% tint (`${color}10`) */
  selected: string;
  /** the persona card when active: colored border on a 3% tint (`${color}08`) */
  activeCard: string;
  /** a square badge: 8% tint (`${color}15`) with colored text */
  tile: string;
  /** a round avatar: 12.5% tint (`${color}20`) with colored text */
  avatar: string;
  /** a home domain card's hover glow: radial-gradient(circle at 50% 0%, `${color}10`, transparent 70%) */
  glow: string;
  /** the question flow's Next button once an answer is picked (dark text #0A0E27) */
  button: string;
};

export const SIGNAL: Record<SignalHex, SignalClasses> = {
  "#00F0FF": {
    text: "text-[#00F0FF]",
    bg: "bg-[#00F0FF]",
    selected: "border-[#00F0FF] bg-[#00F0FF10]",
    activeCard: "border-[#00F0FF] bg-[#00F0FF08]",
    tile: "bg-[#00F0FF15] text-[#00F0FF]",
    avatar: "bg-[#00F0FF20] text-[#00F0FF]",
    glow: "bg-[radial-gradient(circle_at_50%_0%,#00F0FF10,transparent_70%)]",
    button: "bg-[#00F0FF] text-[#0A0E27]",
  },
  "#8B5CF6": {
    text: "text-[#8B5CF6]",
    bg: "bg-[#8B5CF6]",
    selected: "border-[#8B5CF6] bg-[#8B5CF610]",
    activeCard: "border-[#8B5CF6] bg-[#8B5CF608]",
    tile: "bg-[#8B5CF615] text-[#8B5CF6]",
    avatar: "bg-[#8B5CF620] text-[#8B5CF6]",
    glow: "bg-[radial-gradient(circle_at_50%_0%,#8B5CF610,transparent_70%)]",
    button: "bg-[#8B5CF6] text-[#0A0E27]",
  },
  "#FF6B5A": {
    text: "text-[#FF6B5A]",
    bg: "bg-[#FF6B5A]",
    selected: "border-[#FF6B5A] bg-[#FF6B5A10]",
    activeCard: "border-[#FF6B5A] bg-[#FF6B5A08]",
    tile: "bg-[#FF6B5A15] text-[#FF6B5A]",
    avatar: "bg-[#FF6B5A20] text-[#FF6B5A]",
    glow: "bg-[radial-gradient(circle_at_50%_0%,#FF6B5A10,transparent_70%)]",
    button: "bg-[#FF6B5A] text-[#0A0E27]",
  },
  "#22D3A8": {
    text: "text-[#22D3A8]",
    bg: "bg-[#22D3A8]",
    selected: "border-[#22D3A8] bg-[#22D3A810]",
    activeCard: "border-[#22D3A8] bg-[#22D3A808]",
    tile: "bg-[#22D3A815] text-[#22D3A8]",
    avatar: "bg-[#22D3A820] text-[#22D3A8]",
    glow: "bg-[radial-gradient(circle_at_50%_0%,#22D3A810,transparent_70%)]",
    button: "bg-[#22D3A8] text-[#0A0E27]",
  },
  "#F59E0B": {
    text: "text-[#F59E0B]",
    bg: "bg-[#F59E0B]",
    selected: "border-[#F59E0B] bg-[#F59E0B10]",
    activeCard: "border-[#F59E0B] bg-[#F59E0B08]",
    tile: "bg-[#F59E0B15] text-[#F59E0B]",
    avatar: "bg-[#F59E0B20] text-[#F59E0B]",
    glow: "bg-[radial-gradient(circle_at_50%_0%,#F59E0B10,transparent_70%)]",
    button: "bg-[#F59E0B] text-[#0A0E27]",
  },
};

/** The classes for one of the app's signal colors (falls back to cyan, the app's primary). */
export function signal(hex: string): SignalClasses {
  return SIGNAL[hex as SignalHex] ?? SIGNAL["#00F0FF"];
}
