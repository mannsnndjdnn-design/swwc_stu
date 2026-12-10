import { Activity, Minus, UsersRound } from 'lucide-react';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang, type T } from '../i18n';
import { useInView } from '../lib/hooks';
import type { Mode } from './charts';
import { VizTag } from './controls';

const L = {
  monitor: { ar: 'مراقِب الأثر · الرفاه الذاتي', en: 'Effect monitor · subjective wellbeing' },
  noEffect: { ar: 'لا أثر إحصائي دالّ', en: 'No significant effect' },
  exception: { ar: 'الاستثناء الإيجابي الوحيد', en: 'The only positive exception' },
  isolated: { ar: 'برنامج فردي معزول', en: 'Isolated individual program' },
  community: { ar: 'أثر مجتمعي', en: 'Community impact' },
  instead: { ar: 'ما يتفوّق فعلاً', en: 'What comes out ahead' },
  insteadBody: {
    ar: 'التدخل التنظيمي التشاركي — مراجعة لـ 165 دراسة (سبتمبر 2026)',
    en: 'Participatory, organization-level intervention — review of 165 studies (Sept 2026)',
  },
} satisfies Record<string, T>;

const LANES: { name: T; kind: 'flat' | 'pulse' }[] = [
  { name: { ar: 'تطبيقات التأمل', en: 'Meditation apps' }, kind: 'flat' },
  { name: { ar: 'ورش إدارة الضغوط', en: 'Stress-management workshops' }, kind: 'flat' },
  { name: { ar: 'التطوع ذو الأثر المجتمعي', en: 'Volunteering with community impact' }, kind: 'pulse' },
];

const VB_W = 600;
const BASE = 44;

/** A stylised heartbeat. Shape only — the figure makes no claim about effect size. */
function pulsePath(beats: number[]): string {
  const tpl: [number, number][] = [
    [0, 0], [7, -5], [14, 0], [20, 0], [24, 5], [31, -30], [38, 11], [42, 0], [54, 0], [62, -9], [70, 0],
  ];
  let d = `M0 ${BASE}`;
  for (const bx of beats) for (const [dx, dy] of tpl) d += ` L${bx + dx} ${BASE + dy}`;
  return `${d} L${VB_W} ${BASE}`;
}

const FLAT = `M0 ${BASE} L${VB_W} ${BASE}`;
const PULSE = pulsePath([70, 250, 430]);

export function Flatline({ issue, mode = 'report' }: { issue: Issue; mode?: Mode }) {
  const { t } = useLang();
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const on = mode === 'slide' || inView;
  const n = typeof issue.evidence.stats[0].value === 'string' ? issue.evidence.stats[0].value : '';

  return (
    <div ref={ref} className={`flat ${on ? 'is-on' : ''}`} data-mode={mode}>
      <div className="flat__monitor">
        <div className="flat__top">
          <span className="flat__rec" aria-hidden="true" />
          <span className="flat__title">{t(L.monitor)}</span>
          <span className="flat__n">
            <span className="num">
              {issue.evidence.source} · n = {n}
            </span>
          </span>
        </div>
        <ul className="flat__lanes">
          {LANES.map((lane, i) => (
            <li key={i} className={`flat__lane flat__lane--${lane.kind}`}>
              <div className="flat__meta">
                <span className="flat__name">{t(lane.name)}</span>
                <span className="flat__sub">{t(lane.kind === 'flat' ? L.isolated : L.community)}</span>
                <span className={`flat__status flat__status--${lane.kind}`}>
                  {lane.kind === 'flat' ? <Minus aria-hidden="true" /> : <Activity aria-hidden="true" />}
                  {t(lane.kind === 'flat' ? L.noEffect : L.exception)}
                </span>
              </div>
              <div className="flat__screen mirror">
                <svg viewBox={`0 0 ${VB_W} 80`} className="flat__trace" aria-hidden="true">
                  <line x1="0" x2={VB_W} y1={BASE} y2={BASE} className="flat__base" />
                  <path d={lane.kind === 'flat' ? FLAT : PULSE} pathLength={1} style={{ transitionDelay: `${i * 260}ms` }} />
                </svg>
                {mode === 'report' && <span className="flat__scan" style={{ animationDelay: `${i * 0.45}s` }} aria-hidden="true" />}
              </div>
            </li>
          ))}
        </ul>
        <div className="flat__foot">
          <UsersRound aria-hidden="true" />
          <span>
            <b>{t(L.instead)}:</b> {t(L.insteadBody)}
          </span>
        </div>
      </div>
      <div className="viz-tags">
        <VizTag>{t(UI.directionOnly)}</VizTag>
      </div>
    </div>
  );
}
