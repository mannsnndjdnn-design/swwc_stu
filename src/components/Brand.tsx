/** Brand marks and the two brand glyphs we need for sharing. Colors are literal so exports render identically. */

export const SIGNAL = '#FF5E3A';
export const CALM = '#1FAE8C';
export const INK = '#F3EEE4';

/** A lens with a missing segment — and something in it. */
export function LogoMark({ className, size }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M33.39 15.91A14 14 0 1 1 24.09 6.61" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="29.9" cy="10.1" r="3.4" fill={SIGNAL} />
      <circle cx="20" cy="20" r="4.6" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2.3a9.7 9.7 0 0 0-8.3 14.7L2.3 21.7l4.8-1.3A9.7 9.7 0 1 0 12 2.3z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.7 7.5c.3-.5.6-.5.9-.5h.6c.2 0 .4.1.5.4l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.7-.5c.2-.1.4-.1.6 0l1.9.8c.3.1.4.3.4.5v.6c0 .3 0 .6-.5.9-.6.4-1.6.7-2.9.3-1.6-.5-3.6-2.1-4.6-3.6-1-1.4-1.3-2.6-1.2-3.4.1-.4.2-.7.3-.7z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="8" cy="8.2" r="1.3" fill="currentColor" />
      <path d="M8 11v6M11.6 17v-3.6c0-1.5.9-2.5 2.2-2.5s2.1.9 2.1 2.5V17M11.6 11v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
