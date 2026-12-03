import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft, Clock, Pause, Play, Square, Minus, Plus, Volume2, Info, CalendarDays,
} from 'lucide-react';
import articlesData from '../data/articles.json';
import useLang from '../hooks/useLang.js';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { readingMinutes, TONES } from '../utils/articles.js';
import ArticleCard from '../components/features/ArticleCard.jsx';
import SourceButton from '../components/features/SourceButton.jsx';
import DisclaimerBox from '../components/features/DisclaimerBox.jsx';
import NotFound from './NotFound.jsx';

const SIZES = ['text-base', 'text-lg', 'text-xl', 'text-2xl'];
const RATES = [0.85, 1, 1.2];

/** Flatten article into speakable segments, each mapped to a rendered element. */
function buildSegments(article, lang) {
  const segs = [];
  article.sections.forEach((s) => {
    segs.push({ key: `${s.id}-h`, text: s.heading[lang] });
    (s.body?.[lang] || []).forEach((p, i) => segs.push({ key: `${s.id}-p${i}`, text: p }));
    (s.list?.[lang] || []).forEach((p, i) => segs.push({ key: `${s.id}-l${i}`, text: p }));
    if (s.callout) segs.push({ key: `${s.id}-c`, text: s.callout[lang] });
  });
  return segs;
}

function useReadAloud(segments, lang) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState('idle'); // idle | playing | paused
  const [current, setCurrent] = useState(-1);
  const [rate, setRate] = useLocalStorage('endo_reader_rate', 1);
  const runRef = useRef(0);
  const uttRef = useRef(null);

  const stop = useCallback(() => {
    if (!supported) return;
    runRef.current += 1;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setCurrent(-1);
  }, [supported]);

  const speakFrom = useCallback((index) => {
    if (!supported) return;
    runRef.current += 1;
    const run = runRef.current;
    window.speechSynthesis.cancel();
    if (index >= segments.length) {
      setStatus('idle');
      setCurrent(-1);
      return;
    }
    const u = new SpeechSynthesisUtterance(segments[index].text);
    u.lang = lang === 'en' ? 'en-GB' : 'de-DE';
    u.rate = rate;
    u.onend = () => { if (runRef.current === run) speakFrom(index + 1); };
    uttRef.current = u; // keep a reference so the browser doesn't GC it mid-speech
    setCurrent(index);
    setStatus('playing');
    window.speechSynthesis.speak(u);
  }, [segments, lang, rate, supported]);

  const toggle = () => {
    if (status === 'idle') speakFrom(Math.max(0, current));
    else if (status === 'playing') { window.speechSynthesis.pause(); setStatus('paused'); }
    else { window.speechSynthesis.resume(); setStatus('playing'); }
  };

  // Stop when leaving the page or switching language/article.
  useEffect(() => stop, [stop, segments]);

  return { supported, status, current, toggle, stop, speakFrom, rate, setRate };
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return progress;
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    // Active = last section whose top has passed the reading line (below the sticky bars).
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids]);
  return active;
}

