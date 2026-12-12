import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Captions, CaptionsOff, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { NARRATION, type Beat } from '../content/narration';
import { NARRATION_AUDIO } from '../content/narration-audio';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { formatNumber, splitMetric } from '../lib/format';
import { useElementWidth, useMediaQuery, useReducedMotion } from '../lib/hooks';
import { IssueScene, Spot } from '../visuals/Scenes';
import { StatGraphic, graphicFor } from '../visuals/StatGraphic';
import { SwwcLogo } from './SwwcLogo';
import { StatValue } from './Primitives';

/**
 * «العدد في 90 ثانية»: a narrated explainer, drawn live in HTML and driven by one clock.
 * Every visual state is a pure function of time `t`, so playback, scrubbing and frame-by-frame
 * MP4 rendering (scripts/render-video.mjs via window.__xpSeek) all show exactly the same thing.
 */

export type XpFormat = 'wide' | 'tall';
const SIZE: Record<XpFormat, [number, number]> = { wide: [1920, 1080], tall: [1080, 1350] };
const PAUSE = 0.45; // silence between beats when there is no recorded audio

export interface Timeline {
  dur: number;
  starts: number[];
  audio?: string;
}

/** Recorded timing when we have audio; otherwise an estimate from the length of the spoken text. */
export function timelineFor(n: string): Timeline {
  const a = NARRATION_AUDIO[n];
  if (a) return { dur: a.dur, starts: a.starts, audio: a.file };
  const beats = NARRATION[n] ?? [];
  const starts: number[] = [];
  let t = 0;
  for (const b of beats) {
    starts.push(t);
    t += Math.max(2.6, b.say.split(/\s+/).length * 0.43) + PAUSE;
  }
  return { dur: t, starts };
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (p: number) => 1 - Math.pow(1 - p, 3);

/** Enter animation for an element that appears `at` seconds into its beat. */
function enter(local: number, at: number, still: boolean, dist = 26): CSSProperties {
  const p = ease(clamp((local - at) / 0.6));
  return still ? { opacity: p } : { opacity: p, transform: `translateY(${(1 - p) * dist}px)` };
}

/** Split a caption into subtitle-sized pieces (≤ max chars, cut at punctuation), timed by their share of the text. */
export function captionChunks(text: string, max: number): string[] {
  const parts = text.split(/(?<=[.؟?!…:،,—])\s+/);
  const out: string[] = [];
  for (const p of parts) {
    const last = out[out.length - 1];
    if (last && (last + ' ' + p).length <= max) out[out.length - 1] = `${last} ${p}`;
    else out.push(p);
  }
  return out;
}
function captionAt(text: string, max: number, local: number, len: number) {
  const chunks = captionChunks(text, max);
  const total = chunks.reduce((a, c) => a + c.length, 0);
  let acc = 0;
  const pos = (clamp(local / Math.max(0.1, len - PAUSE)) * total);
  for (const c of chunks) {
    acc += c.length;
    if (pos < acc) return c;
  }
  return chunks[chunks.length - 1];
}

function beatAt(tl: Timeline, t: number) {
  let i = 0;
  for (let k = 0; k < tl.starts.length; k++) if (t >= tl.starts[k]) i = k;
  const end = tl.starts[i + 1] ?? tl.dur;
  return { i, local: t - tl.starts[i], len: end - tl.starts[i] };
}

/** The picture for one moment of the explainer. Pure: same issue + time → same frame. */
export function ExplainerStage({ issue, t, format, captions, still }: { issue: Issue; t: number; format: XpFormat; captions: boolean; still: boolean }) {
  const { t: tr, lang } = useLang();
  const beats = NARRATION[issue.n] ?? [];
  const tl = useMemo(() => timelineFor(issue.n), [issue.n]);
  const { i, local, len } = beatAt(tl, t);
  const beat: Beat | undefined = beats[i];
  const id = beat?.id ?? 'hook';
  const e = (at: number, d?: number) => enter(local, at, still, d);
  const frac = (k: number, n: number) => (len * 0.75 * k) / n; // stagger items across the first 3/4 of a beat

  const hero = issue.hero;
  const metric = typeof hero.value === 'string' && !hero.pre && !hero.unit ? splitMetric(hero.value) : null;
  const countP = ease(clamp((local - 0.4) / 1.6));
  const heroShown = metric ? `${metric.pre}${formatNumber(metric.num * countP, metric.decimals, metric.grouped)}${metric.post}` : null;

  let body;
  switch (id) {
    case 'hook':
      body = (
        <div className="xp__grid">
          <div className="xp__art" style={e(0, 0)}>
            <IssueScene kind={issue.visual} className="xp__scene" />
          </div>
          <div className="xp__copy">
            <span className="xp__kicker" style={e(0.2)}>
              {tr(UI.issue)} <span className="num">#{issue.n}</span> · {tr(issue.kicker)}
            </span>
            <h2 className={tr(issue.hook).length > 60 ? 'xp__hook xp__hook--long' : 'xp__hook'} style={e(0.5)}>
              {tr(issue.hook)}
            </h2>
          </div>
        </div>
      );
      break;
    case 'blind':
      body = (
        <div className="xp__blind">
          <h3 className="xp__eyebrow" style={e(0)}>
            {tr(UI.blindTitle)}
          </h3>
          <div className="xp__cols">
            <ul className="xp__col xp__col--calm">
              <li className="xp__colh" style={e(0.2)}>
                {tr(UI.dashboardSays)}
              </li>
              {issue.dashboard.map((d, k) => (
                <li key={d.en} style={e(0.4 + frac(k, 6))}>
                  {tr(d)}
                </li>
              ))}
            </ul>
            <ul className="xp__col xp__col--signal">
              <li className="xp__colh" style={e(len * 0.35)}>
                {tr(UI.realitySays)}
              </li>
              {issue.reality.map((d, k) => (
                <li key={d.en} style={e(len * 0.4 + frac(k, 6))}>
                  {tr(d)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
      break;
    case 'proof': {
      const g = graphicFor(hero);
      body = (
        <div className="xp__proof">
          <span className="xp__eyebrow" style={e(0)}>
            {tr(UI.keyFinding)} · {issue.evidence.source}
          </span>
          <div className="xp__fig">
            <div className="xp__num" style={e(0.2)}>
              {heroShown ? <span className="num">{heroShown}</span> : <StatValue stat={hero} animate={false} />}
            </div>
            {g && (
              <div className="xp__g" style={{ ...e(0.4), ['--fill' as string]: countP }}>
                <StatGraphic stat={hero} className="xp__sg" legend />
              </div>
            )}
          </div>
          <p className="xp__lbl" style={e(0.6)}>
            {tr(hero.label)}
          </p>
          <div className="xp__stats">
            {issue.evidence.stats
              .filter((s) => s.value !== hero.value)
              .slice(0, format === 'tall' ? 1 : 2)
              .map((s, k) => (
                <div key={k} className="xp__stat" style={e(len * 0.35 + frac(k, 4))}>
                  <StatValue stat={s} animate={false} className="xp__statn" />
                  <span>{tr(s.label)}</span>
                </div>
              ))}
          </div>
        </div>
      );
      break;
    }
    case 'saudi':
      body = (
        <div className="xp__grid xp__grid--saudi">
          <div className="xp__art xp__art--spot" style={e(0, 0)}>
            <Spot kind="saudi" className="xp__spot" />
          </div>
          <div className="xp__copy">
            <span className="xp__eyebrow xp__eyebrow--gold" style={e(0.2)}>
              {tr(UI.saudiEyebrow)}
            </span>
            <h2 className="xp__title" style={e(0.4)}>
              {tr(issue.saudi.headline)}
            </h2>
            {issue.saudi.stat && (
              <div className="xp__sstat" style={e(len * 0.3)}>
                <StatValue stat={issue.saudi.stat} animate={false} className="xp__statn xp__statn--gold" />
                <span>{tr(issue.saudi.stat.label)}</span>
              </div>
            )}
          </div>
        </div>
      );
      break;
    case 'moves':
      body = (
        <div className="xp__moves">
          <span className="xp__eyebrow xp__eyebrow--calm" style={e(0)}>
            {tr(UI.slideDecisions)}
          </span>
          <ol className="xp__steps">
            {issue.decisions.map((d, k) => (
              <li key={k} className={`xp__step xp__step--${k}`} style={e(0.5 + frac(k, 3))}>
                <span className="num">{k + 1}</span>
                <b>{tr(d.title)}</b>
              </li>
            ))}
          </ol>
        </div>
      );
      break;
    default:
      body = (
        <div className="xp__ask">
          <span className="xp__eyebrow" style={e(0)}>
            {tr(UI.checkEyebrow)}
          </span>
          <h2 className="xp__q" style={e(0.3)}>
            {tr(issue.question)}
          </h2>
          <div className="xp__brand" style={e(len * 0.45)}>
            <SwwcLogo className="xp__logo" />
            <span>
              {tr(UI.brandName)} · SWWC 2027
            </span>
          </div>
        </div>
      );
  }

  const [w, h] = SIZE[format];
  return (
    <div className={`xp xp--${format} xp--${id}`} style={{ width: w, height: h }} dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
      <div className="xp__bg" aria-hidden="true" />
      <header className="xp__hdr">
        <SwwcLogo className="xp__hlogo" />
        <span className="xp__hsep" />
        <b>{tr(UI.brandName)}</b>
        <span className="xp__hnum num">#{issue.n}</span>
      </header>
      <div className="xp__body" key={id}>
        {body}
      </div>
      {captions && beat && (
        <p className="xp__cap" aria-hidden="true">
          <span>{captionAt(beat[lang], format === 'tall' ? (lang === 'ar' ? 64 : 70) : lang === 'ar' ? 110 : 120, local, len)}</span>
        </p>
      )}
      <div className="xp__prog" aria-hidden="true">
        <span style={{ inlineSize: `${(100 * clamp(t / tl.dur)).toFixed(2)}%` }} />
      </div>
    </div>
  );
}

/** Fits a fixed-size stage into whatever width it is given. */
function Fit({ format, children }: { format: XpFormat; children: ReactNode }) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [w, h] = SIZE[format];
  const s = width ? width / w : 0;
  return (
    <div ref={ref} className="xp-fit" style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="xp-fit__inner" style={{ transform: `scale(${s})`, visibility: s ? 'visible' : 'hidden' }}>
        {children}
      </div>
    </div>
  );
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** The player: stage + controls. Audio is the clock when present; otherwise a silent timer. */
export function Explainer({ issue, autoStart = 0 }: { issue: Issue; autoStart?: number }) {
  const { t: tr, lang } = useLang();
  const reduced = useReducedMotion();
  const format: XpFormat = useMediaQuery('(max-width: 640px)') ? 'tall' : 'wide';
  const tl = useMemo(() => timelineFor(issue.n), [issue.n]);
  const beats = NARRATION[issue.n] ?? [];
  const audio = useRef<HTMLAudioElement>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [audioOk, setAudioOk] = useState(!!tl.audio);
  const clock = useRef({ t: 0, at: 0 });
  const raf = useRef(0);

  const useAudio = audioOk && !!tl.audio;

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current);
    audio.current?.pause();
    setPlaying(false);
  }, []);

  const seek = useCallback(
    (v: number) => {
      const x = clamp(v, 0, tl.dur);
      clock.current = { t: x, at: performance.now() };
      if (audio.current) audio.current.currentTime = x;
      setTime(x);
    },
    [tl.dur],
  );

  const tick = useCallback(() => {
    let now: number;
    if (useAudio && audio.current) now = audio.current.currentTime;
    else now = clock.current.t + ((performance.now() - clock.current.at) / 1000) * rate;
    if (now >= tl.dur) {
      setTime(tl.dur);
      stop();
      return;
    }
    setTime(now);
    raf.current = requestAnimationFrame(tick);
  }, [useAudio, rate, tl.dur, stop]);

  const play = useCallback(async () => {
    const from = time >= tl.dur - 0.05 ? 0 : time;
    clock.current = { t: from, at: performance.now() };
    if (useAudio && audio.current) {
      audio.current.currentTime = from;
      audio.current.playbackRate = rate;
      try {
        await audio.current.play();
      } catch {
        setAudioOk(false);
      }
    }
    setPlaying(true);
    raf.current = requestAnimationFrame(tick);
  }, [time, tl.dur, useAudio, rate, tick]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  useEffect(() => {
    if (audio.current) audio.current.playbackRate = rate;
    if (playing) clock.current = { t: time, at: performance.now() };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate]);
  useEffect(() => {
    if (autoStart) void play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);
  // Restart from the top when the issue changes.
  useEffect(() => {
    stop();
    seek(0);
    setAudioOk(!!tl.audio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [issue.n]);

  const cur = beatAt(tl, time).i;

  return (
    <div className="xpp">
      <div className="xpp__screen">
        <Fit format={format}>
          <ExplainerStage issue={issue} t={time} format={format} captions={captions} still={reduced} />
        </Fit>
        {/* Click the picture to play/pause; the big button only shows at the start and the end. */}
        <button type="button" className="xpp__hit" tabIndex={-1} aria-hidden="true" onClick={() => (playing ? stop() : void play())} />
        {!playing && (time < 0.05 || time >= tl.dur - 0.05) && (
          <button type="button" className="xpp__big" onClick={() => void play()} aria-label={tr(UI.xpPlay)}>
            {time >= tl.dur - 0.05 ? <RotateCcw /> : <Play />}
          </button>
        )}
      </div>
      {tl.audio && <audio ref={audio} src={tl.audio} preload="metadata" muted={muted} onError={() => setAudioOk(false)} />}
      <div className="xpp__bar">
        <button type="button" className="xpp__btn" onClick={() => (playing ? stop() : void play())} aria-label={tr(playing ? UI.xpPause : UI.xpPlay)}>
          {playing ? <Pause /> : <Play />}
        </button>
        <div className="xpp__track">
          <input
            type="range"
            min={0}
            max={tl.dur}
            step={0.1}
            value={time}
            aria-label={tr(UI.xpSeek)}
            aria-valuetext={`${mmss(time)} / ${mmss(tl.dur)}`}
            onChange={(ev) => seek(Number(ev.target.value))}
          />
          <div className="xpp__marks" aria-hidden="true">
            {tl.starts.map((s, k) => (
              <span key={k} className={k === cur ? 'is-on' : ''} style={{ insetInlineStart: `${(100 * s) / tl.dur}%` }} />
            ))}
          </div>
        </div>
        <span className="xpp__time num">
          {mmss(time)} / {mmss(tl.dur)}
        </span>
        <button type="button" className="xpp__btn xpp__rate num" onClick={() => setRate((r) => (r === 1 ? 1.25 : 1))} aria-label={tr(UI.xpSpeed)}>
          {rate}×
        </button>
        <button type="button" className="xpp__btn" aria-pressed={captions} onClick={() => setCaptions((c) => !c)} aria-label={tr(UI.xpCaptions)}>
          {captions ? <Captions /> : <CaptionsOff />}
        </button>
        {useAudio && (
          <button type="button" className="xpp__btn" aria-pressed={muted} onClick={() => setMuted((m) => !m)} aria-label={tr(UI.xpMute)}>
            {muted ? <VolumeX /> : <Volume2 />}
          </button>
        )}
      </div>
      <ol className="xpp__chapters">
        {beats.map((b, k) => (
          <li key={b.id}>
            <button type="button" className={k === cur ? 'is-on' : ''} onClick={() => seek(tl.starts[k] + 0.01)}>
              <span className="num">{k + 1}</span>
              {tr(UI[`xpBeat_${b.id}` as const])}
            </button>
          </li>
        ))}
      </ol>
      {!useAudio && <p className="xpp__note">{tr(UI.xpSilent)}</p>}
      <details className="xpp__script">
        <summary>{tr(UI.xpScript)}</summary>
        <ol>
          {beats.map((b) => (
            <li key={b.id}>{b[lang]}</li>
          ))}
        </ol>
      </details>
    </div>
  );
}

declare global {
  interface Window {
    __xpSeek?: (t: number) => Promise<void>;
    __xpDur?: number;
  }
}

/** Full-size stage with no chrome, driven only by window.__xpSeek — what the MP4 renderer screenshots. */
export function ExplainerRender({ issue, format }: { issue: Issue; format: XpFormat }) {
  const [time, setTime] = useState(0);
  const tl = useMemo(() => timelineFor(issue.n), [issue.n]);
  useEffect(() => {
    window.__xpDur = tl.dur;
    window.__xpSeek = (t: number) =>
      new Promise<void>((res) => {
        setTime(t);
        requestAnimationFrame(() => requestAnimationFrame(() => res()));
      });
    document.documentElement.classList.add('xp-render');
    return () => {
      delete window.__xpSeek;
      document.documentElement.classList.remove('xp-render');
    };
  }, [tl.dur]);
  return <ExplainerStage issue={issue} t={time} format={format} captions still={false} />;
}
