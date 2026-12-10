import { forwardRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, CircleCheck, TriangleAlert } from 'lucide-react';
import { Khatam } from '../components/Khatam';
import { StatValue } from '../components/Primitives';
import { SwwcLogo } from '../components/SwwcLogo';
import { CONFIG } from '../config';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { IssueVisual, SaudiFigure } from '../visuals';
import { StatGraphic, graphicFor } from '../visuals/StatGraphic';
import { IssueScene } from '../visuals/Scenes';

/** Seven slides per issue — the same anatomy every time (see ANATOMY in content/series.ts). */
export const SLIDE_COUNT = 7;

/** Pick a type size from text length, so long headlines never overflow a fixed 1080×1350 frame. */
const fit = (text: string, steps: [number, number][]) => {
  for (const [max, size] of steps) if (text.length <= max) return size;
  return steps[steps.length - 1][1];
};

interface FrameProps {
  issue: Issue;
  index: number;
  variant: string;
  note?: ReactNode;
  /** Replaces the issue number in the header (for cards that are not about one issue). */
  meta?: ReactNode;
  children: ReactNode;
}

/** The fixed chrome every frame shares: brand, issue number, page count, progress. */
export const Frame = forwardRef<HTMLDivElement, FrameProps>(function Frame({ issue, index, variant, note, meta, children }, ref) {
  const { t, lang, dir } = useLang();
  return (
    <div ref={ref} className={`sl sl--${variant}`} dir={dir} lang={lang}>
      <div className="sl__glow" aria-hidden="true" />
      {(variant === 'cover' || variant === 'wa') && <IssueScene kind={issue.visual} className="sl__scene" />}
      <header className="sl__hdr">
        <div className="sl__brand">
          <SwwcLogo className="sl__swwc" />
          <span className="sl__sep" aria-hidden="true" />
          <b>{t(UI.brandName)}</b>
        </div>
        <div className="sl__meta">
          <span className="sl__issue">
            {meta ?? (
              <>
                {t(UI.issue)} <span className="num">#{issue.n}</span>
              </>
            )}
          </span>
          {index >= 0 && (
            <span className="sl__count num">
              {index + 1}/{SLIDE_COUNT}
            </span>
          )}
        </div>
      </header>
      <div className="sl__body">{children}</div>
      <footer className="sl__ftr">
        {index >= 0 ? (
          <div className="sl__dots" aria-hidden="true">
            {Array.from({ length: SLIDE_COUNT }, (_, i) => (
              <span key={i} className={i === index ? 'is-on' : ''} />
            ))}
          </div>
        ) : (
          <span className="sl__conf">SWWC 2027 · {t(UI.confDate)}</span>
        )}
        {note && <span className="sl__note">{note}</span>}
      </footer>
    </div>
  );
});

function Eyebrow({ children, tone = 'signal' }: { children: ReactNode; tone?: 'signal' | 'calm' | 'gold' }) {
  return <span className={`sl__eyebrow sl__eyebrow--${tone}`}>{children}</span>;
}

