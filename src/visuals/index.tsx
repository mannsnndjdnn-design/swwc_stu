import { statText } from '../components/Primitives';
import type { Issue, VisualKind } from '../content/types';
import { useLang, type T } from '../i18n';
import { BarCompare, ChartFrame, DotMatrix, Meter, SegmentedBar, Slope, type Mode } from './charts';
import { Flatline } from './Flatline';
import { Funnel } from './Funnel';
import { Iceberg } from './Iceberg';
import { Network } from './Network';
import { Scale } from './Scale';
import { Spectrum } from './Spectrum';
import { Switchboard } from './Switchboard';

/** The bespoke diagnosis picture for an issue. */
export function IssueVisual({ issue, mode = 'report' }: { issue: Issue; mode?: Mode }) {
  switch (issue.visual) {
    case 'flatline':
      return <Flatline issue={issue} mode={mode} />;
    case 'iceberg':
      return <Iceberg issue={issue} mode={mode} />;
    case 'scale':
      return <Scale issue={issue} mode={mode} />;
    case 'switchboard':
      return <Switchboard mode={mode} />;
    case 'funnel':
      return <Funnel issue={issue} mode={mode} />;
    case 'spectrum':
      return <Spectrum issue={issue} mode={mode} />;
    case 'network':
      return <Network mode={mode} />;
  }
}

const pctNum = (s: string) => parseFloat(s.replace(/[^\d.]/g, ''));
const val = (v: Issue['hero']['value']) => (typeof v === 'string' ? v : '');

const C = {
  lossesTitle: { ar: 'الخسائر: الغياب مقابل الحضور المُنهَك', en: 'Losses: absence vs. presenteeism' },
  lossesCap: {
    ar: 'دراسة أترابية يابانية، JOEM (سبتمبر 2025). الأعمدة على خط أساس واحد.',
    en: 'Japanese cohort study, JOEM (September 2025). Bars share one baseline.',
  },
  absence: { ar: 'الغياب', en: 'Absence' },
  presentee: { ar: 'الحضور المُنهَك', en: 'Presenteeism' },
  ukTitle: { ar: 'فاتورة المملكة المتحدة', en: 'The UK bill' },
  ukCap: { ar: 'نموذج ديلويت — المملكة المتحدة (2024).', en: 'Deloitte UK model (2024).' },
  ukPresentee: { ar: 'الحضور المُنهَك: 24 مليار جنيه', en: 'Presenteeism: £24B' },
  ukRest: { ar: 'بقية الفاتورة البالغة 51 مليار جنيه', en: 'The rest of the £51B bill' },
  loadTitle: { ar: 'من يوزّع… ومن يتحمّل', en: 'Who hands it out — and who carries it' },
  loadCap: { ar: 'Woolley & Bae (2026): خمس دراسات، أكثر من 4,300 مدير وموظف.', en: 'Woolley & Bae (2026): five studies, 4,300+ managers and employees.' },
  loadA: { ar: 'مدراء يوزّعون مهاماً إضافية كل شهر', en: 'Managers who assign extra tasks every month' },
  loadB: { ar: 'مهام إضافية يتحمّلها الأكثر حماساً', en: 'Extra tasks carried by the most passionate' },
  mgrTitle: { ar: 'انخراط المدراء عالمياً', en: 'Global manager engagement' },
  mgrCap: { ar: 'تقرير غالوب 2026.', en: 'Gallup, 2026 report.' },
  gapTitle: { ar: 'فجوة الإدراك', en: 'The perception gap' },
  gapCap: { ar: 'APA / PwC.', en: 'APA / PwC.' },
  gapA: {
    ar: 'موظفون يرون أن الإدارة تبالغ في تقييم صحتهم النفسية',
    en: 'Employees who say leaders overestimate their mental health',
  },
  engaged: { ar: 'منخرطون نفسياً', en: 'Engaged' },
  notEngaged: { ar: 'غير منخرطين أو منفصلون', en: 'Not engaged or actively disengaged' },
  saudiTitle: { ar: 'من كل 100 موظف في السعودية', en: 'Out of every 100 employees in Saudi Arabia' },
} satisfies Record<string, T>;

