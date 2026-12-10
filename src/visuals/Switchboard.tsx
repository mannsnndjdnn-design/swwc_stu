import { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, HandHelping, RotateCcw } from 'lucide-react';
import { UI } from '../content/ui';
import { useLang, type T } from '../i18n';
import type { Mode } from './charts';
import { VizTag } from './controls';

const AMPLIFY: T[] = [
  { ar: 'الرقابة الخوارزمية', en: 'Algorithmic monitoring' },
  { ar: 'تسريع الوتيرة', en: 'Accelerated pace' },
  { ar: 'قلق الإحلال', en: 'Replacement anxiety' },
];
const REDUCE: T[] = [
  { ar: 'أتمتة التوثيق', en: 'Automated documentation' },
  { ar: 'التدريب التطبيقي', en: 'Hands-on training' },
  { ar: 'وضوح الدور البشري', en: 'A clear human role' },
];

const L = {
  amplify: { ar: 'يضاعف الاحتراق', en: 'Amplifies burnout' },
  reduce: { ar: 'يخفض الإرهاق', en: 'Reduces exhaustion' },
  neutral: { ar: 'محايدة', en: 'Neutral' },
  readNeutral: { ar: 'التقنية وحدها: محايدة', en: 'The technology alone: neutral' },
  readMixed: { ar: 'إشارات متعارضة', en: 'Mixed signals' },
  readUp: { ar: 'يتجه نحو الاحتراق', en: 'Heading toward burnout' },
  readDown: { ar: 'يتجه نحو تخفيف الإرهاق', en: 'Heading toward relief' },
  surveil: { ar: 'نشرٌ للمراقبة', en: 'Deploy for surveillance' },
  support: { ar: 'نشرٌ للمساندة', en: 'Deploy for support' },
  reset: { ar: 'إعادة', en: 'Reset' },
  slideA: { ar: 'الأداة نفسها… للمراقبة', en: 'Same tool — for surveillance' },
  slideB: { ar: 'الأداة نفسها… للمساندة', en: 'Same tool — for support' },
  choices: { ar: 'خيارات التطبيق', en: 'Deployment choices' },
} satisfies Record<string, T>;

/** Semicircle dial. Needle angle shows direction only (one notch per active factor), never magnitude. */
function Gauge({ net, label }: { net: number; label: string }) {
  const deg = Math.max(-3, Math.min(3, net)) * 26;
  const cx = 200;
  const cy = 196;
  const r = 150;
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  };
  return (
    <svg viewBox="0 0 400 220" className="gauge mirror" role="img" aria-label={label}>
      <path d={arc(178, 122)} className="gauge__zone gauge__zone--calm" />
      <path d={arc(119, 61)} className="gauge__zone gauge__zone--muted" />
      <path d={arc(58, 2)} className="gauge__zone gauge__zone--signal" />
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
        const a = ((90 - k * 26) * Math.PI) / 180;
        return (
          <line
            key={k}
            x1={cx + (r - 26) * Math.cos(a)}
            y1={cy - (r - 26) * Math.sin(a)}
            x2={cx + (r - 16) * Math.cos(a)}
            y2={cy - (r - 16) * Math.sin(a)}
            className="gauge__tick"
          />
        );
      })}
      <g className="gauge__needle" style={{ transform: `rotate(${deg}deg)`, transformOrigin: `${cx}px ${cy}px` }}>
        <path d={`M${cx - 7} ${cy} L${cx} ${cy - r + 34} L${cx + 7} ${cy} Z`} />
      </g>
      <circle cx={cx} cy={cy} r={14} className="gauge__hub" />
    </svg>
  );
}

function GaugeLabels() {
  const { t } = useLang();
  return (
    <div className="gauge-lbls" aria-hidden="true">
      <span className="gauge-lbls__calm">
        <ArrowDown /> {t(L.reduce)}
      </span>
      <span className="gauge-lbls__mid">{t(L.neutral)}</span>
      <span className="gauge-lbls__signal">
        <ArrowUp /> {t(L.amplify)}
      </span>
    </div>
  );
}

export function Switchboard({ mode = 'report' }: { mode?: Mode }) {
  const { t } = useLang();
  const [amp, setAmp] = useState([false, false, false]);
  const [red, setRed] = useState([false, false, false]);

  if (mode === 'slide') {
    return (
      <div className="sw sw--slide" data-mode={mode}>
        {[
          { title: L.slideA, net: 3, list: AMPLIFY, tone: 'signal' as const, Icon: Eye },
          { title: L.slideB, net: -3, list: REDUCE, tone: 'calm' as const, Icon: HandHelping },
        ].map(({ title, net, list, tone, Icon }) => (
          <div key={tone} className={`sw__panel sw__panel--${tone}`}>
            <span className="sw__ptitle">
              <Icon /> {t(title)}
            </span>
            <Gauge net={net} label={t(title)} />
            <GaugeLabels />
            <ul className="sw__plist">
              {list.map((f) => (
                <li key={f.en}>
                  {tone === 'signal' ? <ArrowUp /> : <ArrowDown />}
                  {t(f)}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="viz-tags">
          <VizTag>{t(UI.directionOnly)}</VizTag>
        </div>
      </div>
    );
  }

  const nAmp = amp.filter(Boolean).length;
  const nRed = red.filter(Boolean).length;
  const net = nAmp - nRed;
  const reading = net > 0 ? L.readUp : net < 0 ? L.readDown : nAmp + nRed > 0 ? L.readMixed : L.readNeutral;
  const tone = net > 0 ? 'signal' : net < 0 ? 'calm' : 'muted';

  const toggle = (which: 'amp' | 'red', i: number) => {
    const set = which === 'amp' ? setAmp : setRed;
    set((arr) => arr.map((v, k) => (k === i ? !v : v)));
  };

  return (
    <div className="sw" data-mode={mode}>
      <div className="sw__dial">
        <Gauge net={net} label={t(reading)} />
        <GaugeLabels />
        <p className={`sw__reading sw__reading--${tone}`} aria-live="polite">
          {t(reading)}
        </p>
      </div>
      <div className="sw__groups" role="group" aria-label={t(L.choices)}>
        {([
          ['amp', AMPLIFY, amp, L.amplify, 'signal'],
          ['red', REDUCE, red, L.reduce, 'calm'],
        ] as const).map(([key, list, state, head, tn]) => (
          <div key={key} className={`sw__group sw__group--${tn}`}>
            <span className="sw__ghead">
              {tn === 'signal' ? <ArrowUp /> : <ArrowDown />}
              {t(head)}
            </span>
            {list.map((f, i) => (
              <button
                key={f.en}
                type="button"
                role="switch"
                aria-checked={state[i]}
                className="sw__toggle"
                onClick={() => toggle(key, i)}
              >
                <span className="sw__knob" aria-hidden="true" />
                <span>{t(f)}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="viz-controls">
        <button
          type="button"
          className="btn btn--sm"
          onClick={() => {
            setAmp([true, true, true]);
            setRed([false, false, false]);
          }}
        >
          <Eye /> {t(L.surveil)}
        </button>
        <button
          type="button"
          className="btn btn--sm"
          onClick={() => {
            setAmp([false, false, false]);
            setRed([true, true, true]);
          }}
        >
          <HandHelping /> {t(L.support)}
        </button>
        <button
          type="button"
          className="btn btn--sm btn--ghost"
          onClick={() => {
            setAmp([false, false, false]);
            setRed([false, false, false]);
          }}
        >
          <RotateCcw /> {t(L.reset)}
        </button>
        <VizTag>{t(UI.directionOnly)}</VizTag>
      </div>
    </div>
  );
}
