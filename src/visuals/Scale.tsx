import { useState, type CSSProperties } from 'react';
import { Equal } from 'lucide-react';
import { statText } from '../components/Primitives';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang, type T } from '../i18n';
import type { Mode } from './charts';
import { Segmented, VizTag } from './controls';

const L = {
  passionate: { ar: 'الأكثر حماساً', en: 'The most passionate' },
  others: { ar: 'بقية الفريق', en: 'Everyone else' },
  ofExtra: { ar: 'من المهام الإضافية', en: 'of the extra tasks' },
  shared: { ar: 'توزيع بالتناوب', en: 'Rotated fairly' },
  perf: { ar: 'الأداء نفسه', en: 'Same performance' },
  senior: { ar: 'الأقدمية نفسها', en: 'Same seniority' },
  postponed: { ar: 'مؤجَّلة: المقايضة الصريحة', en: 'Postponed: the trade-off rule' },
  today: { ar: 'الواقع اليوم', en: 'Today' },
  fair: { ar: 'بعد القرارات', en: 'With the decisions' },
  switchLabel: { ar: 'حالة الميزان', en: 'Scale state' },
} satisfies Record<string, T>;

// Geometry (SVG user units). The beam pivots at P; pans hang ARM below each end.
const P = { x: 300, y: 150 };
const R = 220;
const ARM = 70;
const BW = 34;
const BH = 22;
const GAP = 4;

const ends = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return {
    left: { x: P.x - R * Math.cos(a), y: P.y - R * Math.sin(a) },
    right: { x: P.x + R * Math.cos(a), y: P.y + R * Math.sin(a) },
  };
};

/** Slot k in a pan: a small pyramid (rows of 4, 3, 2) centred on the pan. */
function slot(k: number): { dx: number; dy: number } {
  const rows = [4, 3, 2];
  let r = 0;
  let i = k;
  while (i >= rows[r]) {
    i -= rows[r];
    r++;
  }
  return { dx: (i - (rows[r] - 1) / 2) * (BW + GAP) - BW / 2, dy: -(r + 1) * (BH + 3) };
}

/** 13 task blocks. Today: 9 on the most passionate (≈ the published 69%), 4 elsewhere. With the decisions: 6 · 6 · 1 postponed. */
function layout(fair: boolean) {
  const tilt = fair ? 0 : -14;
  const e = ends(tilt);
  const pans = { left: { x: e.left.x, y: e.left.y + ARM }, right: { x: e.right.x, y: e.right.y + ARM } };
  const blocks = Array.from({ length: 13 }, (_, b) => {
    if (!fair) {
      if (b < 9) {
        const s = slot(b);
        return { x: pans.left.x + s.dx, y: pans.left.y + s.dy, kind: 'heavy' as const };
      }
      const s = slot(b - 9);
      return { x: pans.right.x + s.dx, y: pans.right.y + s.dy, kind: 'light' as const };
    }
    if (b === 8) return { x: 370, y: 346 - BH - 2, kind: 'parked' as const };
    const leftIdx = [0, 1, 2, 3, 4, 5];
    if (leftIdx.includes(b)) {
      const s = slot(b);
      return { x: pans.left.x + s.dx, y: pans.left.y + s.dy, kind: 'even' as const };
    }
    const k = [6, 7, 9, 10, 11, 12].indexOf(b);
    const s = slot(k);
    return { x: pans.right.x + s.dx, y: pans.right.y + s.dy, kind: 'even' as const };
  });
  return { tilt, pans, blocks };
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function Scale({ issue, mode = 'report' }: { issue: Issue; mode?: Mode }) {
  const { t, lang } = useLang();
  const [state, setState] = useState<'today' | 'fair'>('today');
  const fair = mode === 'report' && state === 'fair';
  const { tilt, pans, blocks } = layout(fair);
  const share = issue.evidence.stats[1];
  const move = (x: number, y: number): CSSProperties => ({ transform: `translate(${x}px, ${y}px)` });

  return (
    <div className={`scale ${fair ? 'is-fair' : ''}`} data-mode={mode}>
      <div className="scale__equal" aria-hidden="true">
        <span>
          <Equal /> {t(L.perf)}
        </span>
        <span>
          <Equal /> {t(L.senior)}
        </span>
      </div>
      <div className="scale__stage">
        <svg
          viewBox="0 0 600 400"
          className="mirror"
          role="img"
          aria-label={`${t(L.passionate)}: ${statText(share, lang)} ${t(L.ofExtra)}. ${t(L.perf)} · ${t(L.senior)}.`}
        >
          {/* stand */}
          <path d={`M${P.x} ${P.y + 4} L${P.x - 46} 330 L${P.x + 46} 330 Z`} className="scale__stand" />
          <rect x={P.x - 90} y={330} width={180} height={16} rx={8} className="scale__base" />
          {/* beam */}
          <g className="scale__beam" style={{ transform: `rotate(${tilt}deg)`, transformOrigin: `${P.x}px ${P.y}px` }}>
            <rect x={P.x - R - 6} y={P.y - 6} width={2 * R + 12} height={12} rx={6} />
          </g>
          <circle cx={P.x} cy={P.y} r={11} className="scale__pivot" />
          {/* pans (with their strings) travel with the beam ends */}
          {(['left', 'right'] as const).map((side) => (
            <g key={side} className="scale__pan" style={move(pans[side].x, pans[side].y)}>
              <line x1={0} y1={-ARM} x2={-72} y2={0} />
              <line x1={0} y1={-ARM} x2={72} y2={0} />
              <path d="M-84 0 H84 Q70 22 0 22 Q-70 22 -84 0 Z" />
            </g>
          ))}
          {blocks.map((b, i) => (
            <rect key={i} width={BW} height={BH} rx={4} className={`scale__block scale__block--${b.kind}`} style={move(b.x, b.y)} />
          ))}
        </svg>

        <div className="scale__lbl" style={{ insetInlineStart: pct(pans.left.x, 600), top: pct(pans.left.y + 30, 400) }}>
          <span className="scale__who">{t(L.passionate)}</span>
          {fair ? (
            <span className="scale__note">{t(L.shared)}</span>
          ) : (
            <span className="scale__share">
              <span className="num">{statText(share, lang)}</span> {t(L.ofExtra)}
            </span>
          )}
        </div>
        <div className="scale__lbl" style={{ insetInlineStart: pct(pans.right.x, 600), top: pct(pans.right.y + 30, 400) }}>
          <span className="scale__who">{t(L.others)}</span>
          {fair && <span className="scale__note">{t(L.shared)}</span>}
        </div>
        {fair && (
          <div className="scale__lbl scale__lbl--parked" style={{ insetInlineStart: pct(387, 600), top: pct(352, 400) }}>
            <span className="scale__note">{t(L.postponed)}</span>
          </div>
        )}
      </div>
      <div className="viz-controls">
        {mode === 'report' && (
          <Segmented
            label={L.switchLabel}
            value={state}
            onChange={setState}
            tone="calm"
            options={[
              { value: 'today', label: L.today },
              { value: 'fair', label: L.fair },
            ]}
          />
        )}
        <VizTag>{t(UI.illustrative)}</VizTag>
      </div>
    </div>
  );
}
