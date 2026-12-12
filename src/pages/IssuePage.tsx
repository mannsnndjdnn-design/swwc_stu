import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CircleCheck,
  CircleHelp,
  EyeOff,
  Footprints,
  Landmark,
  LayoutDashboard,
  PlayCircle,
  Presentation,
  ScanEye,
  Share2,
  ShieldCheck,
  Timer,
  TriangleAlert,
} from 'lucide-react';
import { PresentMode } from '../components/PresentMode';
import { Reveal, StatValue } from '../components/Primitives';
import { StatGraphic } from '../visuals/StatGraphic';
import { IssueScene, Spot } from '../visuals/Scenes';
import { Khatam } from '../components/Khatam';
import { GuessReveal } from '../components/GuessReveal';
import { Explainer } from '../components/Explainer';
import { PublishKit } from '../components/PublishKit';
import { TeamCheck } from '../components/TeamCheck';
import { ISSUES } from '../content/issues';
import { CONCERNS } from '../content/series';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { useReducedMotion, useScrollSpy } from '../lib/hooks';
import { href } from '../lib/router';
import { EvidenceCharts, IssueVisual, SaudiFigure } from '../visuals';
import { ConcernIcon } from './shared';

const CHAPTERS = [
  { id: 'ch-blind', label: UI.chBlind },
  { id: 'ch-visual', label: UI.chVisual },
  { id: 'ch-evidence', label: UI.chEvidence },
  { id: 'ch-saudi', label: UI.chSaudi },
  { id: 'ch-decisions', label: UI.chDecisions },
  { id: 'ch-check', label: UI.chCheck },
  { id: 'ch-publish', label: UI.chPublish },
];

/** A "what the dashboard hides" line that does not give away the key figure before the reader guesses it. */
function hiddenLine(issue: Issue) {
  const v = typeof issue.hero.value === 'string' ? issue.hero.value.replace('−', '').replace(/[%×]/g, '') : '';
  const free = (r: Issue['reality'][number]) => !v || (!r.en.includes(v) && !r.ar.includes(v));
  // Prefer a line that stands on its own (not a continuation like "It also…").
  return issue.reality.find((r) => free(r) && !/^It\b/.test(r.en)) ?? issue.reality.find(free) ?? issue.reality[0];
}

/** Reading time for the whole report in the current language (≈200 wpm English, ≈160 wpm Arabic). */
function readMinutes(issue: Issue, t: (x: { ar: string; en: string }) => string) {
  const parts = [
    issue.paradox,
    issue.question,
    ...issue.dashboard,
    ...issue.reality,
    issue.visualCaption,
    issue.evidence.summary,
    ...issue.evidence.support,
    issue.saudi.text,
    ...issue.decisions.flatMap((d) => [d.title, d.body]),
  ];
  const words = parts.map((p) => t(p)).join(' ').split(/\s+/).length;
  const wpm = t({ ar: 'ar', en: 'en' }) === 'ar' ? 160 : 200;
  return Math.max(1, Math.round(words / wpm) + 1);
}

