import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';
import type { Stat } from '../content/types';
import { useLang } from '../i18n';
import { formatNumber, splitMetric } from '../lib/format';
import { useInView, useReducedMotion } from '../lib/hooks';

/** Fades/slides children in the first time they enter the viewport. */
export function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
  style,
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ ...style, ['--d' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/**
 * A published figure that counts up the first time it is seen — and always lands on the exact published string.
 * Static mode (slides, exports) renders the final value immediately.
 */
export function CountUp({ value, static: isStatic = false, duration = 1400 }: { value: string; static?: boolean; duration?: number }) {
  const reduced = useReducedMotion();
  const parts = splitMetric(value);
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const [shown, setShown] = useState<string>(isStatic || !parts ? value : `${parts.pre}${formatNumber(0, parts.decimals, parts.grouped)}${parts.post}`);
  const raf = useRef(0);

  useEffect(() => {
    if (isStatic || !parts || reduced) {
      setShown(value);
      return;
    }
    if (!inView) return;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      if (p < 1) {
        setShown(`${parts.pre}${formatNumber(parts.num * eased, parts.decimals, parts.grouped)}${parts.post}`);
        raf.current = requestAnimationFrame(tick);
      } else {
        setShown(value);
      }
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, isStatic, reduced]);

  return (
    <span ref={ref} className="num">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

/** Renders a Stat value with its language-specific currency/scale words, e.g. "$46.73B" ↔ "46.73 مليار دولار". */
export function StatValue({ stat, animate = true, className = '' }: { stat: Stat; animate?: boolean; className?: string }) {
  const { t, lang } = useLang();
  if (typeof stat.value !== 'string') return <span className={`stat-word ${className}`}>{t(stat.value)}</span>;
  const pre = stat.pre ? t(stat.pre) : '';
  const unit = stat.unit ? t(stat.unit) : '';
  // English reads "$46.73B" as one token; Arabic sets the unit as a separate word after the number.
  if (lang === 'en' && (pre || unit)) {
    return (
      <span className={className}>
        <CountUp value={`${pre}${stat.value}${unit}`} static={!animate} />
      </span>
    );
  }
  return (
    <span className={className}>
      <CountUp value={stat.value} static={!animate} />
      {unit && <span className="stat-unit"> {unit}</span>}
    </span>
  );
}

/** Text form of a Stat value (for captions, aria labels, tables). */
export function statText(stat: Stat, lang: 'ar' | 'en'): string {
  if (typeof stat.value !== 'string') return stat.value[lang];
  const pre = stat.pre ? stat.pre[lang] : '';
  const unit = stat.unit ? stat.unit[lang] : '';
  return lang === 'en' ? `${pre}${stat.value}${unit}` : `${stat.value}${unit ? ` ${unit}` : ''}`;
}

/**
 * A figure as plain text. Pure figures ("25.2×", "−33%") are isolated left-to-right so their symbols stay put in Arabic;
 * figures that carry Arabic unit words ("46.73 مليار دولار") keep natural right-to-left order.
 */
export function Fig({ text, className = '' }: { text: string; className?: string }) {
  return /[؀-ۿ]/.test(text) ? <bdi className={className}>{text}</bdi> : <span className={`num ${className}`}>{text}</span>;
}
