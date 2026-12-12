import { useEffect, useSyncExternalStore } from 'react';
import type { Concern } from '../content/types';

/**
 * Hash routing keeps the app deployable anywhere — a static host, a sub-folder, or a single HTML file
 * opened from disk — with no server rewrites.
 *   #/                → home
 *   #/issues          → library (optionally #/issues/talent to pre-filter)
 *   #/issue/02        → an issue report
 *   #/series          → about the series (#/series/calendar jumps to the publishing calendar)
 */
export type Route =
  | { name: 'home' }
  | { name: 'library'; concern?: Concern }
  | { name: 'issue'; n: string }
  | { name: 'series'; section?: 'calendar' | 'fingerprint' }
  /** Bare explainer stage for frame-by-frame video rendering (scripts/render-video.mjs). */
  | { name: 'render'; n: string; format: 'wide' | 'tall' };

const CONCERNS: Concern[] = ['budget', 'productivity', 'talent', 'backfire'];

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, '').split('?')[0];
  const segs = path.split('/').filter(Boolean);
  if (segs[0] === 'issue' && segs[1] && /^\d{2}$/.test(segs[1])) return { name: 'issue', n: segs[1] };
  if (segs[0] === 'render' && segs[1] && /^\d{2}$/.test(segs[1])) return { name: 'render', n: segs[1], format: segs[2] === 'tall' ? 'tall' : 'wide' };
  if (segs[0] === 'issues') {
    const c = segs[1] as Concern | undefined;
    return { name: 'library', concern: c && CONCERNS.includes(c) ? c : undefined };
  }
  if (segs[0] === 'series') return segs[1] === 'calendar' || segs[1] === 'fingerprint' ? { name: 'series', section: segs[1] } : { name: 'series' };
  return { name: 'home' };
}

export function href(route: Route): string {
  switch (route.name) {
    case 'issue':
      return `#/issue/${route.n}`;
    case 'library':
      return route.concern ? `#/issues/${route.concern}` : '#/issues';
    case 'series':
      return route.section ? `#/series/${route.section}` : '#/series';
    case 'render':
      return `#/render/${route.n}/${route.format}`;
    default:
      return '#/';
  }
}

export function navigate(route: Route) {
  window.location.hash = href(route);
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

const getHash = () => window.location.hash;

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, getHash, getHash);
  const route = parseHash(hash);
  const key = href(route);
  useEffect(() => {
    const section = route.name === 'series' ? route.section : undefined;
    if (!section) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const raf = requestAnimationFrame(() => document.getElementById(`sec-${section}`)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return route;
}

/** Absolute, shareable URL for a route (uses CONFIG.siteUrl when set). */
export function absoluteUrl(route: Route, siteUrl: string, lang?: 'ar' | 'en'): string {
  const base = siteUrl || window.location.href.split('#')[0];
  const q = lang ? `?lang=${lang}` : '';
  return `${base.replace(/#.*$/, '')}${href(route)}${q}`;
}
