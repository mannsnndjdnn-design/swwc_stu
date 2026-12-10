import { House, Layers, Compass, ShieldCheck, Hash } from 'lucide-react';
import { CONFIG } from '../config';
import { UI } from '../content/ui';
import { useLang } from '../i18n';
import { href, type Route } from '../lib/router';
import { LogoMark } from './Brand';

export function LangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang" role="group" aria-label={t(UI.switchAria)}>
      <button type="button" className="lang__opt lang__opt--ar" aria-pressed={lang === 'ar'} onClick={() => setLang('ar')} lang="ar">
        {compact ? 'ع' : 'عربي'}
      </button>
      <button type="button" className="lang__opt" aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en">
        EN
      </button>
    </div>
  );
}

const isCurrent = (route: Route, name: Route['name']) =>
  route.name === name || (name === 'library' && route.name === 'issue') ? 'page' : undefined;

export function Header({ route }: { route: Route }) {
  const { t } = useLang();
  return (
    <header className="hdr">
      <div className="hdr__inner container">
        <a href={href({ name: 'home' })} className="brand" aria-label={`${t(UI.brandName)} — ${t(UI.brandBy)}`}>
          <LogoMark className="brand__mark" />
          <span className="brand__text">
            <span className="brand__name">{t(UI.brandName)}</span>
            <span className="brand__by">{t(UI.brandBy)}</span>
          </span>
        </a>
        <nav className="hdr__nav" aria-label={t(UI.menu)}>
          <a className="hdr__link" href={href({ name: 'home' })} aria-current={isCurrent(route, 'home')}>
            {t(UI.navHome)}
          </a>
          <a className="hdr__link" href={href({ name: 'library' })} aria-current={isCurrent(route, 'library')}>
            {t(UI.navIssues)}
          </a>
          <a className="hdr__link" href={href({ name: 'series' })} aria-current={isCurrent(route, 'series')}>
            {t(UI.navSeries)}
          </a>
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}

export function TabBar({ route }: { route: Route }) {
  const { t } = useLang();
  return (
    <nav className="tabbar" aria-label={t(UI.menu)}>
      <a className="tabbar__item" href={href({ name: 'home' })} aria-current={isCurrent(route, 'home')}>
        <House />
        {t(UI.navHome)}
      </a>
      <a className="tabbar__item" href={href({ name: 'library' })} aria-current={isCurrent(route, 'library')}>
        <Layers />
        {t(UI.navIssues)}
      </a>
      <a className="tabbar__item" href={href({ name: 'series' })} aria-current={isCurrent(route, 'series')}>
        <Compass />
        {t(UI.navSeries)}
      </a>
    </nav>
  );
}

export function Footer() {
  const { t, lang, setLang } = useLang();
  return (
    <footer className="ftr">
      <div className="container">
        <div className="ftr__grid">
          <div className="ftr__brand">
            <a href={href({ name: 'home' })} className="brand">
              <LogoMark className="brand__mark" />
              <span className="brand__text">
                <span className="brand__name">{t(UI.brandName)}</span>
                <span className="brand__by">{t(UI.brandBy)}</span>
              </span>
            </a>
            <p>{t(UI.footerAbout)}</p>
          </div>
          <div className="ftr__col">
            <h3>{t(UI.navIssues)}</h3>
            <ul>
              <li>
                <a href={href({ name: 'library' })}>{t(UI.allIssues)}</a>
              </li>
              <li>
                <a href={href({ name: 'series' })}>{t(UI.navSeries)}</a>
              </li>
              <li>
                <button type="button" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
                  {t(UI.switchTo)}
                </button>
              </li>
              {CONFIG.communityUrl && (
                <li>
                  <a href={CONFIG.communityUrl} target="_blank" rel="noopener noreferrer">
                    {t(UI.joinCommunity)}
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="ftr__col">
            <h3>SWWC 2027</h3>
            <ul>
              <li className="ftr__note">
                <ShieldCheck />
                <span>{t(UI.footerNeutral)}</span>
              </li>
              <li className="ftr__note">
                <Hash />
                <span>{t(UI.footerNumbers)}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="ftr__bottom">
          <span>
            © {new Date().getFullYear()} {t(UI.brandBy)} · {t(UI.conferenceName)}
          </span>
          <span>SWWC 2027 · {t(UI.confDate)}</span>
        </div>
      </div>
    </footer>
  );
}
