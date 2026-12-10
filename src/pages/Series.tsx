import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronsLeft,
  ChevronsRight,
  Flag,
  Hash,
  Microscope,
  Shield,
} from 'lucide-react';
import { Reveal } from '../components/Primitives';
import { FingerprintPanel } from '../components/Fingerprint';
import { SwwcLogo } from '../components/SwwcLogo';
import { CONFIG } from '../config';
import { getIssue, ISSUES } from '../content/issues';
import { ANATOMY, CHARTER, CONCERN_ORDER, CONCERNS, ENGINES, STAGES } from '../content/series';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { addDays, daysBetween, formatDate, parseISODate, startOfToday, toISODate, upcomingSunday } from '../lib/format';
import { href } from '../lib/router';
import { Scaled } from '../slides/Scaled';
import { IssueSlide } from '../slides/Slides';
import { ConcernIcon } from './shared';

const LAUNCH_KEY = 'bs.launch';
const CHARTER_ICONS = { shield: Shield, microscope: Microscope, hash: Hash, flag: Flag };

function readLaunch(): Date {
  try {
    const saved = window.localStorage.getItem(LAUNCH_KEY);
    const d = saved ? parseISODate(saved) : null;
    if (d) return d;
  } catch {
    /* ignore */
  }
  return upcomingSunday();
}

