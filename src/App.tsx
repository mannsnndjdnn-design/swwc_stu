import { useEffect, useRef } from 'react';
import { Footer, Header, TabBar } from './components/Shell';
import { ToastProvider } from './components/Toast';
import { getIssue } from './content/issues';
import { UI } from './content/ui';
import { LangProvider, useLang } from './i18n';
import { useRoute } from './lib/router';
import { Home } from './pages/Home';
import { IssuePage } from './pages/IssuePage';
import { Library } from './pages/Library';
import { Series } from './pages/Series';
import { ExplainerRender } from './components/Explainer';

function Shell() {
  const route = useRoute();
  const { t, lang } = useLang();
  const mainRef = useRef<HTMLElement>(null);
  const firstLang = useRef(lang);

  // Page title follows the route and the language.
  useEffect(() => {
    const brand = `${t(UI.brandName)} — ${t(UI.brandBy)}`;
    const issue = route.name === 'issue' ? getIssue(route.n) : undefined;
    document.title = issue
      ? `#${issue.n} ${t(issue.title)} | ${brand}`
      : route.name === 'library'
        ? `${t(UI.navIssues)} | ${brand}`
        : route.name === 'series'
          ? `${t(UI.navSeries)} | ${brand}`
          : brand;
  }, [route, t]);

  // A short cross-fade when the language flips, so the switch feels intentional rather than jarring.
  useEffect(() => {
    if (firstLang.current === lang) return;
    firstLang.current = lang;
    const el = mainRef.current;
    if (!el) return;
    el.classList.remove('lang-fade');
    void el.offsetWidth;
    el.classList.add('lang-fade');
  }, [lang]);

  if (route.name === 'render') {
    const issue = getIssue(route.n);
    return issue ? <ExplainerRender issue={issue} format={route.format} /> : null;
  }

  let page;
  switch (route.name) {
    case 'issue': {
      const issue = getIssue(route.n);
      page = issue ? <IssuePage key={issue.n} issue={issue} /> : <Home />;
      break;
    }
    case 'library':
      page = <Library concern={route.concern} />;
      break;
    case 'series':
      page = <Series />;
      break;
    default:
      page = <Home />;
  }

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
      >
        {t(UI.skip)}
      </a>
      <Header route={route} />
      <main id="main" ref={mainRef} tabIndex={-1} style={{ outline: 'none' }}>
        {page}
      </main>
      <Footer />
      <TabBar route={route} />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </LangProvider>
  );
}
