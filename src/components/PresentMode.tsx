import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { FRAME_H, FRAME_W } from '../lib/exporter';
import { IssueSlide, SLIDE_COUNT } from '../slides/Slides';

/** Full-screen presenter for an issue's seven slides: keyboard, swipe and click, right-to-left aware. */
export function PresentMode({ issue, start = 0, onClose }: { issue: Issue; start?: number; onClose: () => void }) {
  const { t, dir } = useLang();
  const [i, setI] = useState(start);
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [full, setFull] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((d: number) => setI((v) => Math.min(SLIDE_COUNT - 1, Math.max(0, v + d))), []);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    root.current?.focus();
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    const onFs = () => setFull(!!document.fullscreenElement);
    window.addEventListener('resize', onResize);
    document.addEventListener('fullscreenchange', onFs);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('resize', onResize);
      document.removeEventListener('fullscreenchange', onFs);
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
      opener?.focus?.();
    };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const back = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === 'Escape') onClose();
    else if (e.key === forward || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      go(1);
    } else if (e.key === back || e.key === 'PageUp') {
      e.preventDefault();
      go(-1);
    } else if (e.key === 'Home') setI(0);
    else if (e.key === 'End') setI(SLIDE_COUNT - 1);
    else if (e.key === 'Tab') {
      // keep focus inside the dialog
      const f = root.current?.querySelectorAll<HTMLElement>('button');
      if (!f || !f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    else void root.current?.requestFullscreen?.().catch(() => undefined);
  };

  const bar = 76;
  const s = Math.min((size.w - 32) / FRAME_W, (size.h - bar - 32) / FRAME_H);
  const Prev = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const Next = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return createPortal(
    <div
      ref={root}
      className="present"
      role="dialog"
      aria-modal="true"
      aria-label={`${t(UI.present)} — #${issue.n} ${t(issue.title)}`}
      tabIndex={-1}
      dir={dir}
      onKeyDown={onKey}
    >
      <div
        className="present__stage"
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          const st = touch.current;
          touch.current = null;
          if (!st) return;
          const dx = e.changedTouches[0].clientX - st.x;
          const dy = e.changedTouches[0].clientY - st.y;
          if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
          // In Arabic the next slide comes from the left, so a rightward swipe moves forward.
          const forward = dir === 'rtl' ? dx > 0 : dx < 0;
          go(forward ? 1 : -1);
        }}
      >
        <div className="present__frame" style={{ width: FRAME_W * s, height: FRAME_H * s }}>
          <div className="present__scale" style={{ transform: `scale(${s})` }}>
            <IssueSlide issue={issue} index={i} />
          </div>
        </div>
      </div>
      <div className="present__bar">
        <span className="present__hint">{t(UI.presentHint)}</span>
        <div className="present__nav">
          <button type="button" className="btn btn--icon" onClick={() => go(-1)} disabled={i === 0} aria-label={t(UI.prev)}>
            <Prev />
          </button>
          <span className="present__count num" aria-live="polite">
            {i + 1} / {SLIDE_COUNT}
          </span>
          <button type="button" className="btn btn--icon" onClick={() => go(1)} disabled={i === SLIDE_COUNT - 1} aria-label={t(UI.next)}>
            <Next />
          </button>
        </div>
        <div className="present__tools">
          {typeof document.documentElement.requestFullscreen === 'function' && (
            <button type="button" className="btn btn--icon btn--ghost" onClick={toggleFull} aria-label={t(UI.fullscreen)} aria-pressed={full}>
              {full ? <Minimize2 /> : <Maximize2 />}
            </button>
          )}
          <button type="button" className="btn btn--icon" onClick={onClose} aria-label={t(UI.close)}>
            <X />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
