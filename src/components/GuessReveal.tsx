import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { Eye, RotateCcw } from 'lucide-react';
import type { Stat } from '../content/types';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { graphicFor } from '../visuals/StatGraphic';

/**
 * «Guess first» (after NYT's "You Draw It"): the reader commits to a guess before seeing the
 * published figure; the distance between the two is their personal blind spot. Only for figures
 * graphicFor() can scale (shares, changes, ratios) — no invented scales. The gap shown is
 * arithmetic on the reader's own guess, never a new statistic.
 */

export interface GuessScale {
  max: number;
  step: number;
  truth: number;
  start: number;
  fmt: (v: number) => string;
}

export function guessScale(stat: Stat): GuessScale | null {
  const g = graphicFor(stat);
  if (!g) return null;
  const trim = (v: number) => String(Math.round(v * 10) / 10);
  if (g.kind === 'share') return { max: 100, step: 1, truth: g.n, start: 50, fmt: (v) => `${trim(v)}%` };
  if (g.kind === 'change') {
    const sign = g.n < 0 ? '−' : '+';
    return { max: 100, step: 1, truth: Math.abs(g.n), start: 50, fmt: (v) => `${sign}${trim(v)}%` };
  }
  return { max: 30, step: 0.5, truth: g.n, start: 5, fmt: (v) => `${trim(v)}×` };
}

const KEY = (n: string) => `bs.guess.${n}`;
const load = (n: string): number | null => {
  try {
    const v = window.localStorage.getItem(KEY(n));
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
};
const save = (n: string, v: number | null) => {
  try {
    if (v === null) window.localStorage.removeItem(KEY(n));
    else window.localStorage.setItem(KEY(n), String(v));
  } catch {
    /* private mode: the guess just won't persist */
  }
};

/** A track 0…max with the published value filled, the guess marked, and the gap between them shaded. */
export function GuessBar({ scale, guess, className = '' }: { scale: GuessScale; guess: number; className?: string }) {
  const { t } = useLang();
  const pct = (v: number) => `${(Math.min(v, scale.max) / scale.max) * 100}%`;
  const lo = Math.min(guess, scale.truth);
  const hi = Math.max(guess, scale.truth);
  return (
    <div className={`gbar ${className}`} aria-hidden="true">
      <div className="gbar__track">
        <span className="gbar__truth" style={{ inlineSize: pct(scale.truth) }} />
        <span className="gbar__gap" style={{ insetInlineStart: pct(lo), inlineSize: `calc(${pct(hi)} - ${pct(lo)})` }} />
        <span className="gbar__mark" style={{ insetInlineStart: pct(guess) } as CSSProperties}>
          <i />
        </span>
      </div>
      <div className="gbar__legend">
        <span className="gbar__k gbar__k--truth">{t(UI.guessTruth)}</span>
        <span className="gbar__k gbar__k--guess">{t(UI.guessYours)}</span>
        <span className="gbar__k gbar__k--gap">{t(UI.guessGap)}</span>
      </div>
    </div>
  );
}

interface Props {
  issueN: string;
  stat: Stat;
  /** Rendered once the figure is revealed (the normal hero card content). */
  children: ReactNode;
}

export function GuessReveal({ issueN, stat, children }: Props) {
  const { t } = useLang();
  const id = useId();
  const scale = guessScale(stat);
  const [guess, setGuess] = useState<number>(scale?.start ?? 0);
  const [done, setDone] = useState<null | 'guessed' | 'skipped'>(null);

  useEffect(() => {
    const saved = load(issueN);
    if (saved !== null && Number.isFinite(saved)) {
      setGuess(saved);
      setDone('guessed');
    } else {
      setGuess(scale?.start ?? 0);
      setDone(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [issueN]);

  if (!scale) return <>{children}</>;

  if (done === null) {
    return (
      <div className="guess">
        <span className="guess__eyebrow">{t(UI.guessEyebrow)}</span>
        <p className="guess__stmt">
          <output htmlFor={id} className="guess__val num">
            {scale.fmt(guess)}
          </output>{' '}
          <span>{t(stat.label)}</span>
        </p>
        <input
          id={id}
          className="guess__range"
          type="range"
          min={0}
          max={scale.max}
          step={scale.step}
          value={guess}
          aria-label={t(UI.guessLabel)}
          aria-valuetext={scale.fmt(guess)}
          onChange={(e) => setGuess(Number(e.target.value))}
        />
        <div className="guess__ends num" aria-hidden="true">
          <span>{scale.fmt(0)}</span>
          <span>{scale.fmt(scale.max)}</span>
        </div>
        <p className="guess__hint">{t(UI.guessHint)}</p>
        <div className="guess__btns">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              save(issueN, guess);
              setDone('guessed');
            }}
          >
            <Eye />
            {t(UI.guessReveal)}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => setDone('skipped')}>
            {t(UI.guessSkip)}
          </button>
        </div>
      </div>
    );
  }

  const gap = Math.round(Math.abs(guess - scale.truth) * 10) / 10;
  const close = gap <= scale.max * 0.05;
  const verdict = close ? UI.guessClose : guess < scale.truth ? UI.guessUnder : UI.guessOver;
  return (
    <>
      {children}
      {done === 'guessed' && (
        <div className="guess-res" role="status">
          <GuessBar scale={scale} guess={guess} />
          <p className="guess-res__line">
            <span>
              {t(UI.guessYours)}: <b className="num">{scale.fmt(guess)}</b>
            </span>
            <span className={close ? 'guess-res__gap is-close' : 'guess-res__gap'}>
              {t(UI.guessGap)}: <b className="num">{scale.max === 100 ? `${gap} ${t(UI.guessPoints)}` : `${gap}×`}</b>
            </span>
          </p>
          <p className="guess-res__verdict">{t(verdict)}</p>
          <button
            type="button"
            className="guess-res__again"
            onClick={() => {
              save(issueN, null);
              setGuess(scale.start);
              setDone(null);
            }}
          >
            <RotateCcw />
            {t(UI.guessAgain)}
          </button>
        </div>
      )}
    </>
  );
}
