import { ArrowLeft, ArrowRight, CalendarClock, ListChecks, ScanEye, Zap } from 'lucide-react';
import { DashboardLens } from '../components/DashboardLens';
import { IssueCard } from '../components/IssueCard';
import { CountUp, Reveal, StatValue } from '../components/Primitives';
import { CONFIG } from '../config';
import { ISSUES } from '../content/issues';
import { CONCERN_ORDER, CONCERNS } from '../content/series';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { daysBetween, parseISODate, startOfToday } from '../lib/format';
import { href } from '../lib/router';
import { ConcernIcon } from './shared';

export function Home() {
  const { t, dir } = useLang();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const today = startOfToday();
  const start = parseISODate(CONFIG.conference.start)!;
  const end = parseISODate(CONFIG.conference.end)!;
  const days = daysBetween(today, start);
  const live = days <= 0 && daysBetween(today, end) >= 0;

  return (
    <>
      {/* ── Hero: every dashboard has a blind spot ───────────────────── */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">{t(UI.heroEyebrow)}</span>
            <h1 className="hero__title">
              <span>{t(UI.heroTitleA)}</span> <span className="hero__accent">{t(UI.heroTitleB)}</span>
            </h1>
            <p className="lede hero__sub">{t(UI.heroSub)}</p>
            <div className="hero__ctas">
              <a className="btn btn--primary" href={href({ name: 'issue', n: '01' })}>
                {t(UI.heroCta1)}
                <Arrow />
              </a>
              <a className="btn btn--ghost" href={href({ name: 'series' })}>
                {t(UI.heroCta2)}
              </a>
            </div>
          </div>
          <div className="hero__lens">
            <DashboardLens />
          </div>
        </div>
      </section>

      {/* ── Numbers you won't find in your reports ───────────────────── */}
      <section className="section section--tight metrics">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t(UI.metricsEyebrow)}</span>
            <h2>{t(UI.metricsTitle)}</h2>
            <p>{t(UI.metricsNote)}</p>
          </Reveal>
          <div className="metrics__grid">
            {ISSUES.map((i, k) => (
              <Reveal key={i.n} delay={k * 60} className="metric">
                <a href={href({ name: 'issue', n: i.n })} className="metric__link">
                  <span className="metric__n">
                    <span className="num">#{i.n}</span> · {t(i.kicker)}
                  </span>
                  <StatValue stat={i.hero} className="metric__num" />
                  <span className="metric__lbl">{t(i.hero.label)}</span>
                  <span className="metric__src">{i.evidence.source}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── The issues ────────────────────────────────────────────────── */}
      <section className="section issues-home">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t(UI.issuesEyebrow)}</span>
            <h2>{t(UI.issuesTitle)}</h2>
            <p>{t(UI.issuesSub)}</p>
          </Reveal>
          <Reveal className="concern-row">
            <span className="concern-row__lbl">{t(UI.concernsEyebrow)}</span>
            {CONCERN_ORDER.map((c) => (
              <a key={c} className="chip chip--link" href={href({ name: 'library', concern: c })}>
                <ConcernIcon concern={c} />
                {t(CONCERNS[c].title)}
              </a>
            ))}
          </Reveal>
          <div className="cards">
            {ISSUES.map((i, k) => (
              <Reveal key={i.n} delay={(k % 3) * 80}>
                <IssueCard issue={i} />
              </Reveal>
            ))}
            <Reveal delay={160} className="cards__next">
              <a className="icard icard--next" href={href({ name: 'series', section: 'calendar' })}>
                <CalendarClock className="icard__nexticon" aria-hidden="true" />
                <h3>{t(UI.nextTitle)}</h3>
                <p>{t(UI.nextBody)}</p>
                <span className="icard__go">
                  {t(UI.nextCta)}
                  <Arrow />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── The formula ──────────────────────────────────────────────── */}
      <section className="section section--tight formula">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">{t(UI.formulaEyebrow)}</span>
            <h2>{t(UI.formulaTitle)}</h2>
            <p>{t(UI.formulaSub)}</p>
          </Reveal>
          <ol className="formula__steps">
            {[
              { Icon: Zap, title: UI.formulaStep1, body: UI.formulaStep1Body },
              { Icon: ScanEye, title: UI.formulaStep2, body: UI.formulaStep2Body },
              { Icon: ListChecks, title: UI.formulaStep3, body: UI.formulaStep3Body },
            ].map(({ Icon, title, body }, k) => (
              <Reveal as="li" key={k} delay={k * 120} className="formula__step">
                <span className="formula__k">0{k + 1}</span>
                <span className="formula__icon">
                  <Icon />
                </span>
                <h3>{t(title)}</h3>
                <p>{t(body)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── The road to the conference ───────────────────────────────── */}
      <section className="section road">
        <div className="container">
          <Reveal className="road__card">
            <div className="road__copy">
              <span className="eyebrow eyebrow--gold">{t(UI.confEyebrow)}</span>
              <h2>{t(UI.confTitle)}</h2>
              <p>{t(UI.confBody)}</p>
              <div className="hero__ctas">
                <a className="btn btn--primary" href={href({ name: 'series' })}>
                  {t(UI.heroCta2)}
                  <Arrow />
                </a>
                {CONFIG.communityUrl && (
                  <a className="btn" href={CONFIG.communityUrl} target="_blank" rel="noopener noreferrer">
                    {t(UI.joinCommunity)}
                  </a>
                )}
              </div>
            </div>
            <div className="road__count">
              {days > 0 ? (
                <>
                  <span className="road__days">
                    <CountUp value={String(days)} />
                  </span>
                  <span className="road__lbl">{t(UI.daysTo)}</span>
                </>
              ) : (
                <span className="road__lbl road__lbl--big">{t(live ? UI.confLive : UI.confPast)}</span>
              )}
              <span className="road__date">
                {t(UI.conferenceName)}
                <br />
                {t(UI.confDate)}
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
