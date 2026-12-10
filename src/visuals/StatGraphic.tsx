import type { CSSProperties } from 'react';
import type { Stat } from '../content/types';
import { UI } from '../content/ui';
import { useLang } from '../i18n';

/**
 * A "smart" unit chart for a published figure. The figure decides the chart, and every chart is exact:
 * - share  ("80.7%")  → a 100-square waffle; a decimal fills part of the next square (80 + 0.7), nothing is rounded;
 * - ratio  ("25.2×")  → one square against N squares;
 * - change ("−33%")   → a bar against a 100 baseline.
 * Figures with words, currencies or plain counts get no chart (return null) — we never invent a scale.
 * Built from HTML boxes, so CSS grid handles RTL and exports render identically. Sized in em: set font-size.
 */
export type Graphic =
  | { kind: 'share'; n: number }
  | { kind: 'ratio'; n: number; more: boolean }
  | { kind: 'change'; n: number };

export function graphicFor(stat: Stat | undefined): Graphic | null {
  if (!stat || typeof stat.value !== 'string' || stat.pre || stat.unit) return null;
  const v = stat.value.replace('−', '-').trim();
  let m = v.match(/^[~>]?(\d+(?:\.\d+)?)%$/);
  if (m && +m[1] > 0 && +m[1] <= 100) return { kind: 'share', n: +m[1] };
  m = v.match(/^([+-])(\d+(?:\.\d+)?)%$/);
  if (m) return { kind: 'change', n: (m[1] === '-' ? -1 : 1) * +m[2] };
  m = v.match(/^(>)?(\d+(?:\.\d+)?)×$/);
  if (m && +m[2] > 1 && +m[2] <= 60) return { kind: 'ratio', n: +m[2], more: !!m[1] };
  return null;
}

/** The cells of a unit chart: `full` whole cells, then one partial cell of `frac` (0–1). */
function cells(n: number) {
  const full = Math.floor(n + 1e-9);
  const frac = Math.round((n - full) * 100) / 100;
  return { full, frac };
}

interface Props {
  stat: Stat | undefined;
  className?: string;
  /** Show the one-line key under the chart ("each square = 1%"). */
  legend?: boolean;
  /** Colour of the highlighted cells. */
  tone?: 'signal' | 'calm' | 'gold';
}

export function StatGraphic({ stat, className = '', legend = false, tone = 'signal' }: Props) {
  const { t } = useLang();
  const g = graphicFor(stat);
  if (!g) return null;
  const cls = `sg sg--${g.kind} sg--${tone} ${className}`;

  if (g.kind === 'share') {
    const { full, frac } = cells(g.n);
    return (
      <div className={cls} aria-hidden="true">
        <div className="sg__waffle">
          {Array.from({ length: 100 }, (_, i) => (
            <span
              key={i}
              className={i < full ? 'sg__c sg__c--on' : 'sg__c'}
              style={{ '--i': i } as CSSProperties}
            >
              {i === full && frac > 0 && <span className="sg__part" style={{ inlineSize: `${frac * 100}%` }} />}
            </span>
          ))}
        </div>
        {legend && <span className="sg__key">{t(UI.sgSquare)}</span>}
      </div>
    );
  }

  if (g.kind === 'ratio') {
    const { full, frac } = cells(g.n);
    const total = full + (frac > 0 ? 1 : 0) + (g.more ? 1 : 0);
    return (
      <div className={total <= 6 ? `${cls} sg--few` : cls} aria-hidden="true">
        <div className="sg__ratio">
          <div className="sg__grp">
            <div className="sg__units sg__units--one">
              <span className="sg__c sg__c--base" />
            </div>
            <span className="sg__lbl num">1×</span>
          </div>
          <div className="sg__grp">
            <div className="sg__units" style={{ gridTemplateColumns: `repeat(${Math.min(total, 10)}, 1em)` }}>
              {Array.from({ length: total }, (_, i) => (
                <span
                  key={i}
                  className={i < full ? 'sg__c sg__c--on' : g.more && i === total - 1 ? 'sg__c sg__c--more' : 'sg__c'}
                  style={{ '--i': i } as CSSProperties}
                >
                  {i === full && frac > 0 && <span className="sg__part" style={{ inlineSize: `${frac * 100}%` }} />}
                </span>
              ))}
            </div>
            <span className="sg__lbl num">{stat && typeof stat.value === 'string' ? stat.value : ''}</span>
          </div>
        </div>
        {legend && <span className="sg__key">{t(UI.sgRatio)}</span>}
      </div>
    );
  }

  // change: a baseline of 100 and the changed bar, on one scale
  const max = Math.max(100, 100 + g.n);
  return (
    <div className={cls} aria-hidden="true">
      <div className="sg__bars">
        <span className="sg__blbl">{t(UI.sgBaseline)}</span>
        <span className="sg__track">
          <span className="sg__bar sg__bar--base" style={{ inlineSize: `${(100 / max) * 100}%` }} />
        </span>
        <span className="sg__blbl num">{stat && typeof stat.value === 'string' ? stat.value : ''}</span>
        <span className="sg__track">
          <span className="sg__bar sg__bar--on" style={{ inlineSize: `${((100 + g.n) / max) * 100}%` }} />
          {g.n < 0 && <span className="sg__gap" style={{ inlineSize: `${(-g.n / max) * 100}%` }} />}
        </span>
      </div>
    </div>
  );
}