/** An eight-point star — a quiet nod to Saudi geometric ornament for the Saudi-lens panel. */
export function IssuePage({ issue }: { issue: Issue }) {
  const { t, dir } = useLang();
  const reduced = useReducedMotion();
  const [present, setPresent] = useState<number | null>(null);
  const [listen, setListen] = useState(0);
  const active = useScrollSpy(CHAPTERS.map((c) => c.id));
  const navRef = useRef<HTMLDivElement>(null);

  const idx = ISSUES.findIndex((i) => i.n === issue.n);
  const prev = ISSUES[idx - 1];
  const next = ISSUES[idx + 1];
  const Back = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const Fwd = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });

  // Keep the active chapter pill in view on narrow screens (scroll the pill row only, never the page).
  useEffect(() => {
    const nav = navRef.current;
    const btn = nav?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!nav || !btn) return;
    const n = nav.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    nav.scrollBy({ left: b.left + b.width / 2 - (n.left + n.width / 2), behavior: reduced ? 'auto' : 'smooth' });
  }, [active, reduced]);

  return (
    <article className="issue">
      {/* ── 1. The shock ─────────────────────────────────────────────── */}
      <header className="ish">
        <div className="container">
          <nav className="crumbs" aria-label={t(UI.allIssues)}>
            <a href={href({ name: 'library' })}>{t(UI.allIssues)}</a>
            <span aria-hidden="true">/</span>
            <span>
              {t(UI.issue)} <span className="num">#{issue.n}</span>
            </span>
          </nav>
          <div className="ish__grid">
            <div className="ish__copy">
              <IssueScene kind={issue.visual} className="ish__scene-m" />
              <p className="ish__title">
                <span className="num">#{issue.n}</span> {t(issue.title)}
              </p>
              <div className="ish__chips">
                <span className="chip chip--signal">{t(issue.kicker)}</span>
                {issue.concerns.map((c) => (
                  <a key={c} className="chip chip--link" href={href({ name: 'library', concern: c })}>
                    <ConcernIcon concern={c} />
                    {t(CONCERNS[c].title)}
                  </a>
                ))}
              </div>
              <h1 className="ish__hook">{t(issue.hook)}</h1>
              <p className="ish__paradox">{t(issue.paradox)}</p>
              <div className="ish__actions">
                <button type="button" className="btn btn--primary" onClick={() => setPresent(0)}>
                  <Presentation />
                  {t(UI.present)}
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    jump('ch-listen');
                    setListen((k) => k + 1);
                  }}
                >
                  <PlayCircle />
                  {t(UI.xpWatch)}
                </button>
                <button type="button" className="btn" onClick={() => jump('ch-publish')}>
                  <Share2 />
                  {t(UI.publish)}
                </button>
              </div>
            </div>
            <div className="ish__hero">
              <IssueScene kind={issue.visual} className="ish__scene" />
              <GuessReveal issueN={issue.n} stat={issue.hero}>
                <span className="ish__label">{t(UI.keyFinding)}</span>
                <StatValue stat={issue.hero} className="ish__num" />
                <p className="ish__herolbl">{t(issue.hero.label)}</p>
                <StatGraphic stat={issue.hero} className="ish__g sg--anim" legend />
              </GuessReveal>
              <p className="ish__src">
                {t(UI.source)}: {issue.evidence.source}
              </p>
            </div>
          </div>
          <section className="brief" aria-labelledby="brief-t">
            <header className="brief__hd">
              <h2 id="brief-t">
                <Timer aria-hidden="true" />
                {t(UI.briefTitle)}
              </h2>
              <span className="brief__time">
                <span className="num">{readMinutes(issue, t)}</span> {t(UI.briefRead)}
              </span>
            </header>
            <ol className="brief__rows">
              <li className="brief__row brief__row--why">
                <CircleHelp aria-hidden="true" />
                <div>
                  <b>{t(UI.briefWhy)}</b>
                  <p className="brief__q">{t(issue.question)}</p>
                </div>
              </li>
              <li className="brief__row brief__row--hidden">
                <EyeOff aria-hidden="true" />
                <div>
                  <b>{t(UI.briefHidden)}</b>
                  <p>{t(hiddenLine(issue))}</p>
                </div>
              </li>
              <li className="brief__row brief__row--first">
                <Footprints aria-hidden="true" />
                <div>
                  <b>{t(UI.briefFirst)}</b>
                  <p>
                    <button type="button" className="brief__link" onClick={() => jump('ch-decisions')}>
                      {t(issue.decisions[0].title)}
                    </button>
                  </p>
                </div>
              </li>
            </ol>
          </section>
        </div>
      </header>

      {/* ── 1b. The issue in 90 seconds ───────────────────────────────── */}
      <section id="ch-listen" className="section section--tight isec listen">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{t(UI.xpEyebrow)}</span>
            <h2>{t(UI.xpTitle)}</h2>
            <p>{t(UI.xpSub)}</p>
          </div>
          <div className="listen__grid">
            <Explainer issue={issue} autoStart={listen} />
          </div>
        </div>
      </section>

      <nav className="chapters" aria-label={t(UI.issue)}>
        <div className="container">
          <div className="chapters__row" ref={navRef}>
            {CHAPTERS.map((c, k) => (
              <button key={c.id} type="button" className="chapters__btn" aria-current={active === c.id ? 'true' : undefined} onClick={() => jump(c.id)}>
                <span className="num">{k + 1}</span>
                {t(c.label)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── 2. The blind spot ────────────────────────────────────────── */}
      <section id="ch-blind" className="section isec">
        <div className="container">
          <Reveal className="section-head">
            <Spot kind="blind" className="spot--head" />
            <span className="eyebrow">{t(UI.blindEyebrow)}</span>
            <h2>{t(UI.blindTitle)}</h2>
          </Reveal>
          <div className="gap">
            <Reveal className="gap__col gap__col--calm">
              <h3>
                <LayoutDashboard aria-hidden="true" />
                {t(UI.dashboardSays)}
              </h3>
              <ul>
                {issue.dashboard.map((d) => (
                  <li key={d.en}>
                    <CircleCheck aria-hidden="true" />
                    <span>{t(d)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="gap__mid" aria-hidden="true">
              <span>
                <ScanEye />
              </span>
            </div>
            <Reveal className="gap__col gap__col--signal" delay={160}>
              <h3>
                <TriangleAlert aria-hidden="true" />
                {t(UI.realitySays)}
              </h3>
              <ul>
                {issue.reality.map((d) => (
                  <li key={d.en}>
                    <TriangleAlert aria-hidden="true" />
                    <span>{t(d)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 3. The visual diagnosis ──────────────────────────────────── */}
      <section id="ch-visual" className="section isec isec--alt">
        <div className="container">
          <Reveal className="section-head">
            <Spot kind="visual" className="spot--head" />
            <span className="eyebrow">{t(UI.visualEyebrow)}</span>
            <h2>{t(issue.visualTitle)}</h2>
          </Reveal>
          <div className="vizwrap">
            <IssueVisual issue={issue} />
          </div>
          <p className="vizcap">{t(issue.visualCaption)}</p>
        </div>
      </section>

      {/* ── 4. The evidence ──────────────────────────────────────────── */}
      <section id="ch-evidence" className="section isec">
        <div className="container">
          <div className="ev">
            <Reveal className="ev__head">
            <Spot kind="evidence" className="spot--head" />
              <span className="eyebrow">{t(UI.evidenceEyebrow)}</span>
              <h2>{t(UI.evidenceTitle)}</h2>
              <div className="ev__source">
                <BookOpen aria-hidden="true" />
                <div>
                  <b>{issue.evidence.source}</b>
                  <span>{t(issue.evidence.sourceDetail)}</span>
                </div>
              </div>
              <p className="ev__summary">{t(issue.evidence.summary)}</p>
              {issue.evidence.support.length > 0 && (
                <div className="ev__support">
                  <h3>{t(UI.supporting)}</h3>
                  <ul>
                    {issue.evidence.support.map((s) => (
                      <li key={s.en}>{t(s)}</li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
            <div className={`ev__stats ev__stats--${issue.evidence.stats.length}`}>
              {issue.evidence.stats.map((s, k) => (
                <Reveal key={k} delay={k * 90} className="evstat">
                  <StatValue stat={s} className="evstat__num" />
                  <span className="evstat__lbl">{t(s.label)}</span>
                  <StatGraphic stat={s} className="evstat__g sg--anim" tone={k % 2 ? 'gold' : 'signal'} />
                </Reveal>
              ))}
            </div>
          </div>
          <EvidenceCharts issue={issue} />
        </div>
      </section>

      {/* ── 5. The Saudi lens ────────────────────────────────────────── */}
      <section id="ch-saudi" className="section isec isec--alt">
        <div className="container">
          <Reveal className="saudi">
            <div className="saudi__copy">
            <Spot kind="saudi" className="spot--head" />
              <span className="eyebrow eyebrow--gold">{t(UI.saudiEyebrow)}</span>
              <h2>{t(issue.saudi.headline)}</h2>
              <p className="saudi__text">{t(issue.saudi.text)}</p>
              <p className="saudi__src">
                <Landmark aria-hidden="true" />
                {t(issue.saudi.source)}
              </p>
            </div>
            <div className="saudi__fig">
              {issue.n === '02' ? (
                <SaudiFigure issue={issue} />
              ) : issue.saudi.stat ? (
                <div className="saudi__stat">
                  <Khatam className="saudi__khatam" />
                  <StatValue stat={issue.saudi.stat} className="saudi__num" />
                  <span>{t(issue.saudi.stat.label)}</span>
                  <StatGraphic stat={issue.saudi.stat} className="saudi__g sg--anim" tone="gold" legend />
                </div>
              ) : (
                <div className="saudi__stat saudi__stat--mark">
                  <Khatam className="saudi__khatam" />
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 6. Three decisions ───────────────────────────────────────── */}
      <section id="ch-decisions" className="section isec">
        <div className="container">
          <Reveal className="section-head">
            <Spot kind="decisions" className="spot--head" />
            <span className="eyebrow eyebrow--calm">{t(UI.decisionsEyebrow)}</span>
            <h2>{t(UI.decisionsTitle)}</h2>
          </Reveal>
          <ol className="decisions">
            {issue.decisions.map((d, k) => (
              <Reveal as="li" key={k} delay={k * 120} className="decision">
                <span className="decision__n num">{k + 1}</span>
                <h3>{t(d.title)}</h3>
                <p>{t(d.body)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 7. Team check ────────────────────────────────────────────── */}
      <section id="ch-check" className="section isec isec--alt">
        <div className="container check-wrap">
          <div className="section-head">
            <Spot kind="check" className="spot--head" />
            <span className="eyebrow">{t(UI.checkEyebrow)}</span>
            <h2>{t(UI.checkTitle)}</h2>
            <p>{t(issue.question)}</p>
          </div>
          <TeamCheck issue={issue} />
        </div>
      </section>

      {/* ── 8. Publish ───────────────────────────────────────────────── */}
      <section id="ch-publish" className="section isec">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{t(UI.pubEyebrow)}</span>
            <h2>{t(UI.pubTitle)}</h2>
            <p>{t(UI.pubSub)}</p>
          </div>
          <PublishKit issue={issue} onPresent={setPresent} />
        </div>
      </section>

      {/* ── References & next ────────────────────────────────────────── */}
      <section className="section section--tight refs">
        <div className="container">
          <h2 className="refs__title">{t(UI.refs)}</h2>
          <ol className="refs__list">
            {issue.refs.map((r) => (
              <li key={r.en}>{t(r)}</li>
            ))}
          </ol>
          <p className="refs__note">
            <ShieldCheck aria-hidden="true" />
            {t(UI.numbersNote)}
          </p>
          <nav className="pn" aria-label={t(UI.allIssues)}>
            {prev ? (
              <a className="pn__link" href={href({ name: 'issue', n: prev.n })}>
                <span className="pn__dir">
                  <Back /> {t(UI.prevIssue)}
                </span>
                <span className="pn__t">
                  <span className="num">#{prev.n}</span> {t(prev.title)}
                </span>
              </a>
            ) : (
              <span />
            )}
            {next ? (
              <a className="pn__link pn__link--next" href={href({ name: 'issue', n: next.n })}>
                <span className="pn__dir">
                  {t(UI.nextIssue)} <Fwd />
                </span>
                <span className="pn__t">
                  <span className="num">#{next.n}</span> {t(next.title)}
                </span>
              </a>
            ) : (
              <a className="pn__link pn__link--next" href={href({ name: 'series' })}>
                <span className="pn__dir">
                  {t(UI.navSeries)} <Fwd />
                </span>
                <span className="pn__t">{t(UI.nextTitle)}</span>
              </a>
            )}
          </nav>
        </div>
      </section>

      {present !== null && <PresentMode issue={issue} start={present} onClose={() => setPresent(null)} />}
    </article>
  );
}
