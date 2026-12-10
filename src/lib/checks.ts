import { useSyncExternalStore } from 'react';
import { ISSUES } from '../content/issues';
import type { Issue } from '../content/types';

/**
 * The reader's team-check answers, kept on this device only (localStorage, `bs.check.NN`).
 * Nothing is sent anywhere. A small event keeps every open view in sync.
 */
export type Answer = 'yes' | 'no' | null;
const KEY = (n: string) => `bs.check.${n}`;
const EVT = 'bs:checks';

export function loadAnswers(n: string): Answer[] {
  try {
    const raw = window.localStorage.getItem(KEY(n));
    const v = raw ? (JSON.parse(raw) as unknown) : null;
    if (Array.isArray(v) && v.length === 3) return v.map((a) => (a === 'yes' || a === 'no' ? a : null));
  } catch {
    /* ignore */
  }
  return [null, null, null];
}

export function saveAnswers(n: string, ans: Answer[]) {
  try {
    if (ans.every((a) => a === null)) window.localStorage.removeItem(KEY(n));
    else window.localStorage.setItem(KEY(n), JSON.stringify(ans));
  } catch {
    /* private mode: answers just won't persist */
  }
  window.dispatchEvent(new Event(EVT));
}

export function clearAllAnswers() {
  for (const i of ISSUES) saveAnswers(i.n, [null, null, null]);
}

/** How many of the three answers point at the blind spot, or null until all three are answered. */
export function riskOf(issue: Issue, ans: Answer[]): number | null {
  if (!ans.every(Boolean)) return null;
  return ans.filter((a, i) => a === issue.check[i].risky).length;
}

export const levelOf = (risk: number) => (risk === 0 ? 0 : risk === 1 ? 1 : 2);

export interface IssueResult {
  issue: Issue;
  risk: number | null;
}

let cache: { key: string; value: IssueResult[] } | null = null;
function snapshot(): IssueResult[] {
  const all = ISSUES.map((issue) => ({ issue, ans: loadAnswers(issue.n) }));
  const key = JSON.stringify(all.map((a) => a.ans));
  if (cache?.key !== key) cache = { key, value: all.map(({ issue, ans }) => ({ issue, risk: riskOf(issue, ans) })) };
  return cache.value;
}
function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener('storage', cb);
  };
}

/** Results for all seven issues, live. */
export function useCheckResults(): IssueResult[] {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}
