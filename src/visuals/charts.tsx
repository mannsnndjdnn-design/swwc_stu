import { useState, type CSSProperties, type ReactNode } from 'react';
import { Table2, ChartColumn } from 'lucide-react';
import { Fig } from '../components/Primitives';
import { UI } from '../content/ui';
import { useLang, type Text } from '../i18n';
import { useInView } from '../lib/hooks';

export type Mode = 'report' | 'slide';
export type Tone = 'signal' | 'calm' | 'info' | 'muted';

/** A figure with a title, an optional caption, and a table twin for screen readers and keyboard users. */
export function ChartFrame({
  title,
  caption,
  rows,
  children,
  mode = 'report',
  className = '',
}: {
  title: Text;
  caption?: Text;
  rows: { item: string; value: string }[];
  children: ReactNode;
  mode?: Mode;
  className?: string;
}) {
  const { t } = useLang();
  const [table, setTable] = useState(false);
  return (
    <figure className={`chart ${className}`} data-mode={mode}>
      <figcaption className="chart__head">
        <span className="chart__title">{t(title)}</span>
        {mode === 'report' && (
          <button type="button" className="chart__toggle" onClick={() => setTable((v) => !v)} aria-pressed={table}>
            {table ? <ChartColumn /> : <Table2 />}
            <span>{t(table ? UI.showChart : UI.showTable)}</span>
          </button>
        )}
      </figcaption>
      {table ? (
        <table className="chart__table">
          <thead>
            <tr>
              <th scope="col">{t(UI.colItem)}</th>
              <th scope="col">{t(UI.colValue)}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.item}>
                <td>{r.item}</td>
                <td>
                  <Fig text={r.value} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        children
      )}
      {caption && <p className="chart__caption">{t(caption)}</p>}
    </figure>
  );
}

/** One ratio against its whole. The unfilled track is a dim step of the same hue. */
export function Meter({
  label,
  value,
  display,
  tone = 'signal',
  mode = 'report',
  delay = 0,
}: {
  label: string;
  value: number;
  display: string;
  tone?: Tone;
  mode?: Mode;
  delay?: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const on = mode === 'slide' || inView;
  return (
    <div ref={ref} className={`meter meter--${tone}`} style={{ '--v': on ? `${value}%` : '0%', '--delay': `${delay}ms` } as CSSProperties}>
      <div className="meter__row">
        <span className="meter__label">{label}</span>
        <span className="meter__value num">{display}</span>
      </div>
      <div className="meter__track" role="img" aria-label={`${label}: ${display}`}>
        <div className="meter__fill" />
      </div>
    </div>
  );
}

/** Horizontal bars on one baseline; one bar is the story (emphasis), the rest are context. */
export function BarCompare({
  rows,
  mode = 'report',
}: {
  rows: { label: string; value: number; display: string; emphasis?: boolean }[];
  mode?: Mode;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const on = mode === 'slide' || inView;
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <div ref={ref} className="bars" role="list">
      {rows.map((r, i) => {
        const pct = (r.value / max) * 100;
        return (
          <div key={r.label} className={`bars__row ${r.emphasis ? 'is-emph' : ''}`} role="listitem">
            <span className="bars__label">{r.label}</span>
            <div className="bars__lane">
              <div
                className="bars__fill"
                style={{ '--w': on ? `max(${pct}%, 6px)` : '0%', '--delay': `${i * 180}ms` } as CSSProperties}
              />
              <Fig text={r.display} className="bars__value" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** One whole split into parts, at a glance (tall segmented bar: share printed inside, legend names the parts). */
export function SegmentedBar({
  segments,
  mode = 'report',
}: {
  segments: { label: string; share: number; inside?: string; tone: Tone }[];
  mode?: Mode;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const on = mode === 'slide' || inView;
  return (
    <div ref={ref} className="segbar">
      <div className="segbar__bar" role="img" aria-label={segments.map((s) => `${s.label}${s.inside ? ` ${s.inside}` : ''}`).join(' · ')}>
        {segments.map((s, i) => (
          <div
            key={s.label}
            className={`segbar__seg segbar__seg--${s.tone}`}
            style={{ flexGrow: on ? s.share : i === 0 ? 0.001 : s.share, transitionDelay: `${i * 120}ms` }}
          >
            {s.inside && <span className="segbar__in num">{s.inside}</span>}
          </div>
        ))}
      </div>
      <ul className="legend">
        {segments.map((s) => (
          <li key={s.label}>
            <span className={`legend__swatch legend__swatch--${s.tone}`} />
            {s.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 100 dots: "N in every 100". */
export function DotMatrix({
  lit,
  litLabel,
  restLabel,
  mode = 'report',
  litTone = 'calm',
}: {
  lit: number;
  litLabel: string;
  restLabel: string;
  mode?: Mode;
  litTone?: Tone;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const on = mode === 'slide' || inView;
  return (
    <div ref={ref} className={`dots ${on ? 'is-on' : ''}`}>
      <div className="dots__grid" role="img" aria-label={`${litLabel} · ${restLabel}`}>
        {Array.from({ length: 100 }, (_, i) => (
          <span key={i} className={`dots__dot ${i < lit ? `is-lit dots__dot--${litTone}` : ''}`} style={{ transitionDelay: `${i * 9}ms` }} />
        ))}
      </div>
      <ul className="legend">
        <li>
          <span className={`legend__swatch legend__swatch--${litTone}`} />
          {litLabel}
        </li>
        <li>
          <span className="legend__swatch legend__swatch--muted" />
          {restLabel}
        </li>
      </ul>
    </div>
  );
}

/** Two points in time, one line: before → after. */
export function Slope({
  from,
  to,
  title,
  mode = 'report',
}: {
  from: { label: string; value: number; display: string };
  to: { label: string; value: number; display: string };
  title: string;
  mode?: Mode;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const on = mode === 'slide' || inView;
  const W = 420;
  const H = 210;
  const top = 34;
  const bottom = 170;
  const yMax = 40;
  const y = (v: number) => bottom - (v / yMax) * (bottom - top);
  const x1 = 96;
  const x2 = 324;
  return (
    <div ref={ref} className={`slope ${on ? 'is-on' : ''}`} dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}: ${from.label} ${from.display} → ${to.label} ${to.display}`}>
        {[0, 10, 20, 30, 40].map((g) => (
          <line key={g} x1={40} x2={W - 24} y1={y(g)} y2={y(g)} className="slope__grid" />
        ))}
        {[0, 20, 40].map((g) => (
          <text key={g} x={30} y={y(g) + 4} className="slope__tick" textAnchor="end">
            {g}%
          </text>
        ))}
        <line x1={x1} y1={y(from.value)} x2={x2} y2={y(to.value)} className="slope__line" pathLength={1} />
        <circle cx={x1} cy={y(from.value)} r={7} className="slope__dot slope__dot--from" />
        <circle cx={x2} cy={y(to.value)} r={8} className="slope__dot slope__dot--to" />
        <text x={x1} y={y(from.value) - 16} textAnchor="middle" className="slope__val">
          {from.display}
        </text>
        <text x={x2} y={y(to.value) - 16} textAnchor="middle" className="slope__val slope__val--to">
          {to.display}
        </text>
        <text x={x1} y={H - 10} textAnchor="middle" className="slope__x">
          {from.label}
        </text>
        <text x={x2} y={H - 10} textAnchor="middle" className="slope__x">
          {to.label}
        </text>
      </svg>
    </div>
  );
}
