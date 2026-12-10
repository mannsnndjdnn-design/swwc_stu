import { CONFIG } from '../config';
import type { Issue } from '../content/types';
import { tr, type Lang } from '../i18n';
import { absoluteUrl } from './router';

export const issueUrl = (issue: Issue, lang: Lang) => absoluteUrl({ name: 'issue', n: issue.n }, CONFIG.siteUrl, lang);

const tags = (lang: Lang) => CONFIG.hashtags[lang].join(' ');

/** LinkedIn post body. The link goes in the first comment (posts with external links in the body tend to get less reach). */
export function linkedinPost(issue: Issue, lang: Lang): string {
  const t = (v: Parameters<typeof tr>[0]) => tr(v, lang);
  const decisions = issue.decisions.map((d, i) => `${i + 1}. ${t(d.title)}: ${t(d.body)}`).join('\n');
  if (lang === 'ar') {
    return [
      t(issue.hook),
      '',
      t(issue.paradox),
      '',
      `❓ ${t(issue.question)}`,
      '',
      '3 قرارات تنفيذية لصباح الأحد:',
      decisions,
      '',
      `العدسة السعودية 2026: ${t(issue.saudi.text)}`,
      '',
      `«النقطة العمياء» · العدد #${issue.n} · سلسلة نصف شهرية من مجتمع SWWC`,
      'المصادر والتقرير التفاعلي في أول تعليق 👇',
      '',
      tags(lang),
    ].join('\n');
  }
  return [
    t(issue.hook),
    '',
    t(issue.paradox),
    '',
    `❓ ${t(issue.question)}`,
    '',
    '3 decisions for Sunday morning:',
    decisions,
    '',
    `The Saudi lens (2026): ${t(issue.saudi.text)}`,
    '',
    `The Blind Spot · Issue #${issue.n} · a biweekly briefing from the SWWC Community`,
    'Sources and the interactive report in the first comment 👇',
    '',
    tags(lang),
  ].join('\n');
}

export function firstComment(issue: Issue, lang: Lang): string {
  const refs = issue.refs.map((r) => `• ${tr(r, lang)}`).join('\n');
  return lang === 'ar'
    ? `📚 المصادر:\n${refs}\n\nالتقرير التفاعلي الكامل (عربي/English):\n${issueUrl(issue, lang)}`
    : `📚 Sources:\n${refs}\n\nThe full interactive report (English/عربي):\n${issueUrl(issue, lang)}`;
}

/** WhatsApp supports *bold*. Short enough to read in a group chat. */
export function whatsappMessage(issue: Issue, lang: Lang): string {
  const t = (v: Parameters<typeof tr>[0]) => tr(v, lang);
  const heroValue = typeof issue.hero.value === 'string' ? issue.hero.value : t(issue.hero.value);
  const decisions = issue.decisions.map((d, i) => `${i + 1}. ${t(d.title)}`).join('\n');
  const head = lang === 'ar' ? `*«النقطة العمياء» · العدد #${issue.n}*` : `*The Blind Spot · Issue #${issue.n}*`;
  const dLabel = lang === 'ar' ? '3 قرارات:' : '3 decisions:';
  const read = lang === 'ar' ? 'التقرير الكامل:' : 'Full report:';
  return [head, '', `*${t(issue.hook)}*`, '', `${heroValue} — ${t(issue.hero.label)}`, '', t(issue.question), '', dLabel, decisions, '', `${read} ${issueUrl(issue, lang)}`].join('\n');
}

export function pulsePoll(issue: Issue, lang: Lang): { question: string; options: string[] } {
  return {
    question: tr(issue.question, lang).slice(0, 140),
    options:
      lang === 'ar'
        ? ['نعم، بوضوح', 'إلى حدٍّ ما', 'لا', 'لست متأكداً — وهنا المشكلة']
        : ['Yes, clearly', 'Somewhat', 'No', "Not sure — that's the issue"],
  };
}

export const whatsappHref = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
export const linkedinComposeHref = (text: string) => `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}
