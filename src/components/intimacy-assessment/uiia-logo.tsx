// The UIIA sacred-geometry mark from the app's Navigation.tsx (nav, with the pulsing centre) and Home.tsx
// footer (the smaller, simpler one). Decorative: the "UIIA" word or the footer text sits beside it.

export function UiiaNavMark() {
  return (
    <svg viewBox="0 0 32 32" className="size-full" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="none" stroke="oklch(0.82 0.15 192)" strokeWidth="1" opacity="0.6" />
      <circle cx="16" cy="16" r="8" fill="none" stroke="oklch(0.60 0.22 285)" strokeWidth="1" opacity="0.8" />
      <circle cx="16" cy="10" r="6" fill="none" stroke="oklch(0.82 0.15 192)" strokeWidth="0.5" opacity="0.4" />
      <circle cx="11" cy="19" r="6" fill="none" stroke="oklch(0.82 0.15 192)" strokeWidth="0.5" opacity="0.4" />
      <circle cx="21" cy="19" r="6" fill="none" stroke="oklch(0.82 0.15 192)" strokeWidth="0.5" opacity="0.4" />
      <circle cx="16" cy="16" r="2" fill="oklch(0.82 0.15 192)" opacity="0.6">
        <animate attributeName="r" values="2;3;2" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0.3;0.6" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function UiiaFooterMark() {
  return (
    <svg viewBox="0 0 32 32" className="size-6" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="none" stroke="oklch(0.82 0.15 192)" strokeWidth="1" opacity="0.4" />
      <circle cx="16" cy="16" r="8" fill="none" stroke="oklch(0.60 0.22 285)" strokeWidth="1" opacity="0.6" />
      <circle cx="16" cy="16" r="2" fill="oklch(0.82 0.15 192)" opacity="0.5" />
    </svg>
  );
}
