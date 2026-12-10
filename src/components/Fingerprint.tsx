import { forwardRef, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, Eye, LoaderCircle, Share2, ShieldCheck, Trash2, TriangleAlert } from 'lucide-react';
import { ISSUES } from '../content/issues';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { clearAllAnswers, levelOf, useCheckResults, type IssueResult } from '../lib/checks';
import { canShareFiles, downloadBlob, frameToPng, shareFile } from '../lib/exporter';
import { href } from '../lib/router';
import { Frame } from '../slides/Slides';
import { useToast } from './Toast';

/**
 * «Your team's fingerprint»: the reader's team checks across all seven issues, as a wheel.
 * Each issue is a wedge of three rings — one ring per answer that points at the blind spot —
 * so a team's pattern reads at a glance and is unique to them. Device-only data.
 */

const CX = 160;
const CY = 160;
const R0 = 50;
const RING = 28;
const GAP = 4;
const TONES = ['var(--calm)', 'var(--amber)', 'var(--signal)'];

const polar = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
};
function wedge(r1: number, r2: number, a1: number, a2: number) {
  const [x1, y1] = polar(r2, a1);
  const [x2, y2] = polar(r2, a2);
  const [x3, y3] = polar(r1, a2);
  const [x4, y4] = polar(r1, a1);
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M${x1},${y1} A${r2},${r2} 0 ${large} 1 ${x2},${y2} L${x3},${y3} A${r1},${r1} 0 ${large} 0 ${x4},${y4}Z`;
}

export function FingerprintWheel({ results, className = '' }: { results: IssueResult[]; className?: string }) {
  const step = 360 / results.length;
  const done = results.filter((r) => r.risk !== null).length;
  return (
    <svg viewBox="0 0 320 320" className={`fpw ${className}`} aria-hidden="true">
      <circle cx={CX} cy={CY} r={R0 - 8} fill="rgba(255,255,255,0.03)" stroke="rgba(148,170,214,0.18)" />
      {results.map((r, i) => {
        const a1 = i * step + GAP / 2;
        const a2 = (i + 1) * step - GAP / 2;
        const lvl = r.risk === null ? -1 : levelOf(r.risk);
        return (
          <g key={r.issue.n}>
            {[0, 1, 2].map((k) => {
              const d = wedge(R0 + k * RING + 2, R0 + (k + 1) * RING - 2, a1, a2);
              if (r.risk === null) return <path key={k} d={d} fill="none" stroke="rgba(148,170,214,0.28)" strokeDasharray="3 4" />;
              const on = k < r.risk;
              return <path key={k} d={d} fill={on ? TONES[lvl] : 'var(--calm)'} opacity={on ? 1 - k * 0.12 : 0.16} />;
            })}
            {(() => {
              const [x, y] = polar(R0 + 3 * RING + 14, (a1 + a2) / 2);
              return (
                <text x={x} y={y} className="fpw__n" textAnchor="middle" dominantBaseline="central" direction="ltr">
                  {r.issue.n}
                </text>
              );
            })()}
          </g>
        );
      })}
      <text x={CX} y={CY - 6} className="fpw__big" textAnchor="middle" dominantBaseline="central" direction="ltr">
        {done}/7
      </text>
    </svg>
  );
}

function LevelChip({ risk }: { risk: number | null }) {
  const { t } = useLang();
  if (risk === null)
    return (
      <span className="fpchip fpchip--none">
        <span className="fpchip__l">{t(UI.fpNotYet)}</span>
        <span className="num fpchip__dash">—</span>
      </span>
    );
  const lvl = levelOf(risk);
  const Icon = [ShieldCheck, Eye, TriangleAlert][lvl];
  return (
    <span className={`fpchip fpchip--${lvl}`}>
      <Icon aria-hidden="true" />
      <span className="fpchip__l">{t([UI.check0, UI.check1, UI.check2][lvl])}</span>
      <span className="num">{risk}/3</span>
    </span>
  );
}

/** The 1080×1350 shareable card. */
export const FingerprintCard = forwardRef<HTMLDivElement, { results: IssueResult[] }>(function FingerprintCard({ results }, ref) {
  const { t } = useLang();
  return (
    <Frame ref={ref} issue={ISSUES[0]} index={-1} variant="fp" meta={t(UI.fpEyebrow)} note={t(UI.fpCardCta)}>
      <h1 className="sl__fptitle">{t(UI.fpCardTitle)}</h1>
      <div className="sl__fp">
        <FingerprintWheel results={results} className="sl__fpw" />
        <ol className="sl__fplist">
          {results.map((r) => (
            <li key={r.issue.n}>
              <span className="num sl__fpn">{r.issue.n}</span>
              <span className="sl__fpt">{t(r.issue.kicker)}</span>
              <LevelChip risk={r.risk} />
            </li>
          ))}
        </ol>
      </div>
      <ul className="sl__fpkey">
        {[UI.check0, UI.check1, UI.check2, UI.fpNotYet].map((l, k) => (
          <li key={k} className={`sl__fpk sl__fpk--${k}`}>
            {t(l)}
          </li>
        ))}
      </ul>
      <p className="sl__fpnote">{t(UI.fpCardNote)}</p>
    </Frame>
  );
});

export function FingerprintPanel() {
  const { t, lang, dir } = useLang();
  const notify = useToast();
  const results = useCheckResults();
  const card = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const Go = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const done = results.filter((r) => r.risk !== null).length;
  const signals = results.reduce((s, r) => s + (r.risk ?? 0), 0);
  const name = `blind-spot-fingerprint-${lang}.png`;

  const run = async (k: string, f: () => Promise<void>) => {
    setBusy(k);
    try {
      await f();
    } catch {
      notify(t(UI.toastFailed), 'error');
    } finally {
      setBusy(null);
    }
  };
  const download = () =>
    run('dl', async () => {
      await downloadBlob(await frameToPng(card.current!), name);
      notify(t(UI.toastDownloaded));
    });
  const share = () =>
    run('share', async () => {
      const blob = await frameToPng(card.current!);
      const res = await shareFile(new File([blob], name, { type: 'image/png' }), t(UI.fpCardTitle), t(UI.fpEyebrow));
      if (res === 'unsupported') await downloadBlob(blob, name);
    });
  const spin = <LoaderCircle className="spin" />;

  return (
    <div className="fp">
      <div className="fp__viz">
        <FingerprintWheel results={results} />
        <div className="fp__stats">
          <span>
            <b className="num">{done}/7</b> {t(UI.fpDone)}
          </span>
          <span>
            <b className="num">{signals}</b> {t(UI.fpSignals)}
          </span>
        </div>
      </div>
      <div className="fp__side">
        {done === 0 && <p className="fp__empty">{t(UI.fpEmpty)}</p>}
        <ol className="fp__list">
          {results.map((r) => (
            <li key={r.issue.n}>
              <a href={`${href({ name: 'issue', n: r.issue.n })}`} className="fp__row">
                <span className="num fp__n">{r.issue.n}</span>
                <span className="fp__t">{t(r.issue.title)}</span>
                {r.risk === null ? (
                  <span className="fp__take">
                    {t(UI.fpTake)} <Go aria-hidden="true" />
                  </span>
                ) : (
                  <LevelChip risk={r.risk} />
                )}
              </a>
            </li>
          ))}
        </ol>
        <div className="fp__btns">
          <button type="button" className="btn btn--primary" onClick={download} disabled={!done || !!busy}>
            {busy === 'dl' ? spin : <Download />}
            {t(UI.fpDownload)}
          </button>
          {canShareFiles() && (
            <button type="button" className="btn" onClick={share} disabled={!done || !!busy}>
              {busy === 'share' ? spin : <Share2 />}
              {t(UI.fpShare)}
            </button>
          )}
          {done > 0 && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={clearAllAnswers}>
              <Trash2 />
              {t(UI.fpClear)}
            </button>
          )}
        </div>
        <p className="fp__note">
          <ShieldCheck aria-hidden="true" />
          {t(UI.fpSub)}
        </p>
      </div>
      <div className="fp__offscreen" aria-hidden="true">
        <FingerprintCard ref={card} results={results} />
      </div>
    </div>
  );
}
