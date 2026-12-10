import { LayoutGrid } from 'lucide-react';
import { IssueCard } from '../components/IssueCard';
import { Reveal } from '../components/Primitives';
import { ISSUES } from '../content/issues';
import { CONCERN_ORDER, CONCERNS } from '../content/series';
import type { Concern } from '../content/types';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { href } from '../lib/router';
import { ConcernIcon } from './shared';

export function Library({ concern }: { concern?: Concern }) {
  const { t } = useLang();
  const list = concern ? ISSUES.filter((i) => i.concerns.includes(concern)) : ISSUES;

  return (
    <section className="section library">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{t(UI.libEyebrow)}</span>
          <h1 className="page-title">{t(UI.libTitle)}</h1>
          <p>{t(UI.libSub)}</p>
        </div>

        <nav className="filters" aria-label={t(UI.concernsEyebrow)}>
          <a className="filter" href={href({ name: 'library' })} aria-current={!concern ? 'page' : undefined}>
            <LayoutGrid aria-hidden="true" />
            {t(UI.libAll)}
          </a>
          {CONCERN_ORDER.map((c) => (
            <a key={c} className="filter" href={href({ name: 'library', concern: c })} aria-current={concern === c ? 'page' : undefined}>
              <ConcernIcon concern={c} />
              {t(CONCERNS[c].title)}
            </a>
          ))}
        </nav>

        {concern && <p className="filters__line">{t(CONCERNS[concern].line)}</p>}
        <p className="filters__count" aria-live="polite">
          <span className="num">{list.length}</span> {t(UI.libShowing)}
        </p>

        <div className="cards" key={concern ?? 'all'}>
          {list.map((i, k) => (
            <Reveal key={i.n} delay={(k % 3) * 70}>
              <IssueCard issue={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
