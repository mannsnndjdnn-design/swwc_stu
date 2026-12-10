import { useState } from 'react';
import { Building2, CircleAlert, CircleCheck, House, TriangleAlert } from 'lucide-react';
import { StatValue } from '../components/Primitives';
import type { Issue, Stat } from '../content/types';
import { useLang, type T } from '../i18n';
import type { Mode } from './charts';

type Key = 'mandate' | 'hybrid' | 'remote';

const L = {
  prompt: { ar: 'أين تقع منظمتك؟', en: 'Where does your organization sit?' },
  office: { ar: 'المكتب', en: 'Office' },
  remote: { ar: 'عن بُعد', en: 'Remote' },
  newHires: { ar: 'يُضعف توجيه الموظفين الجدد', en: 'Weakens how new hires are guided' },
  caveat: { ar: 'تنبيه', en: 'Caveat' },
} satisfies Record<string, T>;

export function Spectrum({ issue, mode = 'report' }: { issue: Issue; mode?: Mode }) {
  const { t } = useLang();
  const [sel, setSel] = useState<Key>('mandate');
  const active: Key = mode === 'slide' ? 'hybrid' : sel;
  const [resign, perf, profit, fill] = issue.evidence.stats;

  const stops: { key: Key; name: T; src: T; tone: 'signal' | 'calm' | 'amber'; Icon: typeof CircleCheck; findings: (Stat | T)[] }[] = [
    {
      key: 'mandate',
      name: { ar: 'الإلزام الكامل بالمكتب', en: 'Full office mandate' },
      src: { ar: 'بيانات شركات S&P 500', en: 'S&P 500 company data' },
      tone: 'signal',
      Icon: TriangleAlert,
      findings: [profit, fill],
    },
    {
      key: 'hybrid',
      name: { ar: 'الهجين المنظم', en: 'Structured hybrid' },
      src: { ar: 'تجربة عشوائية محكّمة · Nature', en: 'Randomized controlled trial · Nature' },
      tone: 'calm',
      Icon: CircleCheck,
      findings: [resign, perf],
    },
    {
      key: 'remote',
      name: { ar: 'عن بُعد بالكامل دون هيكلة', en: 'Fully remote, unstructured' },
      src: { ar: 'تنبيه من الأدلة نفسها', en: 'A caveat from the same evidence' },
      tone: 'amber',
      Icon: CircleAlert,
      findings: [L.newHires],
    },
  ];

  const isStat = (f: Stat | T): f is Stat => 'label' in f;

  return (
    <div className="spec" data-mode={mode}>
      {mode === 'report' && <p className="spec__prompt">{t(L.prompt)}</p>}
      <div className="spec__track">
        <span className="spec__end">
          <Building2 /> {t(L.office)}
        </span>
        <div className="spec__rail" role={mode === 'report' ? 'radiogroup' : undefined} aria-label={t(L.prompt)}>
          <span className="spec__line" aria-hidden="true" />
          {stops.map((s) =>
            mode === 'report' ? (
              <button
                key={s.key}
                type="button"
                role="radio"
                aria-checked={active === s.key}
                data-on={active === s.key}
                className={`spec__stop spec__stop--${s.tone}`}
                onClick={() => setSel(s.key)}
              >
                <span className="spec__dot" aria-hidden="true" />
                <span className="spec__name">{t(s.name)}</span>
              </button>
            ) : (
              <span key={s.key} className={`spec__stop spec__stop--${s.tone}`} data-on={active === s.key}>
                <span className="spec__dot" aria-hidden="true" />
                <span className="spec__name">{t(s.name)}</span>
              </span>
            ),
          )}
        </div>
        <span className="spec__end">
          {t(L.remote)} <House />
        </span>
      </div>
      <div className="spec__cards">
        {stops.map((s) => (
          <article key={s.key} className={`spec__card spec__card--${s.tone} ${active === s.key ? 'is-active' : ''}`} aria-live={mode === 'report' ? 'polite' : undefined}>
            <header>
              <s.Icon aria-hidden="true" />
              <div>
                <h4>{t(s.name)}</h4>
                <span className="spec__src">{t(s.src)}</span>
              </div>
            </header>
            <ul>
              {s.findings.map((f, i) =>
                isStat(f) ? (
                  <li key={i}>
                    <StatValue stat={f} animate={false} className="spec__val" />
                    <span className="spec__lbl">{t(f.label)}</span>
                  </li>
                ) : (
                  <li key={i} className="spec__caveat">
                    <span className="spec__val spec__val--word">{t(L.caveat)}</span>
                    <span className="spec__lbl">{t(f)}</span>
                  </li>
                ),
              )}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
