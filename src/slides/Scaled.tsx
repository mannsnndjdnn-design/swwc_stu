import type { ReactNode } from 'react';
import { FRAME_H, FRAME_W } from '../lib/exporter';
import { useElementWidth } from '../lib/hooks';

/**
 * Shows a full-size 1080×1350 frame scaled down to whatever width it is given.
 * The frame keeps its true layout size, so exports render at full resolution.
 */
export function Scaled({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const s = width ? width / FRAME_W : 0;
  return (
    <div ref={ref} className={`scaled ${className}`} style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}` }}>
      <div className="scaled__inner" style={{ transform: `scale(${s})`, visibility: s ? 'visible' : 'hidden' }}>
        {children}
      </div>
    </div>
  );
}
