import { useEffect, useRef, useState } from 'react';
import { CircleCheck, ScanEye, TriangleAlert, Undo2 } from 'lucide-react';
import { ISSUES } from '../content/issues';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { useMediaQuery, useReducedMotion } from '../lib/hooks';
import { href } from '../lib/router';

/**
 * The home-page hero: a leadership dashboard where every indicator is green.
 * A lens (pointer, finger, or an idle drift) shows the same tiles "beneath the surface":
 * the documented blind spot behind each green light. Every tile opens its issue.
 */
export function DashboardLens() {
  const { t } = useLang();
  const wrap = useRef<HTMLDivElement>(null);
  const lastMove = useRef(-Infinity);
  const pos = useRef({ x: 0, y: 0 });
  const [revealed, setRevealed] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const coarse = useMediaQuery('(pointer: coarse)');

  const place = (x: number, y: number) => {
    const el = wrap.current;
    if (!el) return;
    pos.current = { x, y };
    el.style.setProperty('--lx', `${x}px`);
    el.style.setProperty('--ly', `${y}px`);
  };

  const fromEvent = (e: React.PointerEvent) => {
    const r = wrap.current!.getBoundingClientRect();
    place(e.clientX - r.left, e.clientY - r.top);
    lastMove.current = performance.now();
  };

  // Start the lens over the second tile, and hold it there for a moment, so the very first
  // thing a visitor sees is a blind spot.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const tile = el.querySelector<HTMLElement>('.lens__dash .lt:nth-child(2)');
    const r = el.getBoundingClientRect();
    if (tile) {
      const b = tile.getBoundingClientRect();
      place(b.left - r.left + b.width / 2, b.top - r.top + b.height / 2);
    } else place(r.width * 0.3, r.height * 0.45);
    lastMove.current = performance.now();
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Idle drift: a slow figure-eight across the tiles, paused while the reader drives the lens.
  // The lens eases toward the path, so it never jumps when the drift (re)starts.
  useEffect(() => {
    if (reduced || revealed || !visible) return;
    const el = wrap.current;
    if (!el) return;
    let raf = 0;
    let prev = performance.now();
    let k = 0;
    const tick = (now: number) => {
      const dt = Math.min(64, now - prev);
      prev = now;
      if (now - lastMove.current > 2600) {
        k += dt / 1000;
        const r = el.getBoundingClientRect();
        const tx = r.width * (0.5 + 0.34 * Math.sin(k * 0.5 - 0.6));
        const ty = r.height * (0.56 + 0.28 * Math.sin(k * 0.83 + 1.1));
        const ease = 1 - Math.pow(0.97, dt / 16.7);
        place(pos.current.x + (tx - pos.current.x) * ease, pos.current.y + (ty - pos.current.y) * ease);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, revealed, visible]);

  return (
    <div className="lensbox">
      <div
        ref={wrap}
        className="lens"
        data-revealed={revealed}
        onPointerMove={fromEvent}
        onPointerDown={fromEvent}
        onPointerLeave={() => (lastMove.current = performance.now() - 1200)}
      >
        <div className="lens__layer lens__dash">
          <div className="lens__head">
            <span className="lens__title">{t(UI.lensTitle)}</span>
            <span className="lens__ok">
              <span className="lens__pulse" aria-hidden="true" />
              {t(UI.lensAllGreen)}
            </span>
          </div>
          <div className="lens__grid">
            {ISSUES.map((i) => (
              <a key={i.n} className="lt" href={href({ name: 'issue', n: i.n })}>
                <span className="lt__kpi">{t(i.lens.kpi)}</span>
                <span className="lt__status">
                  <CircleCheck aria-hidden="true" />
                  {t(i.lens.status)}
                </span>
                <span className="sr-only">
                  {' — '}
                  {t(UI.lensBadge)}: {i.lens.value} {t(i.lens.truth)} ({t(UI.issue)} #{i.n})
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="lens__layer lens__real" aria-hidden="true">
          <div className="lens__head">
            <span className="lens__title">{t(UI.lensBeneath)}</span>
            <span className="lens__bad">
              <TriangleAlert />
              <span className="num">7</span> {t(UI.lensBadge)}
            </span>
          </div>
          <div className="lens__grid">
            {ISSUES.map((i) => (
              <div key={i.n} className="lt lt--real">
                <span className="lt__badge">
                  <span className="num">#{i.n}</span> · {t(i.lens.kpi)}
                </span>
                <span className="lt__val num">{i.lens.value}</span>
                <span className="lt__truth">{t(i.lens.truth)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lens__ring" aria-hidden="true">
          <span>{t(UI.lensBadge)}</span>
        </div>
      </div>

      <div className="lens__controls">
        <p className="lens__hint">{t(coarse ? UI.lensHintTouch : UI.lensHint)}</p>
        <button type="button" className={`btn btn--sm ${revealed ? '' : 'btn--primary'}`} onClick={() => setRevealed((v) => !v)} aria-pressed={revealed}>
          {revealed ? <Undo2 /> : <ScanEye />}
          {t(revealed ? UI.lensHide : UI.lensReveal)}
        </button>
      </div>
    </div>
  );
}