export default function ArticleReader() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = useLang();
  const index = articlesData.articles.findIndex((a) => a.slug === slug);
  const article = articlesData.articles[index];

  const segments = useMemo(() => (article ? buildSegments(article, lang) : []), [article, lang]);
  const segIndex = useMemo(() => Object.fromEntries(segments.map((s, i) => [s.key, i])), [segments]);
  const sectionIds = useMemo(() => article?.sections.map((s) => s.id) ?? [], [article]);

  const [size, setSize] = useLocalStorage('endo_reader_size', 1);
  const progress = useScrollProgress();
  const activeSection = useActiveSection(sectionIds);
  const audio = useReadAloud(segments, lang);
  const currentKey = segments[audio.current]?.key;

  // Keep the spoken paragraph in view.
  useEffect(() => {
    if (!currentKey) return;
    document.querySelector(`[data-seg="${currentKey}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [currentKey]);

  if (!article) return <NotFound />;

  const minutes = readingMinutes(article, lang);
  const prev = articlesData.articles[index - 1];
  const next = articlesData.articles[index + 1];
  const date = new Date(article.date).toLocaleDateString(i18n.resolvedLanguage, { year: 'numeric', month: 'long', day: 'numeric' });

  // Clicking a paragraph while read-aloud is active jumps there.
  const seg = (key, className, children, Tag = 'p') => {
    const active = currentKey === key;
    return (
      <Tag
        key={key}
        data-seg={key}
        onClick={audio.status !== 'idle' ? () => audio.speakFrom(segIndex[key]) : undefined}
        className={`${className} rounded-sm transition-colors duration-300 ${active ? 'bg-highlight-soft ring-8 ring-highlight-soft' : ''}
          ${audio.status !== 'idle' ? 'cursor-pointer hover:bg-bg-section' : ''}`}
      >
        {children}
      </Tag>
    );
  };

  return (
    <article>
      {/* Reading progress */}
      <div className="fixed left-0 right-0 top-0 z-50 h-1 bg-transparent" aria-hidden="true">
        <div className="h-full bg-primary transition-[width] duration-100" style={{ width: `${progress * 100}%` }} />
      </div>

      <header className={`${TONES[article.tone]}`}>
        <div className="container-page py-12 md:py-24">
          <Link to="/artikel" className="inline-flex min-h-11 items-center gap-2 text-sm font-display font-semibold opacity-80 hover:opacity-100">
            <ArrowLeft size={16} aria-hidden="true" /> {t('articles.back')}
          </Link>
          <p className="mt-8 font-display text-xs font-bold uppercase tracking-[0.12em] opacity-80">{article.category[lang]}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-tight md:text-6xl" style={{ color: 'inherit' }}>
            {article.title[lang]}
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl opacity-90">{article.excerpt[lang]}</p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm opacity-90">
            <span className="inline-flex items-center gap-2"><Clock size={16} aria-hidden="true" />{t('articles.minutes', { count: minutes })}</span>
            <span className="inline-flex items-center gap-2"><CalendarDays size={16} aria-hidden="true" />{date}</span>
          </div>
        </div>
      </header>

      {/* Reader toolbar */}
      <div className="sticky top-16 md:top-20 z-30 border-b border-border bg-bg-card/95 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {audio.supported ? (
              <>
                <button
                  type="button"
                  onClick={audio.toggle}
                  className="inline-flex h-10 items-center gap-2 rounded-sm bg-ink px-4 font-display text-sm font-semibold text-white hover:bg-primary-dark"
                  aria-label={audio.status === 'playing' ? t('articles.pause') : t('articles.listen')}
                >
                  {audio.status === 'playing' ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                  <span className="hidden sm:inline">
                    {audio.status === 'playing' ? t('articles.pause') : audio.status === 'paused' ? t('articles.resume') : t('articles.listen')}
                  </span>
                </button>
                {audio.status !== 'idle' && (
                  <button
                    type="button"
                    onClick={audio.stop}
                    className="flex h-10 w-10 items-center justify-center rounded-sm border border-border hover:bg-bg-section"
                    aria-label={t('articles.stop')}
                  >
                    <Square size={16} aria-hidden="true" />
                  </button>
                )}
                <div className="hidden sm:flex items-center gap-1 rounded-sm border border-border p-1" role="group" aria-label={t('articles.speed')}>
                  {RATES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => { audio.setRate(r); }}
                      aria-pressed={audio.rate === r}
                      className={`h-8 rounded-sm px-2 font-mono text-xs ${audio.rate === r ? 'bg-bg-section font-bold text-ink' : 'text-text-muted'}`}
                    >
                      {r}×
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <span className="inline-flex items-center gap-2 text-sm text-text-muted"><Volume2 size={16} />{t('articles.noSpeech')}</span>
            )}
          </div>

          <div className="flex items-center gap-1 rounded-sm border border-border p-1" role="group" aria-label={t('articles.fontSize')}>
            <button type="button" onClick={() => setSize((s) => Math.max(0, s - 1))} disabled={size === 0}
              className="flex h-8 w-8 items-center justify-center rounded-sm hover:bg-bg-section disabled:opacity-30" aria-label={t('articles.smaller')}>
              <Minus size={16} />
            </button>
            <span className="w-8 text-center font-display text-sm font-bold" aria-hidden="true">Aa</span>
            <button type="button" onClick={() => setSize((s) => Math.min(SIZES.length - 1, s + 1))} disabled={size === SIZES.length - 1}
              className="flex h-8 w-8 items-center justify-center rounded-sm hover:bg-bg-section disabled:opacity-30" aria-label={t('articles.larger')}>
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-16 py-16 lg:grid-cols-[240px_1fr]">
        {/* Table of contents */}
        <nav className="hidden lg:block" aria-label={t('articles.toc')}>
          <div className="sticky top-40">
            <p className="eyebrow mb-4">{t('articles.toc')}</p>
            <ol className="space-y-1 border-l-2 border-border">
              {article.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`-ml-0.5 block border-l-2 py-2 pl-4 text-sm transition-colors
                      ${activeSection === s.id ? 'border-primary font-semibold text-ink' : 'border-transparent text-text-muted hover:text-ink'}`}
                  >
                    {s.heading[lang]}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className={`max-w-read font-serif leading-relaxed text-ink ${SIZES[size]}`}>
          {article.sections.map((s) => (
            <section key={s.id} id={s.id} className="mb-16">
              {seg(`${s.id}-h`, 'font-display text-2xl md:text-3xl font-bold mb-6 -mx-2 px-2', s.heading[lang], 'h2')}
              <div className="space-y-6">
                {(s.body?.[lang] || []).map((p, i) => seg(`${s.id}-p${i}`, '-mx-2 px-2', p))}
                {s.list && (
                  <ul className="space-y-3">
                    {s.list[lang].map((item, i) => (
                      <li key={item} className="flex gap-4">
                        <span className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        {seg(`${s.id}-l${i}`, 'flex-1 -mx-2 px-2', item, 'span')}
                      </li>
                    ))}
                  </ul>
                )}
                {s.callout && (
                  <aside className="flex gap-4 rounded-md border-l-4 border-primary bg-primary-soft p-6 font-body text-[0.9em]">
                    <Info size={20} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                    {seg(`${s.id}-c`, 'font-medium', s.callout[lang])}
                  </aside>
                )}
              </div>
            </section>
          ))}

          <div className="space-y-6 border-t border-border pt-8 font-body text-base">
            <SourceButton ids={article.sources} />
            <DisclaimerBox variant="medical" />
          </div>
        </div>
      </div>

      {(prev || next) && (
        <section className="border-t border-border bg-bg-section">
          <div className="container-page py-8 md:py-16">
            <h2 className="mb-8 font-display text-2xl font-bold">{t('articles.more')}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[prev, next].filter(Boolean).map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
