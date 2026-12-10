import { useEffect, useRef, useState } from 'react';
import { Copy, FileDown, ImageDown, Link2, LoaderCircle, Maximize2, Share2 } from 'lucide-react';
import { ANATOMY } from '../content/series';
import type { Issue } from '../content/types';
import { UI } from '../content/ui';
import { useLang, type T } from '../i18n';
import { canShareFiles, downloadBlob, framesToPdf, frameToPng, shareFile } from '../lib/exporter';
import { useInView } from '../lib/hooks';
import { copyText, firstComment, issueUrl, linkedinComposeHref, linkedinPost, pulsePoll, whatsappHref, whatsappMessage } from '../lib/share';
import { Scaled } from '../slides/Scaled';
import { IssueSlide, SLIDE_COUNT, WhatsAppCard } from '../slides/Slides';
import { Segmented } from '../visuals/controls';
import { LinkedInIcon, WhatsAppIcon } from './Brand';
import { useToast } from './Toast';

type Tab = 'post' | 'comment' | 'wa' | 'poll';

const L = {
  comment: { ar: 'أول تعليق', en: 'First comment' },
  texts: { ar: 'نصوص جاهزة', en: 'Ready-to-post copy' },
  pollQ: { ar: 'السؤال', en: 'Question' },
  pollO: { ar: 'الخيارات', en: 'Options' },
  slideN: { ar: 'شريحة', en: 'Slide' },
} satisfies Record<string, T>;