/** One slide of an issue's carousel. */
export const IssueSlide = forwardRef<HTMLDivElement, { issue: Issue; index: number }>(function IssueSlide({ issue, index }, ref) {
  const { t, lang, dir } = useLang();
  const Next = dir === 'rtl' ? ArrowLeft : ArrowRight;

  switch (index) {
    // 1 — The shock
    case 0: {
      const hook = t(issue.hook);
      const size = fit(hook, lang === 'ar' ? [[34, 96], [48, 84], [64, 74], [999, 64]] : [[40, 92], [60, 82], [80, 72], [999, 62]]);
      return (
        <Frame
          ref={ref}
          issue={issue}
          index={index}
          variant="cover"
          note={
            <>
              {t(UI.swipe)} <Next className="sl__arrow" />
            </>
          }
        >
          <span className="sl__kicker">{t(issue.kicker)}</span>
          <h1 className="sl__hook" style={{ fontSize: size }}>
            {hook}
          </h1>
          <div className={graphicFor(issue.hero) ? 'sl__hero sl__hero--viz' : 'sl__hero'}>
            <StatValue stat={issue.hero} animate={false} className="sl__heronum" />
            <StatGraphic stat={issue.hero} className="sl__herog" legend />
            <span className="sl__herolbl">{t(issue.hero.label)}</span>
          </div>
        </Frame>
      );
    }

    // 2 — The blind spot: the dashboard vs. what is underneath
    case 1:
      return (
        <Frame ref={ref} issue={issue} index={index} variant="blind" note={t(issue.title)}>
          <Eyebrow>{t(UI.blindEyebrow)}</Eyebrow>
          <h2 className="sl__title">{t(UI.blindTitle)}</h2>
          <div className="sl__split">
            <section className="sl__panel sl__panel--calm">
              <h3>{t(UI.dashboardSays)}</h3>
              <ul>
                {issue.dashboard.map((d) => (
                  <li key={d.en}>
                    <CircleCheck />
                    <span>{t(d)}</span>
                  </li>
                ))}
              </ul>
            </section>
            <div className="sl__waterline" aria-hidden="true">
              <span>{t(UI.waterline)}</span>
            </div>
            <section className="sl__panel sl__panel--signal">
              <h3>{t(UI.realitySays)}</h3>
              <ul>
                {issue.reality.map((d) => (
                  <li key={d.en}>
                    <TriangleAlert />
                    <span>{t(d)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </Frame>
      );

    // 3 — The evidence
    case 2: {
      const stats = issue.evidence.stats;
      return (
        <Frame ref={ref} issue={issue} index={index} variant="evidence" note={t(UI.numbersNote)}>
          <Eyebrow>{t(UI.slideEvidence)}</Eyebrow>
          <h2 className="sl__source">{issue.evidence.source}</h2>
          <p className="sl__srcdetail">{t(issue.evidence.sourceDetail)}</p>
          <div className={`sl__stats sl__stats--${stats.length}`}>
            {stats.map((s, i) => (
              <div key={i} className={graphicFor(s) ? 'sl__stat sl__stat--viz' : 'sl__stat'}>
                <StatValue stat={s} animate={false} className="sl__statnum" />
                <span className="sl__statlbl">{t(s.label)}</span>
                <StatGraphic stat={s} className="sl__statg" tone={i % 2 ? 'gold' : 'signal'} />
              </div>
            ))}
          </div>
          {issue.evidence.support.length > 0 && <p className="sl__support">{t(issue.evidence.support[issue.evidence.support.length - 1])}</p>}
        </Frame>
      );
    }

    // 4 — The visual diagnosis
    case 3:
      return (
        <Frame ref={ref} issue={issue} index={index} variant="visual">
          <Eyebrow>{t(UI.visualEyebrow)}</Eyebrow>
          <h2 className="sl__title sl__title--sm">{t(issue.visualTitle)}</h2>
          <div className={`sl__visual sl__visual--${issue.visual}`}>
            <IssueVisual issue={issue} mode="slide" />
          </div>
          <p className="sl__caption">{t(issue.visualCaption)}</p>
        </Frame>
      );

    // 5 — The Saudi lens
    case 4: {
      const stat = issue.saudi.stat;
      const figure = issue.n === '02';
      return (
        <Frame ref={ref} issue={issue} index={index} variant={figure ? 'saudi sl--saudi-fig' : stat ? 'saudi' : 'saudi sl--saudi-text'} note={t(issue.saudi.source)}>
          {!stat && !figure && <Khatam className="sl__khatam" />}
          <Eyebrow tone="gold">{t(UI.saudiEyebrow)}</Eyebrow>
          <h2 className="sl__title sl__title--xl">{t(issue.saudi.headline)}</h2>
          {figure ? (
            <div className="sl__saudifig">
              <SaudiFigure issue={issue} mode="slide" />
            </div>
          ) : (
            stat && (
              <div className={graphicFor(stat) ? 'sl__bigstat sl__bigstat--viz' : 'sl__bigstat'}>
                <StatValue stat={stat} animate={false} className="sl__bigval" />
                <span>{t(stat.label)}</span>
                <StatGraphic stat={stat} className="sl__bigg" tone="gold" legend />
              </div>
            )
          )}
          {stat || figure ? (
            <p className="sl__text">{t(issue.saudi.text)}</p>
          ) : (
            <div className="sl__lens">
              <p className="sl__text">{t(issue.saudi.text)}</p>
            </div>
          )}
        </Frame>
      );
    }

    // 6 — Three decisions
    case 5:
      return (
        <Frame ref={ref} issue={issue} index={index} variant="decisions" note={t(issue.title)}>
          <Eyebrow tone="calm">{t(UI.decisionsEyebrow)}</Eyebrow>
          <h2 className="sl__title">{t(UI.slideDecisions)}</h2>
          <ol className="sl__decisions">
            {issue.decisions.map((d, i) => (
              <li key={i}>
                <span className="sl__dn num">{i + 1}</span>
                <div>
                  <h3>{t(d.title)}</h3>
                  <p>{t(d.body)}</p>
                </div>
              </li>
            ))}
          </ol>
        </Frame>
      );

    // 7 — The conversation
    default:
      return (
        <Frame ref={ref} issue={issue} index={index} variant="close" note={`SWWC 2027 · ${t(UI.confDate)}`}>
          <Eyebrow>{t(UI.checkEyebrow)}</Eyebrow>
          <h2 className="sl__question">{t(issue.question)}</h2>
          <div className="sl__cta">
            <p className="sl__ctabig">{t(UI.slideCloseCta)}</p>
            <p className="sl__ctasub">
              {t(UI.brandName)} · {t(UI.slideFollow)}
            </p>
            <p className="sl__tags">{CONFIG.hashtags[lang].join('  ')}</p>
          </div>
          <div className="sl__refs">
            <h4>{t(UI.sources)}</h4>
            <ul>
              {issue.refs.map((r) => (
                <li key={r.en}>{t(r)}</li>
              ))}
            </ul>
          </div>
        </Frame>
      );
  }
});

/** A single summary image for WhatsApp groups and status. */
export const WhatsAppCard = forwardRef<HTMLDivElement, { issue: Issue }>(function WhatsAppCard({ issue }, ref) {
  const { t, lang } = useLang();
  const hook = t(issue.hook);
  const size = fit(hook, lang === 'ar' ? [[34, 80], [48, 72], [64, 64], [999, 56]] : [[40, 78], [60, 70], [80, 62], [999, 54]]);
  return (
    <Frame ref={ref} issue={issue} index={-1} variant="wa" note={t(UI.slideFollow)}>
      <span className="sl__kicker">{t(issue.kicker)}</span>
      <h1 className="sl__hook" style={{ fontSize: size }}>
        {hook}
      </h1>
      <div className="sl__hero sl__hero--row">
        <StatValue stat={issue.hero} animate={false} className="sl__heronum" />
        <span className="sl__herolbl">{t(issue.hero.label)}</span>
      </div>
      <div className="sl__wadec">
        <h3>{t(UI.slideDecisions)}</h3>
        <ol>
          {issue.decisions.map((d, i) => (
            <li key={i}>
              <span className="sl__dn num">{i + 1}</span>
              <span>{t(d.title)}</span>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
});
