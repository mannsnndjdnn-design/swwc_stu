import { useState } from 'react';
import { ArrowDown, Check, CircleCheck, CircleHelp, CloudFog, ListOrdered, Zap } from 'lucide-react';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang, type T } from '../i18n';
import { Meter, type Mode } from './charts';
import { Segmented, VizTag } from './controls';

/** Illustrative orders — the kind every manager will recognise. Not data. */
const ORDERS: { from: T; msg: T; conflict?: boolean; rank?: number }[] = [
  {
    from: { ar: 'مديرك المباشر', en: 'Your manager' },
    msg: { ar: 'أولويتك هذا الأسبوع: الإطلاق', en: 'Your priority this week: the launch' },
    rank: 2,
  },
  {
    from: { ar: 'إدارة أخرى', en: 'Another department' },
    msg: { ar: 'أوقف الإطلاق… التقرير أولاً', en: 'Hold the launch — report first' },
    conflict: true,
  },
  {
    from: { ar: 'مكتب المشاريع', en: 'The PMO' },
    msg: { ar: 'حدّث الخطة قبل الخميس', en: 'Update the plan by Thursday' },
    rank: 3,
  },
  {
    from: { ar: 'مكتب الرئيس التنفيذي', en: "The CEO's office" },
    msg: { ar: 'العميل أولاً… اليوم', en: 'Client first — today' },
    rank: 1,
  },
];

const L = {
  fog: { ar: 'ضبابية الدور', en: 'Role fog' },
  clear: { ar: 'وضوح الدور', en: 'Role clarity' },
  stateLabel: { ar: 'حالة الدور', en: 'Role state' },
  which: { ar: 'ماذا أُنجز أولاً؟', en: 'What comes first?' },
  clearHead: { ar: 'أولويات واضحة', en: 'Clear priorities' },
  perf: { ar: 'أداء المهام', en: 'Task performance' },
  eng: { ar: 'الانخراط', en: 'Engagement' },
  dod: { ar: 'معيار إنجاز لكل مهمة', en: 'A definition of done' },
  upstream: { ar: 'التضارب حُسم من المنبع', en: 'Conflicts settled upstream' },
  settled: { ar: 'حُسم من المنبع', en: 'Settled upstream' },
  gate: { ar: '3 أولويات · معيار إنجاز', en: '3 priorities · definition of done' },
  m1: { ar: 'هبوط أداء المهام الذي يفسّره غموض الدور', en: 'Task-performance drop explained by role ambiguity' },
  m2: { ar: 'تراجع الانخراط الذي يفسّره غموض الدور', en: 'Engagement decline explained by role ambiguity' },
} satisfies Record<string, T>;

const FOG_PATHS = [
  'M0 50 C 80 50, 70 300, 200 200',
  'M0 150 C 90 150, 40 360, 200 200',
  'M0 250 C 90 250, 50 40, 200 200',
  'M0 350 C 80 350, 80 120, 200 200',
];
const CLEAR_PATHS = [
  'M0 50 C 110 50, 90 186, 200 188',
  'M0 150 C 60 150, 80 168, 92 178',
  'M0 250 C 110 250, 90 204, 200 204',
  'M0 350 C 110 350, 90 214, 200 212',
];

const num = (s: string) => parseFloat(s.replace(/[^\d.]/g, ''));

export function Funnel({ issue, mode = 'report' }: { issue: Issue; mode?: Mode }) {
  const { t } = useLang();
  const [state, setState] = useState<'fog' | 'clear'>('fog');
  const clear = mode === 'report' && state === 'clear';
  const [perf, eng] = issue.evidence.stats;
  const perfV = typeof perf.value === 'string' ? perf.value : '';
  const engV = typeof eng.value === 'string' ? eng.value : '';

  return (
    <div className={`fun ${clear ? 'is-clear' : 'is-fog'}`} data-mode={mode}>
      <div className="fun__stage">
        <span className="viz-corner">
          <VizTag>{t(UI.illustrative)}</VizTag>
        </span>
        <ol className="fun__orders">
          {ORDERS.map((o, i) => (
            <li key={i} className={`fun__order ${o.conflict ? 'is-conflict' : ''}`}>
              <span className="fun__from">{t(o.from)}</span>
              <span className="fun__msg">{t(o.msg)}</span>
              {clear && o.conflict && <span className="fun__tag fun__tag--cut">{t(L.settled)}</span>}
              {clear && o.rank && (
                <span className="fun__rank" aria-label={`#${o.rank}`}>
                  <span className="num">{o.rank}</span>
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="fun__flow" aria-hidden="true">
          <svg viewBox="0 0 200 400" preserveAspectRatio="none" className="fun__lines mirror">
            {(clear ? CLEAR_PATHS : FOG_PATHS).map((d, i) => (
              <path key={`${state}-${i}`} d={d} vectorEffect="non-scaling-stroke" className={clear && i === 1 ? 'is-cut' : ''} />
            ))}
          </svg>
          {clear ? (
            <span className="fun__gate">
              <ListOrdered />
              {t(L.gate)}
            </span>
          ) : (
            <>
              <span className="fun__fog" />
              <Zap className="fun__spark" style={{ insetInlineStart: '30%', top: '40%' }} />
              <Zap className="fun__spark" style={{ insetInlineStart: '52%', top: '63%' }} />
              <Zap className="fun__spark" style={{ insetInlineStart: '44%', top: '24%' }} />
            </>
          )}
        </div>

        <div className="fun__person">
          <span className="fun__avatar">{clear ? <CircleCheck /> : <CircleHelp />}</span>
          <span className="fun__head">{t(clear ? L.clearHead : L.which)}</span>
          <ul className="fun__effects">
            {clear ? (
              <>
                <li className="is-good">
                  <Check /> {t(L.dod)}
                </li>
                <li className="is-good">
                  <Check /> {t(L.upstream)}
                </li>
              </>
            ) : (
              <>
                <li className="is-bad">
                  <ArrowDown /> {t(L.perf)}
                </li>
                <li className="is-bad">
                  <ArrowDown /> {t(L.eng)}
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      <div className="fun__meters">
        <Meter label={t(L.m1)} value={num(perfV)} display={perfV} mode={mode} />
        <Meter label={t(L.m2)} value={num(engV)} display={engV} mode={mode} delay={200} />
      </div>

      <div className="viz-controls">
        {mode === 'report' && (
          <Segmented
            label={L.stateLabel}
            value={state}
            onChange={setState}
            tone="calm"
            options={[
              { value: 'fog', label: L.fog, icon: <CloudFog /> },
              { value: 'clear', label: L.clear, icon: <ListOrdered /> },
            ]}
          />
        )}
      </div>
    </div>
  );
}
