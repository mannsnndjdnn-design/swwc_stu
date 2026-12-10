/** A quiet eight-point star (khatam) — the Saudi-lens mark. Decorative only. */
export function Khatam({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <rect x="27" y="27" width="66" height="66" />
        <rect x="27" y="27" width="66" height="66" transform="rotate(45 60 60)" />
        <circle cx="60" cy="60" r="20" />
        <circle cx="60" cy="60" r="52" strokeDasharray="2 5" />
      </g>
    </svg>
  );
}
