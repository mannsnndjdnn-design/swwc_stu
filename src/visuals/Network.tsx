import { useState } from 'react';
import { Briefcase, RotateCcw, ShieldCheck, UserPlus, UserRound } from 'lucide-react';
import { useLang, type T } from '../i18n';
import { useInView } from '../lib/hooks';
import type { Mode } from './charts';
import { Segmented, VizTag } from './controls';

type Node = { id: string; x: number; y: number; kind: 'mgr' | 'vet' | 'new' };

const NODES: Node[] = [
  { id: 'M', x: 300, y: 190, kind: 'mgr' },
  { id: 'V1', x: 105, y: 172, kind: 'vet' },
  { id: 'V2', x: 188, y: 62, kind: 'vet' },
  { id: 'V3', x: 412, y: 62, kind: 'vet' },
  { id: 'V4', x: 495, y: 172, kind: 'vet' },
  { id: 'N1', x: 186, y: 322, kind: 'new' },
  { id: 'N2', x: 300, y: 352, kind: 'new' },
  { id: 'N3', x: 414, y: 322, kind: 'new' },
];
const at = (id: string) => NODES.find((n) => n.id === id)!;

const EDGES: { a: string; b: string; kind: 'mn' | 'mv' | 'vv' | 'mentor' }[] = [
  { a: 'M', b: 'N1', kind: 'mn' },
  { a: 'M', b: 'N2', kind: 'mn' },
  { a: 'M', b: 'N3', kind: 'mn' },
  { a: 'M', b: 'V1', kind: 'mv' },
  { a: 'M', b: 'V2', kind: 'mv' },
  { a: 'M', b: 'V3', kind: 'mv' },
  { a: 'M', b: 'V4', kind: 'mv' },
  { a: 'V1', b: 'V2', kind: 'vv' },
  { a: 'V2', b: 'V3', kind: 'vv' },
  { a: 'V3', b: 'V4', kind: 'vv' },
  { a: 'V1', b: 'N1', kind: 'mentor' },
  { a: 'V4', b: 'N3', kind: 'mentor' },
  { a: 'N1', b: 'N2', kind: 'mentor' },
  { a: 'N2', b: 'N3', kind: 'mentor' },
];

const L = {
  today: { ar: 'الواقع اليوم', en: 'Today' },
  after: { ar: 'مع القرارات الثلاثة', en: 'With the 3 decisions' },
  replay: { ar: 'أعد التشغيل', en: 'Replay' },
  stateLabel: { ar: 'حالة الفريق', en: 'Team state' },
  mgr: { ar: 'مدير منهَك', en: 'Depleted manager' },
  mgrOk: { ar: 'مدير خُفّف عنه', en: 'Manager with lighter load' },
  newFirst: { ar: 'الموظفون الجدد: يصلهم الإرهاق أولاً', en: 'New hires: caught first' },
  newSafe: { ar: 'الموظفون الجدد: محميّون بالإرشاد', en: 'New hires: shielded by mentoring' },
  vetLater: { ar: 'الفريق الأقدم: لاحقاً', en: 'Tenured team: later' },
  mentors: { ar: 'إرشاد ومساندة', en: 'Mentoring & support' },
  conceptual: { ar: 'توضيح مفاهيمي', en: 'Conceptual illustration' },
} satisfies Record<string, T>;

export function Network({ mode = 'report' }: { mode?: Mode }) {
  const { t } = useLang();
  const [state, setState] = useState<'today' | 'after'>('today');
  const [run, setRun] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const after = mode === 'report' && state === 'after';
  const phase = mode === 'slide' ? 'is-final' : after ? 'is-after' : inView ? 'is-spread' : 'is-idle';

  return (
    <div ref={ref} className="net" data-mode={mode}>
      <div className="net__stage">
        <span className="viz-corner">
          <VizTag>{t(L.conceptual)}</VizTag>
        </span>
        <svg viewBox="0 0 600 400" role="img" aria-label={`${t(L.mgr)} → ${t(L.newFirst)} → ${t(L.vetLater)}`}>
          <g key={`${phase}-${run}`} className={`net__g ${phase}`}>
            {EDGES.map((e) => {
              const A = at(e.a);
              const B = at(e.b);
              return <line key={e.a + e.b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} className={`net__edge net__edge--${e.kind}`} />;
            })}
            {NODES.map((n) => {
              const r = n.kind === 'mgr' ? 38 : 26;
              const Icon = n.kind === 'mgr' ? Briefcase : n.kind === 'new' ? UserPlus : UserRound;
              const s = n.kind === 'mgr' ? 30 : 22;
              return (
                <g key={n.id} className={`net__node net__node--${n.kind}`}>
                  <circle cx={n.x} cy={n.y} r={r + 10} className="net__halo" />
                  <circle cx={n.x} cy={n.y} r={r} className="net__disc" />
                  <Icon x={n.x - s / 2} y={n.y - s / 2} width={s} height={s} className="net__icon" />
                </g>
              );
            })}
            {NODES.filter((n) => n.kind !== 'mgr').map((n) => (
              <g key={`b-${n.id}`} className={`net__badge net__badge--${n.kind}`}>
                <circle cx={n.x + 22} cy={n.y - 22} r={12} />
                <text x={n.x + 22} y={n.y - 17.5} textAnchor="middle">
                  {n.kind === 'new' ? '1' : '2'}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <ul className="legend net__legend">
        <li>
          <span className={`legend__swatch legend__swatch--${after ? 'calm' : 'signal'}`} />
          {t(after ? L.mgrOk : L.mgr)}
        </li>
        <li>
          <span className={`legend__swatch legend__swatch--${after ? 'calm' : 'signal'} legend__swatch--ring`} />
          {after ? (
            t(L.newSafe)
          ) : (
            <>
              <span className="net__num num">1</span> {t(L.newFirst)}
            </>
          )}
        </li>
        <li>
          <span className={`legend__swatch legend__swatch--${after ? 'muted' : 'amber'} legend__swatch--ring`} />
          {after ? (
            t({ ar: 'الفريق الأقدم', en: 'Tenured team' })
          ) : (
            <>
              <span className="net__num num">2</span> {t(L.vetLater)}
            </>
          )}
        </li>
        {after && (
          <li>
            <ShieldCheck className="legend__icon" />
            {t(L.mentors)}
          </li>
        )}
      </ul>
      {mode === 'report' && (
        <div className="viz-controls">
          <Segmented
            label={L.stateLabel}
            value={state}
            onChange={(v) => {
              setState(v);
              setRun((r) => r + 1);
            }}
            tone="calm"
            options={[
              { value: 'today', label: L.today },
              { value: 'after', label: L.after },
            ]}
          />
          {!after && (
            <button type="button" className="btn btn--sm btn--ghost" onClick={() => setRun((r) => r + 1)}>
              <RotateCcw /> {t(L.replay)}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
