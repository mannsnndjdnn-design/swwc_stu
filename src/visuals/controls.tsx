import type { ReactNode } from 'react';
import { useLang, type Text } from '../i18n';

/** A small segmented switch (radio group) used by the interactive visuals. */
export function Segmented<V extends string>({
  label,
  value,
  options,
  onChange,
  tone = 'signal',
}: {
  label: Text;
  value: V;
  options: { value: V; label: Text; icon?: ReactNode }[];
  onChange: (v: V) => void;
  tone?: 'signal' | 'calm';
}) {
  const { t } = useLang();
  return (
    <div className={`seg seg--${tone}`} role="radiogroup" aria-label={t(label)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          className="seg__opt"
          onClick={() => onChange(o.value)}
        >
          {o.icon}
          <span>{t(o.label)}</span>
        </button>
      ))}
    </div>
  );
}

/** Honesty label on a figure: "Illustrative", "Direction only", "Areas to scale"… */
export function VizTag({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'calm' }) {
  return <span className={`viz-tag viz-tag--${tone}`}>{children}</span>;
}