/** Supporting charts in the Evidence chapter. Only figures that exist in the sources are plotted. */
export function EvidenceCharts({ issue, mode = 'report' }: { issue: Issue; mode?: Mode }) {
  const { t, lang } = useLang();
  const s = issue.evidence.stats;

  if (issue.n === '02') {
    const [, pres, abs] = s;
    return (
      <div className="evcharts">
        <ChartFrame
          mode={mode}
          title={C.lossesTitle}
          caption={C.lossesCap}
          rows={[
            { item: t(C.absence), value: statText(abs, lang) },
            { item: t(C.presentee), value: statText(pres, lang) },
          ]}
        >
          <BarCompare
            mode={mode}
            rows={[
              { label: t(C.absence), value: parseFloat(val(abs.value)), display: statText(abs, lang) },
              { label: t(C.presentee), value: parseFloat(val(pres.value)), display: statText(pres, lang), emphasis: true },
            ]}
          />
        </ChartFrame>
        <ChartFrame
          mode={mode}
          title={C.ukTitle}
          caption={C.ukCap}
          rows={[
            { item: t(C.ukPresentee), value: '47%' },
            { item: t(C.ukRest), value: '—' },
          ]}
        >
          <SegmentedBar
            mode={mode}
            segments={[
              { label: t(C.ukPresentee), share: 47, inside: '47%', tone: 'signal' },
              { label: t(C.ukRest), share: 53, tone: 'muted' },
            ]}
          />
        </ChartFrame>
      </div>
    );
  }

  if (issue.n === '03') {
    const [a, b] = s;
    return (
      <div className="evcharts evcharts--one">
        <ChartFrame
          mode={mode}
          title={C.loadTitle}
          caption={C.loadCap}
          rows={[
            { item: t(C.loadA), value: val(a.value) },
            { item: t(C.loadB), value: val(b.value) },
          ]}
        >
          <div className="meters">
            <Meter mode={mode} label={t(C.loadA)} value={pctNum(val(a.value))} display={val(a.value)} tone="info" />
            <Meter mode={mode} label={t(C.loadB)} value={pctNum(val(b.value))} display={val(b.value)} delay={200} />
          </div>
        </ChartFrame>
      </div>
    );
  }

  if (issue.n === '07') {
    const [now, then, , gap] = s;
    return (
      <div className="evcharts">
        <ChartFrame
          mode={mode}
          title={C.mgrTitle}
          caption={C.mgrCap}
          rows={[
            { item: '2022', value: val(then.value) },
            { item: '2026', value: val(now.value) },
          ]}
        >
          <Slope
            mode={mode}
            title={t(C.mgrTitle)}
            from={{ label: '2022', value: pctNum(val(then.value)), display: val(then.value) }}
            to={{ label: '2026', value: pctNum(val(now.value)), display: val(now.value) }}
          />
        </ChartFrame>
        <ChartFrame mode={mode} title={C.gapTitle} caption={C.gapCap} rows={[{ item: t(C.gapA), value: val(gap.value) }]}>
          <div className="meters meters--center">
            <Meter mode={mode} label={t(C.gapA)} value={pctNum(val(gap.value))} display={val(gap.value)} />
          </div>
        </ChartFrame>
      </div>
    );
  }

  return null;
}

/** A Saudi-lens figure, where the issue has one that a picture helps (26 in 100 engaged). */
export function SaudiFigure({ issue, mode = 'report' }: { issue: Issue; mode?: Mode }) {
  const { t } = useLang();
  if (issue.n !== '02' || !issue.saudi.stat) return null;
  const v = val(issue.saudi.stat.value);
  const lit = pctNum(v);
  return (
    <ChartFrame
      mode={mode}
      title={C.saudiTitle}
      caption={issue.saudi.source}
      rows={[
        { item: t(C.engaged), value: v },
        { item: t(C.notEngaged), value: '74%' },
      ]}
    >
      <DotMatrix mode={mode} lit={lit} litLabel={`${v} ${t(C.engaged)}`} restLabel={`74% ${t(C.notEngaged)}`} />
    </ChartFrame>
  );
}

/** Small line glyph for issue cards — one per bespoke visual. */
export function CardGlyph({ kind, className = '' }: { kind: VisualKind; className?: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 64 64" className={`glyph ${className}`} aria-hidden="true" focusable="false">
      {kind === 'flatline' && (
        <>
          <path {...common} d="M4 36 H40" />
          <path {...common} className="glyph__hot" d="M40 36 L44 36 L47 24 L51 46 L54 36 L60 36" />
        </>
      )}
      {kind === 'iceberg' && (
        <>
          <path {...common} d="M4 24 H60" strokeDasharray="3 4" />
          <path {...common} d="M27 24 L32 12 L37 24" />
          <path {...common} className="glyph__hot" d="M22 24 L12 36 L16 52 L32 58 L50 50 L52 34 L42 24" />
        </>
      )}
      {kind === 'scale' && (
        <>
          <path {...common} d="M32 18 L32 54 M22 56 H42" />
          <path {...common} d="M10 28 L54 16" />
          <path {...common} className="glyph__hot" d="M4 40 H18 L14 46 H8 Z M10 28 L6 40 M10 28 L16 40" />
          <path {...common} d="M46 28 H60 L56 33 H50 Z M54 16 L48 28 M54 16 L58 28" />
        </>
      )}
      {kind === 'switchboard' && (
        <>
          <path {...common} d="M10 44 A22 22 0 0 1 54 44" />
          <path {...common} className="glyph__hot" d="M32 44 L46 26" />
          <circle cx="32" cy="44" r="3" fill="currentColor" />
          <path {...common} d="M14 54 H24 M40 54 H50" />
        </>
      )}
      {kind === 'funnel' && (
        <>
          <path {...common} d="M6 12 C 26 12, 30 30, 50 32 M6 24 C 26 24, 30 32, 50 32 M6 40 C 26 40, 30 34, 50 32" />
          <path {...common} className="glyph__hot" d="M6 52 C 26 52, 30 34, 50 32" />
          <circle cx="54" cy="32" r="5" {...common} />
        </>
      )}
      {kind === 'spectrum' && (
        <>
          <path {...common} d="M6 32 H58" />
          <circle cx="12" cy="32" r="4" fill="currentColor" />
          <circle cx="32" cy="32" r="7" {...common} className="glyph__hot" />
          <circle cx="52" cy="32" r="4" fill="currentColor" />
        </>
      )}
      {kind === 'network' && (
        <>
          <path {...common} d="M32 30 L12 18 M32 30 L52 18 M12 18 L52 18" />
          <path {...common} className="glyph__hot" d="M32 30 L18 50 M32 30 L46 50 M32 30 L32 54" />
          <circle cx="32" cy="30" r="6" fill="currentColor" className="glyph__hot-fill" />
          <circle cx="12" cy="18" r="3.5" fill="currentColor" />
          <circle cx="52" cy="18" r="3.5" fill="currentColor" />
          <circle cx="18" cy="50" r="3.5" fill="currentColor" className="glyph__hot-fill" />
          <circle cx="46" cy="50" r="3.5" fill="currentColor" className="glyph__hot-fill" />
          <circle cx="32" cy="54" r="3.5" fill="currentColor" className="glyph__hot-fill" />
        </>
      )}
    </svg>
  );
}
