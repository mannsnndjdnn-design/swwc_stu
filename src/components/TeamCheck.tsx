import { useEffect, useState } from 'react';
import { Eye, Fingerprint, RotateCcw, ShieldCheck, TriangleAlert } from 'lucide-react';
import { loadAnswers, saveAnswers, type Answer } from '../lib/checks';
import { href } from '../lib/router';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang } from '../i18n';

/** Three yes/no questions → a gentle read-out. A conversation starter, explicitly not an assessment. */
export function TeamCheck({ issue }: { issue: Issue }) {
  const { t } = useLang();
  const [ans, setAnsState] = useState<Answer[]>(() => loadAnswers(issue.n));
  useEffect(() => setAnsState(loadAnswers(issue.n)), [issue.n]);
  const setAns = (f: (a: Answer[]) => Answer[]) =>
    setAnsState((a) => {
      const next = f(a);
      saveAnswers(issue.n, next);
      return next;
    });
  const done = ans.every(Boolean);
  const risky = ans.filter((a, i) => a === issue.check[i].risky).length;
  const level = risky === 0 ? 0 : risky === 1 ? 1 : 2;
  const result = [
    { title: UI.check0, body: UI.check0Body, Icon: ShieldCheck, tone: 'calm' },
    { title: UI.check1, body: UI.check1Body, Icon: Eye, tone: 'amber' },
    { title: UI.check2, body: UI.check2Body, Icon: TriangleAlert, tone: 'signal' },
  ][level];

  return (
    <div className="check">
      <ol className="check__qs">
        {issue.check.map((c, i) => (
          <li key={i} className="check__q">
            <span className="check__n num">{i + 1}</span>
            <p>{t(c.q)}</p>
            <div className="check__opts" role="radiogroup" aria-label={t(c.q)}>
              {(['yes', 'no'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={ans[i] === v}
                  className={`check__opt ${ans[i] === v ? (v === c.risky ? 'is-risky' : 'is-safe') : ''}`}
                  onClick={() => setAns((a) => a.map((x, k) => (k === i ? v : x)))}
                >
                  {t(v === 'yes' ? UI.yes : UI.no)}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <div className={`check__result ${done ? `check__result--${result.tone}` : ''}`} aria-live="polite">
        {done ? (
          <>
            <result.Icon className="check__icon" aria-hidden="true" />
            <div>
              <div className="check__meter" aria-hidden="true">
                {[0, 1, 2].map((k) => (
                  <span key={k} className={k < risky ? 'is-on' : ''} />
                ))}
                <span className="num">{risky}/3</span>
              </div>
              <h4>{t(result.title)}</h4>
              <p>{t(result.body)}</p>
              <a className="check__fp" href={href({ name: 'series', section: 'fingerprint' })}>
                <Fingerprint aria-hidden="true" />
                {t(UI.fpLink)}
              </a>
            </div>
          </>
        ) : (
          <p className="check__pending">{t(UI.checkPending)}</p>
        )}
      </div>
      <div className="check__foot">
        <p>{t(UI.checkDisclaimer)}</p>
        {ans.some(Boolean) && (
          <button type="button" className="btn btn--sm btn--ghost" onClick={() => setAns(() => [null, null, null])}>
            <RotateCcw /> {t(UI.reset)}
          </button>
        )}
      </div>
    </div>
  );
}
