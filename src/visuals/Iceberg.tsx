import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { StatValue, statText } from '../components/Primitives';
import type { Issue } from '../content/types';
import { useLang, type T } from '../i18n';
import type { Mode } from './charts';
import { VizTag } from './controls';

type Pt = [number, number];

/** Shoelace area of a simple polygon. */
export function polygonArea(p: Pt[]): number {
  let a = 0;
  for (let i = 0; i < p.length; i++) {
    const [x1, y1] = p[i];
    const [x2, y2] = p[(i + 1) % p.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a) / 2;
}

const VB_W = 600;
const VB_H = 520;
const WATER = 130;

const BODY: Pt[] = [
  [246, 130], [210, 160], [150, 190], [118, 240], [84, 300], [96, 352], [70, 400], [110, 450], [180, 478], [262, 500],
  [330, 492], [410, 480], [470, 446], [520, 396], [508, 338], [530, 280], [488, 226], [440, 186], [392, 158], [354, 130],
];
const TIP_SHAPE: Pt[] = [[246, 130], [268, 100], [284, 84], [300, 56], [318, 80], [336, 96], [354, 130]];

/**
 * The visible tip and the submerged mass are drawn so their AREAS keep the published ratio
 * (absence $1.85B : presenteeism $46.73B). The tip's height is solved from the body's area.
 */
function scaledTip(visible: number, hidden: number): Pt[] {
  const target = polygonArea(BODY) * (visible / hidden);
  const k = target / polygonArea(TIP_SHAPE);
  return TIP_SHAPE.map(([x, y]) => [x, WATER - (WATER - y) * k]);
}

const pts = (p: Pt[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

const L = {
  track: { ar: 'ما تراقبه: الغياب', en: 'What you track: absence' },
  pay: { ar: 'ما تدفعه فعلاً: الحضور المُنهَك', en: 'What you actually pay: presenteeism' },
  waterline: { ar: 'خطّ رؤية لوحتك', en: "Your dashboard's waterline" },
  beneath: { ar: 'ماذا يوجد تحت السطح؟', en: "What's beneath the surface?" },
  dive: { ar: 'انظر تحت السطح', en: 'Look beneath the surface' },
  surface: { ar: 'عُد إلى السطح', en: 'Back to the surface' },
  toScale: { ar: 'المساحات مرسومة بالتناسب', en: 'Areas drawn to scale' },
  times: { ar: 'ضعف الغياب', en: 'absence losses' },
} satisfies Record<string, T>;

export function Iceberg({ issue, mode = 'report' }: { issue: Issue; mode?: Mode }) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const uid = useId().replace(/:/g, '');
  const revealed = mode === 'slide' || open;
  const [ratio, presentee, absence] = issue.evidence.stats;
  const hidden = parseFloat(String(presentee.value));
  const visible = parseFloat(String(absence.value));
  const tip = scaledTip(visible, hidden);
  const ratioText = typeof ratio.value === 'string' ? ratio.value : '';

  const label = `${t(L.track)} ${statText(absence, lang)} · ${t(L.pay)} ${statText(presentee, lang)} · ${ratioText}`;

  return (
    <div className={`berg ${revealed ? 'is-open' : ''}`} data-mode={mode}>
      <div className="berg__stage">
        <svg viewBox={`0 0 ${VB_W} ${VB_H}`} role="img" aria-label={label}>
          <defs>
            <linearGradient id={`berg-water-${uid}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#1b2d55" stopOpacity="0.9" />
              <stop offset="1" stopColor="#070a12" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id={`berg-body-${uid}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ff5e3a" stopOpacity="0.95" />
              <stop offset="1" stopColor="#8f2410" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id={`berg-tip-${uid}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#f3eee4" />
              <stop offset="1" stopColor="#9fb9c9" />
            </linearGradient>
            <pattern id={`berg-hatch-${uid}`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
            </pattern>
          </defs>
          <rect x="0" y={WATER} width={VB_W} height={VB_H - WATER} fill={`url(#berg-water-${uid})`} rx="0" />
          <g className="berg__body">
            <polygon points={pts(BODY)} fill={`url(#berg-body-${uid})`} />
            <polygon points={pts(BODY)} fill={`url(#berg-hatch-${uid})`} />
          </g>
          <polygon className="berg__ghost" points={pts(BODY)} />
          <polygon className="berg__tip" points={pts(tip)} fill={`url(#berg-tip-${uid})`} />
          <line x1="0" x2={VB_W} y1={WATER} y2={WATER} className="berg__line" />
          <path
            className="berg__waves"
            d={`M0 ${WATER + 9} q 15 -6 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0`}
          />
        </svg>

        <div className="berg__lbl berg__lbl--tip" aria-hidden="true">
          <span className="berg__k">{t(L.track)}</span>
          <StatValue stat={absence} animate={false} className="berg__v" />
        </div>
        <div className="berg__lbl berg__lbl--water" aria-hidden="true">
          {t(L.waterline)}
        </div>
        <div className="berg__lbl berg__lbl--body" aria-hidden="true">
          {revealed ? (
            <>
              <span className="berg__k">{t(L.pay)}</span>
              <StatValue stat={presentee} animate={false} className="berg__big" />
              <span className="berg__ratio">
                <span className="num">{ratioText}</span> {t(L.times)}
              </span>
            </>
          ) : (
            <span className="berg__q">{t(L.beneath)}</span>
          )}
        </div>
      </div>
      <div className="viz-controls">
        {mode === 'report' && (
          <button type="button" className="btn btn--sm" onClick={() => setOpen((v) => !v)} aria-pressed={open}>
            {open ? <EyeOff /> : <Eye />}
            {t(open ? L.surface : L.dive)}
          </button>
        )}
        <VizTag tone="calm">{t(L.toScale)}</VizTag>
      </div>
    </div>
  );
}