export function Series() {
  const { t, lang, dir } = useLang();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const Flow = dir === 'rtl' ? ChevronsLeft : ChevronsRight;
  const example = getIssue('02')!;

  const [launch, setLaunch] = useState<Date>(readLaunch);
  const today = startOfToday();
  const conf = parseISODate(CONFIG.conference.start)!;

  const slots = useMemo(() => {
    const out: { date: Date; k: number }[] = [];
    for (let k = 0; k < 60; k++) {
      const date = addDays(launch, k * CONFIG.cadenceDays);
      if (daysBetween(date, conf) <= 0) break;
      out.push({ date, k });
    }
    return out;
  }, [launch, conf]);
  const daysLeft = daysBetween(today, conf);

  const onLaunch = (v: string) => {
    const d = parseISODate(v);
    if (!d) return;
    setLaunch(d);
    try {
      window.localStorage.setItem(LAUNCH_KEY, v);
    } catch {
      /* ignore */
    }
  };

  const facts = [
    [UI.factRhythm, UI.factRhythmL],
    [UI.factEvidence, UI.factEvidenceL],
    [UI.factLens, UI.factLensL],
    [UI.factBudget, UI.factBudgetL],
  ] as const;

  return (
    <div className="series">
      {/* ── What it is ───────────────────────────────────────────────── */}
      <section className="section shero">
        <div className="container">
          <div className="section-head shero__head">
            <span className="eyebrow">{t(UI.seriesEyebrow)}</span>
            <h1 className="page-title">{t(UI.seriesTitle)}</h1>
            <p className="lede">{t(UI.seriesLede)}</p>
          </div>
          <dl className="facts">
            {facts.map(([v, l], k) => (
              <Reveal key={k} delay={k * 80} className="fact">
                <dt>{t(l)}</dt>
                <dd>{t(v)}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Why it matters to decision-makers ────────────────────────── */}
      <section className="section section--tight">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t(UI.concernsEyebrow)}</span>
            <h2>{t(UI.whyTitle)}</h2>
            <p>{t(UI.whySub)}</p>
          </Reveal>
          <div className="concerns">
            {CONCERN_ORDER.map((c, k) => (
              <Reveal key={c} delay={k * 80} className="concern">
                <span className="concern__icon">
                  <ConcernIcon concern={c} />
                </span>
                <h3>{t(CONCERNS[c].title)}</h3>
                <p>{t(CONCERNS[c].line)}</p>
                <ul>
                  {ISSUES.filter((i) => i.concerns.includes(c)).map((i) => (
                    <li key={i.n}>
                      <a href={href({ name: 'issue', n: i.n })}>
                        <span className="num">#{i.n}</span> {t(i.title)}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── The metric you watch → the blind spot it hides ───────────── */}
      <section className="section section--tight">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t(UI.lensBadge)}</span>
            <h2>{t(UI.mapTitle)}</h2>
          </Reveal>
          <div className="map">
            <div className="map__row map__row--head" aria-hidden="true">
              <span>{t(UI.mapMetric)}</span>
              <span />
              <span>{t(UI.mapHides)}</span>
            </div>
            <ul className="map__list">
              {ISSUES.map((i) => (
                <li key={i.n}>
                  <a className="map__row" href={href({ name: 'issue', n: i.n })}>
                    <span className="map__metric">
                      <span className="map__dot" aria-hidden="true" />
                      {t(i.lens.kpi)}
                      <small>{t(i.lens.status)}</small>
                    </span>
                    <span className="map__arrow" aria-hidden="true">
                      <Flow />
                    </span>
                    <span className="map__hides">
                      <span className="map__val num">{i.lens.value}</span>
                      <span>{t(i.lens.truth)}</span>
                      <small>
                        <span className="num">#{i.n}</span> · {t(i.title)}
                      </small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Anatomy of an issue ──────────────────────────────────────── */}
      <section className="section section--tight anatomy">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t(UI.formulaEyebrow)}</span>
            <h2>{t(UI.anatomyTitle)}</h2>
            <p>{t(UI.anatomySub)}</p>
          </Reveal>
          <ol className="anatomy__list">
            {ANATOMY.map((a, k) => (
              <Reveal as="li" key={k} delay={(k % 4) * 70} className="anatomy__item">
                <a href={href({ name: 'issue', n: example.n })} className="anatomy__thumb" tabIndex={-1} aria-hidden="true">
                  <Scaled>
                    <IssueSlide issue={example} index={k} />
                  </Scaled>
                </a>
                <span className="anatomy__k">{k + 1}</span>
                <h3>{t(a.title)}</h3>
                <p>{t(a.line)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── How it starts and grows ──────────────────────────────────── */}
      <section className="section grow">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t(UI.growEyebrow)}</span>
            <h2>{t(UI.growTitle)}</h2>
            <p>{t(UI.growSub)}</p>
          </Reveal>
          <ol className="stages">
            {STAGES.map((s, k) => (
              <Reveal as="li" key={s.key} delay={k * 110} className="stage">
                <div className="stage__rail" aria-hidden="true">
                  <span className="stage__dot num">{k + 1}</span>
                </div>
                <div className="stage__body">
                  <span className="stage__label">{t(s.label)}</span>
                  <h3>{t(s.title)}</h3>
                  <dl>
                    <div>
                      <dt>{t(UI.whatLabel)}</dt>
                      <dd>{t(s.what)}</dd>
                    </div>
                    <div>
                      <dt>{t(UI.howLabel)}</dt>
                      <dd>{t(s.how)}</dd>
                    </div>
                    <div>
                      <dt>{t(UI.measureLabel)}</dt>
                      <dd>{t(s.measure)}</dd>
                    </div>
                  </dl>
                  <span className="chip chip--calm">{t(s.budget)}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Team fingerprint ─────────────────────────────────────────── */}
      <section className="section section--tight" id="sec-fingerprint">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t(UI.fpEyebrow)}</span>
            <h2>{t(UI.fpTitle)}</h2>
          </Reveal>
          <FingerprintPanel />
        </div>
      </section>

      {/* ── Publishing calendar ──────────────────────────────────────── */}
      <section className="section section--tight cal" id="sec-calendar">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t(UI.calEyebrow)}</span>
            <h2>{t(UI.calTitle)}</h2>
            <p>{t(UI.calSub)}</p>
          </Reveal>
          <div className="cal__grid">
            <div className="cal__side">
              <label className="cal__field">
                <span>
                  <CalendarDays aria-hidden="true" /> {t(UI.launchLabel)}
                </span>
                <input type="date" value={toISODate(launch)} onChange={(e) => onLaunch(e.target.value)} max={CONFIG.conference.start} />
              </label>
              <div className="cal__stats">
                <div>
                  <span className="cal__num">{slots.length}</span>
                  <span>{t(UI.issuesBefore)}</span>
                </div>
                <div>
                  <span className="cal__num">{Math.max(0, daysLeft)}</span>
                  <span>{t(UI.daysToConf)}</span>
                </div>
              </div>
              <p className="cal__conf">
                <SwwcLogo variant="mark" className="cal__swwc" label={null} />
                <span>
                  <b>SWWC 2027</b> · {t(UI.confDate)}
                </span>
              </p>
            </div>
            <ol className="cal__list">
              {slots.map(({ date, k }) => {
                const issue = ISSUES[k];
                const past = daysBetween(date, today) > 0;
                return (
                  <li key={k} className={`cal__slot ${issue ? '' : 'is-open'} ${past ? 'is-past' : ''}`}>
                    <span className="cal__date">{formatDate(date, lang, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    {issue ? (
                      <a href={href({ name: 'issue', n: issue.n })} className="cal__issue">
                        <span className="num">#{issue.n}</span> {t(issue.title)}
                      </a>
                    ) : (
                      <span className="cal__issue">
                        <span className="num">#{String(k + 1).padStart(2, '0')}</span> {t(UI.nextSlot)}
                      </span>
                    )}
                    <span className={`cal__status ${past ? 'is-past' : ''}`}>{t(past ? UI.published : UI.upcoming)}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Two engines ──────────────────────────────────────────────── */}
      <section className="section section--tight">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t(UI.enginesEyebrow)}</span>
            <h2>{t(UI.enginesTitle)}</h2>
            <p>{t(UI.enginesSub)}</p>
          </Reveal>
          <div className="engines">
            {(['community', 'conference'] as const).map((key, k) => {
              const e = ENGINES[key];
              return (
                <Reveal key={key} delay={k * 120} className={`engine engine--${key}`}>
                  <span className="engine__tag">{t(e.title)}</span>
                  <h3>{t(e.name)}</h3>
                  <div className="engine__cols">
                    <div>
                      <h4>{t(UI.scope)}</h4>
                      <ul>
                        {e.scope.map((s) => (
                          <li key={s.en}>{t(s)}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>{t(UI.kpis)}</h4>
                      <ul>
                        {e.kpis.map((s) => (
                          <li key={s.en}>{t(s)}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
            <div className="engines__feed" aria-hidden="true">
              <Flow />
              <span>{t(UI.feeds)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Neutrality charter ───────────────────────────────────────── */}
      <section className="section section--tight">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow eyebrow--gold">{t(UI.charterEyebrow)}</span>
            <h2>{t(UI.charterTitle)}</h2>
            <p>{t(UI.charterSub)}</p>
          </Reveal>
          <div className="charter">
            {CHARTER.map((c, k) => {
              const Icon = CHARTER_ICONS[c.icon];
              return (
                <Reveal key={k} delay={k * 80} className="charter__item">
                  <Icon aria-hidden="true" />
                  <h3>{t(c.title)}</h3>
                  <p>{t(c.body)}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <Reveal className="cta">
            <h2>{t(UI.ctaTitle)}</h2>
            <p>{t(UI.ctaBody)}</p>
            <div className="hero__ctas">
              <a className="btn btn--primary" href={href({ name: 'issue', n: '01' })}>
                {t(UI.heroCta1)}
                <Arrow />
              </a>
              <a className="btn" href={href({ name: 'library' })}>
                {t(UI.allIssues)}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
