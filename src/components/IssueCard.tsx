import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CONCERNS } from '../content/series';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { href } from '../lib/router';
import { CardGlyph } from '../visuals';
import { StatValue } from './Primitives';
import { IssueScene } from '../visuals/Scenes';
import { StatGraphic, graphicFor } from '../visuals/StatGraphic';

export function IssueCard({ issue }: { issue: Issue }) {
  const { t, dir } = useLang();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  return (
    <a className="icard" href={href({ name: 'issue', n: issue.n })}>
      <IssueScene kind={issue.visual} className="icard__scene" />
      <div className="icard__top">
        <span className="icard__n">
          {t(UI.issue)} <span className="num">#{issue.n}</span>
        </span>
        <CardGlyph kind={issue.visual} className="icard__glyph" />
      </div>
      <span className="icard__kicker">{t(issue.kicker)}</span>
      <h3 className="icard__hook">{t(issue.hook)}</h3>
      <div className={graphicFor(issue.hero) ? 'icard__hero icard__hero--viz' : 'icard__hero'}>
        <div className="icard__herotxt">
          <StatValue stat={issue.hero} animate={false} className="icard__num" />
          <span className="icard__lbl">{t(issue.hero.label)}</span>
        </div>
        <StatGraphic stat={issue.hero} className="icard__g" />
      </div>
      <div className="icard__foot">
        <ul className="icard__tags" aria-label={t(UI.concernsEyebrow)}>
          {issue.concerns.map((c) => (
            <li key={c}>{t(CONCERNS[c].title)}</li>
          ))}
        </ul>
        <span className="icard__go">
          {t(UI.readReport)}
          <Arrow />
        </span>
      </div>
    </a>
  );
}