/** Everything needed to publish an issue on LinkedIn and WhatsApp, in the current language. */
export function PublishKit({ issue, onPresent }: { issue: Issue; onPresent: (index: number) => void }) {
  const { t, lang } = useLang();
  const notify = useToast();
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const wa = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [tab, setTab] = useState<Tab>('post');
  const [shareable] = useState(canShareFiles);
  const [waRef, waInView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  const waCache = useRef<{ lang: string; blob: Blob } | null>(null);

  const base = `blind-spot-${issue.n}-${lang}`;
  const title = `${t(UI.brandName)} #${issue.n} — ${t(issue.title)}`;

  const run = async (key: string, job: () => Promise<void>) => {
    if (busy) return;
    setBusy(key);
    try {
      await job();
    } catch (e) {
      console.error(e);
      notify(t(UI.toastFailed), 'error');
    } finally {
      setBusy(null);
      setProgress(0);
    }
  };

  const downloadPdf = () =>
    run('pdf', async () => {
      const nodes = slides.current.slice(0, SLIDE_COUNT).filter((n): n is HTMLDivElement => !!n);
      const blob = await framesToPdf(nodes, title, (d) => setProgress(d));
      downloadBlob(blob, `${base}.pdf`);
      notify(t(UI.toastDownloaded));
    });

  const downloadSlide = (i: number) =>
    run(`png-${i}`, async () => {
      const node = slides.current[i];
      if (!node) return;
      downloadBlob(await frameToPng(node), `${base}-${i + 1}.png`);
      notify(t(UI.toastDownloaded));
    });

  const waBlob = async () => {
    if (waCache.current?.lang === lang) return waCache.current.blob;
    const blob = await frameToPng(wa.current!);
    waCache.current = { lang, blob };
    return blob;
  };

  // On phones that can share files, render the card ahead of time so the share sheet opens inside the tap.
  useEffect(() => {
    waCache.current = null;
    if (!shareable || !waInView) return;
    const id = window.setTimeout(() => void waBlob().catch(() => undefined), 600);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, shareable, waInView]);

  const shareWa = () =>
    run('wa-share', async () => {
      const blob = await waBlob();
      const file = new File([blob], `${base}-whatsapp.png`, { type: 'image/png' });
      const res = await shareFile(file, whatsappMessage(issue, lang), title);
      if (res === 'unsupported') downloadBlob(blob, file.name);
    });

  const downloadWa = () =>
    run('wa-png', async () => {
      downloadBlob(await waBlob(), `${base}-whatsapp.png`);
      notify(t(UI.toastDownloaded));
    });

  const copy = async (text: string, msg: T = UI.toastCopied) => {
    const ok = await copyText(text);
    notify(t(ok ? msg : UI.toastFailed), ok ? 'ok' : 'error');
  };

  const poll = pulsePoll(issue, lang);
  const texts: Record<Tab, string> = {
    post: linkedinPost(issue, lang),
    comment: firstComment(issue, lang),
    wa: whatsappMessage(issue, lang),
    poll: [poll.question, '', ...poll.options.map((o) => `○ ${o}`)].join('\n'),
  };

  const spin = <LoaderCircle className="spin" />;

  return (
    <div className="kit">
      <div className="kit__grid">
        <section className="kit__card kit__carousel" aria-labelledby="kit-carousel">
          <header className="kit__head">
            <span className="kit__icon kit__icon--li">
              <LinkedInIcon />
            </span>
            <div>
              <h3 id="kit-carousel">{t(UI.carousel)}</h3>
              <span className="kit__meta">{t(UI.carouselMeta)}</span>
            </div>
          </header>
          <ol className="kit__strip">
            {Array.from({ length: SLIDE_COUNT }, (_, i) => (
              <li key={i} className="kit__thumb">
                <button type="button" className="kit__open" onClick={() => onPresent(i)} aria-label={`${t(UI.present)} — ${t(L.slideN)} ${i + 1}`}>
                  <Scaled>
                    <IssueSlide ref={(el) => (slides.current[i] = el)} issue={issue} index={i} />
                  </Scaled>
                  <span className="kit__zoom" aria-hidden="true">
                    <Maximize2 />
                  </span>
                </button>
                <div className="kit__cap">
                  <span className="num">{i + 1}</span>
                  <span className="kit__capt">{t(ANATOMY[i].title)}</span>
                  <button
                    type="button"
                    className="kit__mini"
                    onClick={() => downloadSlide(i)}
                    disabled={!!busy}
                    aria-label={`${t(UI.downloadPng)} — ${t(L.slideN)} ${i + 1}`}
                    title={t(UI.downloadPng)}
                  >
                    {busy === `png-${i}` ? spin : <ImageDown />}
                  </button>
                </div>
              </li>
            ))}
          </ol>
          <div className="kit__actions">
            <button type="button" className="btn btn--primary" onClick={downloadPdf} disabled={!!busy}>
              {busy === 'pdf' ? spin : <FileDown />}
              {busy === 'pdf' ? `${t(UI.rendering)} ${progress}/${SLIDE_COUNT}` : t(UI.downloadPdf)}
            </button>
            <button type="button" className="btn" onClick={() => copy(texts.post, UI.toastCaption)}>
              <Copy /> {t(UI.step2)}
            </button>
            <a className="btn btn--li" href={linkedinComposeHref(texts.post)} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon /> {t(UI.openLinkedin)}
            </a>
          </div>
          <ol className="kit__steps">
            <li>
              <span className="num">1</span>
              {t(UI.step1)}
            </li>
            <li>
              <span className="num">2</span>
              {t(UI.step2)}
            </li>
            <li>
              <span className="num">3</span>
              {t(UI.step3)}
            </li>
          </ol>
        </section>

        <section className="kit__card kit__wa" aria-labelledby="kit-wa">
          <header className="kit__head">
            <span className="kit__icon kit__icon--wa">
              <WhatsAppIcon />
            </span>
            <div>
              <h3 id="kit-wa">{t(UI.waCard)}</h3>
              <span className="kit__meta">{t(UI.waCardMeta)}</span>
            </div>
          </header>
          <div ref={waRef} className="kit__wathumb">
            <Scaled>
              <WhatsAppCard ref={wa} issue={issue} />
            </Scaled>
          </div>
          <div className="kit__actions kit__actions--stack">
            {shareable && (
              <button type="button" className="btn btn--primary" onClick={shareWa} disabled={!!busy}>
                {busy === 'wa-share' ? spin : <Share2 />}
                {t(UI.shareImage)}
              </button>
            )}
            <button type="button" className={`btn ${shareable ? '' : 'btn--primary'}`} onClick={downloadWa} disabled={!!busy}>
              {busy === 'wa-png' ? spin : <ImageDown />}
              {t(UI.downloadPng)}
            </button>
            <a className="btn btn--wa" href={whatsappHref(texts.wa)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> {t(UI.sendWhatsapp)}
            </a>
            <button type="button" className="btn btn--ghost" onClick={() => copy(issueUrl(issue, lang), UI.toastLink)}>
              <Link2 /> {t(UI.copyLink)}
            </button>
          </div>
        </section>
      </div>

      <section className="kit__card kit__texts" aria-labelledby="kit-texts">
        <header className="kit__texthead">
          <h3 id="kit-texts">{t(L.texts)}</h3>
          <Segmented
            label={L.texts}
            value={tab}
            onChange={setTab}
            tone="signal"
            options={[
              { value: 'post', label: UI.linkedinPost },
              { value: 'comment', label: L.comment },
              { value: 'wa', label: UI.whatsappMsg },
              { value: 'poll', label: UI.pulsePoll },
            ]}
          />
        </header>
        {tab === 'poll' ? (
          <div className="kit__poll">
            <span className="kit__polllbl">{t(L.pollQ)}</span>
            <p className="kit__pollq">{poll.question}</p>
            <span className="kit__polllbl">{t(L.pollO)}</span>
            <ul>
              {poll.options.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <p className="kit__hint">{t(UI.pollHint)}</p>
          </div>
        ) : (
          <pre className="kit__text" tabIndex={0}>
            {texts[tab]}
          </pre>
        )}
        <div className="kit__actions">
          <button type="button" className="btn" onClick={() => copy(texts[tab])}>
            <Copy /> {t(UI.copy)}
          </button>
        </div>
      </section>
    </div>
  );
}
