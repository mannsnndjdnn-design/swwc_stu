import type { T } from '../i18n';

/** The four things an executive actually loses sleep over. Every issue is tagged with the ones it touches. */
export type Concern = 'budget' | 'productivity' | 'talent' | 'backfire';

/** Which bespoke illustration an issue uses. */
export type VisualKind = 'flatline' | 'iceberg' | 'scale' | 'switchboard' | 'funnel' | 'spectrum' | 'network';

/**
 * A figure exactly as published. `value` holds the digits (shown left-to-right in both languages);
 * `pre`/`unit` carry language-specific currency or scale words, e.g. "$46.73B" ↔ "46.73 مليار دولار".
 * `value` can also be a bilingual word when the finding has no number (e.g. "No gain").
 */
export interface Stat {
  value: string | T;
  pre?: T;
  unit?: T;
  label: T;
}

export interface Decision {
  title: T;
  body: T;
}

/** A yes/no reflection question. `risky` is the answer that signals a possible blind spot. */
export interface CheckQuestion {
  q: T;
  risky: 'yes' | 'no';
}

export interface Issue {
  n: string;
  slug: string;
  visual: VisualKind;
  concerns: Concern[];
  /** The documented title of the issue. */
  title: T;
  /** One- or two-word topic chip. */
  kicker: T;
  /** The scroll-stopping headline. */
  hook: T;
  /** The paradox / numeric shock that follows the headline. */
  paradox: T;
  /** "Is this happening in my team?" — the question the reader takes away. */
  question: T;
  hero: Stat;
  /** How the issue appears on the home-page dashboard lens. */
  lens: { kpi: T; status: T; value: string; truth: T };
  /** What a standard management dashboard shows. */
  dashboard: T[];
  /** What the research says is happening underneath. */
  reality: T[];
  evidence: {
    source: string;
    sourceDetail: T;
    summary: T;
    stats: Stat[];
    support: T[];
  };
  saudi: {
    headline: T;
    text: T;
    source: T;
    stat?: Stat;
  };
  decisions: [Decision, Decision, Decision];
  check: [CheckQuestion, CheckQuestion, CheckQuestion];
  visualTitle: T;
  visualCaption: T;
  refs: T[];
}
