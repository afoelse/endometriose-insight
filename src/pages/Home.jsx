import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ClipboardList, NotebookPen, Pill, Search, Signpost, Sparkles,
  Flame, Scissors, HeartHandshake, RotateCw,
} from 'lucide-react';
import story from '../data/story.json';
import homeData from '../data/home.json';
import articlesData from '../data/articles.json';
import useLang from '../hooks/useLang.js';
import { useScrollProgress } from '../hooks/useInView.js';
import Button from '../components/ui/Button.jsx';
import ArticleCard from '../components/features/ArticleCard.jsx';
import DisclaimerBox from '../components/features/DisclaimerBox.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import CountUp from '../components/motion/CountUp.jsx';
import { PersonGrid } from '../components/charts/AnimatedCharts.jsx';

const CHAPTER_IDS = ['kapitel-1', 'kapitel-2', 'kapitel-3', 'kapitel-4', 'kapitel-5', 'kapitel-6'];

/* ---------- Chapter navigation (desktop side dots) ---------- */
function ChapterNav({ labels }) {
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.5;
      let idx = -1;
      CHAPTER_IDS.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      aria-label="Kapitel"
      className={`fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 transition-opacity duration-300 xl:flex
        ${active >= 0 ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      {labels.map((l, i) => (
        <a key={l} href={`#${CHAPTER_IDS[i]}`} className="group flex items-center justify-end gap-3">
          <span className={`rounded-sm bg-ink px-2 py-1 text-xs font-semibold text-white transition-opacity
            ${i === active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>{l}</span>
          <span className={`block rounded-full transition-all ${i === active ? 'h-3 w-3 bg-primary ring-4 ring-primary-soft' : 'h-2 w-2 bg-border-strong'}`} />
        </a>
      ))}
    </nav>
  );
}

/* ---------- Hero: the phrase, struck through ---------- */
function Hero({ c }) {
  const [struck, setStruck] = useState(false);
  useEffect(() => { const id = setTimeout(() => setStruck(true), 900); return () => clearTimeout(id); }, []);
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-bg-card md:min-h-[calc(100svh-5rem)]">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-soft blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-highlight-soft blur-3xl" aria-hidden="true" />
      <div className="container-page relative py-16">
        <p className="eyebrow mb-8 animate-fade-up">
          <span className="h-2 w-2 rounded-full bg-highlight ring-4 ring-highlight-soft" aria-hidden="true" />
          {c.kicker}
        </p>
        <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-tight text-ink sm:text-7xl md:text-8xl lg:text-9xl">
          <span className="block animate-fade-up">{c.line1}</span>
          <span className="relative inline-block animate-fade-up" style={{ animationDelay: '150ms' }}>
            {c.line2}
            <span
              className="absolute left-0 top-[55%] h-[0.12em] -rotate-2 rounded-full bg-accent transition-all duration-700 ease-out"
              style={{ width: struck ? '100%' : '0%' }}
              aria-hidden="true"
            />
          </span>
        </h1>
        <p className="mt-10 max-w-2xl text-lg text-text-muted animate-fade-up md:text-2xl" style={{ animationDelay: '300ms' }}>{c.sub}</p>
        <div className="mt-10 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '450ms' }}>
          <Button as="a" href="#kapitel-1" size="lg">{c.cta} <ArrowDown size={20} aria-hidden="true" /></Button>
          <Button as={Link} to="/tools?tool=symptomChecker" variant="outline" size="lg">{c.skip}</Button>
        </div>
      </div>
      <a href="#kapitel-1" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-widest text-text-muted md:flex">
        {c.scroll}
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-border-strong pt-2">
          <span className="h-2 w-1 animate-bounce rounded-full bg-primary" />
        </span>
      </a>
    </section>
  );
}

/* ---------- Chapter 1: sticky quotes that get struck through ---------- */
function Quotes({ c }) {
  const [ref, p] = useScrollProgress();
  const n = c.items.length;
  const shown = Math.min(n, Math.floor(p * (n + 1.5)) + 1);
  const turned = p > 0.82;
  return (
    <section id="kapitel-1" ref={ref} className="relative h-[320vh] bg-ink text-white">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center overflow-hidden md:top-20 md:h-[calc(100svh-5rem)]">
        <div className="container-page w-full">
          <p className="eyebrow mb-8 !text-highlight">{c.eyebrow}</p>
          <div className={`grid gap-2 transition-all duration-700 md:gap-4 ${turned ? 'opacity-20 blur-[2px]' : ''}`}>
            {c.items.map((q, i) => (
              <p
                key={q}
                className={`font-display text-2xl font-bold leading-snug transition-all duration-500 sm:text-4xl md:text-5xl
                  ${['', 'md:ml-[6%]', 'md:ml-[12%]'][i % 3]}
                  ${i < shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
              >
                <span
                  className="line-through decoration-[4px] transition-[text-decoration-color] duration-500 md:decoration-[6px]"
                  style={{ textDecorationColor: i < shown - 1 || (turned && i < shown) ? 'var(--color-accent)' : 'transparent' }}
                >
                  {q}
                </span>
              </p>
            ))}
          </div>
          <div className={`absolute inset-x-0 top-1/2 -translate-y-1/2 transition-all duration-700 ${turned ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'}`}>
            <div className="container-page">
              <p className="font-display text-5xl font-extrabold text-highlight md:text-8xl">{c.turn}</p>
              <p className="mt-6 max-w-2xl text-xl text-white/85 md:text-2xl">{c.turnSub}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Chapter 2: sticky explainer with evolving illustration ---------- */
function BodyIllustration({ step }) {
  const lesions = [[60, 150], [190, 145], [95, 190], [160, 195], [125, 215], [40, 105], [210, 100]];
  return (
    <svg viewBox="0 0 250 250" className="mx-auto w-full max-w-sm" aria-hidden="true">
      <circle cx="125" cy="125" r="118" fill="var(--color-primary-soft)" />
      {/* uterus */}
      <path d="M90 60 Q125 40 160 60 Q170 110 140 150 L135 175 L115 175 L110 150 Q80 110 90 60 Z" fill="#FCE7F3" stroke="#BE185D" strokeWidth="3" />
      <path d="M90 66 Q55 70 45 100" fill="none" stroke="#BE185D" strokeWidth="5" strokeLinecap="round" />
      <path d="M160 66 Q195 70 205 100" fill="none" stroke="#BE185D" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="40" cy="108" rx="13" ry="10" fill="#F9A8D4" />
      <ellipse cx="210" cy="108" rx="13" ry="10" fill="#F9A8D4" />
      {/* adhesions + nerve irritation */}
      <g style={{ opacity: step >= 2 ? 1 : 0, transition: 'opacity 600ms' }}>
        <path d="M60 150 Q90 175 95 190 M190 145 Q170 175 160 195 M95 190 Q125 205 160 195" stroke="#3B0F7A" strokeWidth="2" strokeDasharray="4 4" fill="none" />
        <path d="M125 225 l-6 -10 h8 l-6 -10" stroke="#FFD43B" strokeWidth="3" fill="none" strokeLinejoin="round" />
        <path d="M30 140 l-6 -10 h8 l-6 -10" stroke="#FFD43B" strokeWidth="3" fill="none" strokeLinejoin="round" />
      </g>
      {lesions.map(([x, y], i) => (
        <g key={i} style={{ opacity: step >= 0 ? 1 : 0, transform: `scale(${step >= 0 ? 1 : 0})`, transformOrigin: `${x}px ${y}px`, transition: `all 500ms ${i * 80}ms` }}>
          {step >= 1 && <circle cx={x} cy={y} r="14" fill="#BE185D" opacity="0.25" className="animate-ping" style={{ transformOrigin: `${x}px ${y}px` }} />}
          <circle cx={x} cy={y} r={step >= 1 ? 8 : 6} fill="#5B21B6" style={{ transition: 'r 400ms' }} />
        </g>
      ))}
    </svg>
  );
}

function WhatHappens({ c }) {
  const [ref, p] = useScrollProgress();
  const step = Math.min(2, Math.floor(p * 3.2));
  return (
    <section id="kapitel-2" ref={ref} className="relative h-[260vh] bg-bg">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center md:top-20 md:h-[calc(100svh-5rem)]">
        <div className="container-page grid w-full gap-8 md:grid-cols-2 md:items-center md:gap-16">
          <div className="order-2 md:order-1">
            <p className="eyebrow mb-4">{c.eyebrow}</p>
            <h2 className="font-display text-3xl font-extrabold md:text-5xl">{c.title}</h2>
            <p className="mt-2 hidden text-text-muted sm:block">{c.intro}</p>
            <ol className="mt-6 grid gap-2 md:mt-8 md:gap-4">
              {c.steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`flex gap-4 rounded-md border-2 p-4 transition-all duration-500
                    ${i === step ? 'border-primary bg-bg-card shadow-md' : i < step ? 'border-transparent opacity-50' : 'border-transparent opacity-25'}`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm font-display text-sm font-bold
                    ${i <= step ? 'bg-primary text-white' : 'bg-bg-section text-text-muted'}`}>{i + 1}</span>
                  <div>
                    <p className="font-display font-bold">{s.title}</p>
                    <p className={`text-sm text-text-muted ${i === step ? '' : 'hidden md:block'}`}>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to="/was-ist-endometriose" className="mt-4 inline-flex min-h-11 items-center gap-1 font-display font-semibold text-primary hover:underline">
              {c.more} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="order-1 mx-auto w-48 sm:w-64 md:order-2 md:w-full">
            <BodyIllustration step={step} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Chapter 3: numbers ---------- */
function Numbers({ c, lang }) {
  return (
    <section id="kapitel-3" className="bg-bg-card">
      <div className="container-page grid gap-12 py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center md:py-32">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">{c.eyebrow}</p>
            <h2 className="font-display text-4xl font-extrabold md:text-6xl">{c.title}</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              { el: <><CountUp to={190} />{lang === 'en' ? ' M' : ' Mio.'}</>, label: c.a },
              { el: <CountUp to={10.4} decimals={1} />, label: c.b },
              { el: <CountUp to={10.8} decimals={1} />, label: c.c },
            ].map((n, i) => (
              <Reveal key={n.label} delay={i * 150} className="border-t-4 border-primary pt-4">
                <p className="font-display text-4xl font-extrabold tracking-tight text-primary md:text-5xl">{n.el}</p>
                <p className="mt-2 text-sm text-text-muted">{n.label}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={400}>
            <Link to="/zahlen" className="mt-8 inline-flex min-h-11 items-center gap-1 font-display font-semibold text-primary hover:underline">
              {c.more} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <Reveal from="scale" className="rounded-xl border border-border bg-bg p-6 md:p-10">
          <PersonGrid label={c.grid} />
          <p className="mt-6 font-display text-lg font-bold"><span className="text-accent">1 : 10</span> · {c.grid}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Chapter 4: mini self-check ---------- */
function MiniCheck({ c }) {
  const [picked, setPicked] = useState([]);
  const toggle = (i) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const n = picked.length;
  const color = ['#4A4661', '#CA8A04', '#EA580C', '#B91C1C'][n];
  return (
    <section id="kapitel-4" className="bg-primary-dark text-white">
      <div className="container-page py-24 md:py-32">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4 !text-highlight">{c.eyebrow}</p>
          <h2 className="font-display text-4xl font-extrabold text-white md:text-6xl">{c.title}</h2>
          <p className="mt-4 text-lg text-white/75">{c.intro}</p>
        </Reveal>
        <div className="mt-8 grid gap-3 md:mt-12 md:grid-cols-3 md:gap-4">
          {c.items.map((item, i) => {
            const on = picked.includes(i);
            return (
              <Reveal key={item} delay={i * 120}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(i)}
                  className={`flex h-full w-full items-center gap-4 rounded-lg border-2 p-4 text-left transition-all duration-300 md:flex-col md:items-start md:justify-between md:gap-8 md:p-6
                    ${on ? 'scale-[1.02] border-highlight bg-highlight text-ink' : 'border-white/20 bg-white/5 hover:border-white/50'}`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border-2 ${on ? 'border-ink bg-ink text-highlight' : 'border-white/40'}`}>
                    {on && <Check size={16} aria-hidden="true" />}
                  </span>
                  <span className="font-display text-lg font-bold md:text-xl">{item}</span>
                </button>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-8 grid gap-6 rounded-lg bg-white p-6 text-ink md:grid-cols-[auto_1fr_auto] md:items-center md:p-8" aria-live="polite">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-5xl font-extrabold" style={{ color }}>{n}</span>
            <span className="text-text-muted">{c.of}</span>
          </div>
          <div>
            <div className="mb-2 flex h-2 gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="flex-1 rounded-full transition-colors duration-300" style={{ background: i < n ? color : 'var(--color-bg-section)' }} />
              ))}
            </div>
            <p className="font-medium">{c[`r${n}`]}</p>
          </div>
          <Button as={Link} to="/tools?tool=symptomChecker">{c.cta} <ArrowRight size={16} aria-hidden="true" /></Button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Chapter 5: what helps ---------- */
const PILLAR_ICONS = [Flame, Pill, Scissors, HeartHandshake];
function Help({ c }) {
  return (
    <section id="kapitel-5" className="container-page py-24 md:py-32">
      <Reveal className="max-w-3xl">
        <p className="eyebrow mb-4">{c.eyebrow}</p>
        <h2 className="font-display text-4xl font-extrabold md:text-6xl">{c.title}</h2>
      </Reveal>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-6 md:mt-12 lg:grid-cols-4">
        {c.pillars.map((pl, i) => {
          const Icon = PILLAR_ICONS[i];
          return (
            <Reveal key={pl.title} delay={i * 120}>
              <Link to={pl.to} className="group flex h-full gap-4 rounded-lg border border-border bg-bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md sm:flex-col sm:gap-0 sm:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-ink text-highlight transition-transform group-hover:rotate-6">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <span className="flex flex-1 flex-col">
                  <h3 className="font-display text-lg font-bold sm:mt-6 sm:text-xl">{pl.title}</h3>
                  <span className="mt-1 flex-1 text-sm text-text-muted sm:mt-2 sm:text-base">{pl.text}</span>
                  <span className="mt-2 inline-flex items-center gap-1 font-display text-sm font-semibold text-primary sm:mt-6">
                    {pl.link} <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Chapter 6: your path ---------- */
const PATH_ICONS = [Search, NotebookPen, ClipboardList, Signpost];
function Path({ c }) {
  return (
    <section id="kapitel-6" className="bg-highlight">
      <div className="container-page py-24 md:py-32">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4 !text-ink">{c.eyebrow}</p>
          <h2 className="font-display text-4xl font-extrabold md:text-6xl">{c.title}</h2>
          <p className="mt-4 text-lg text-ink/80">{c.intro}</p>
        </Reveal>
        <ol className="relative mt-8 grid gap-3 md:mt-12 md:grid-cols-4 md:gap-4">
          <span className="absolute left-0 right-0 top-10 hidden h-0.5 bg-ink/20 md:block" aria-hidden="true" />
          {c.steps.map((s, i) => {
            const Icon = PATH_ICONS[i];
            return (
              <Reveal as="li" key={s.title} delay={i * 150} className="relative">
                <Link to={s.to} className="group flex h-full items-center gap-4 rounded-lg bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg md:flex-col md:items-stretch md:gap-0 md:p-6">
                  <div className="flex shrink-0 items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-ink text-highlight"><Icon size={20} aria-hidden="true" /></span>
                    <span className="hidden font-mono text-sm text-text-muted md:inline">0{i + 1}</span>
                  </div>
                  <div className="flex flex-1 flex-col">
                    <h3 className="font-display text-base font-bold md:mt-6 md:text-lg">{s.title}</h3>
                    <p className="mt-1 flex-1 text-sm text-text-muted md:mt-2">{s.text}</p>
                  </div>
                  <ArrowRight size={20} className="shrink-0 text-primary transition-transform group-hover:translate-x-1 md:mt-4" aria-hidden="true" />
                </Link>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Myth flip cards ---------- */
function MythCards({ c, lang }) {
  const [flipped, setFlipped] = useState([]);
  const toggle = (i) => setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));
  return (
    <section className="container-page py-24">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-4">{c.eyebrow}</p>
          <h2 className="font-display text-3xl font-extrabold md:text-5xl">{c.title}</h2>
        </div>
        <p className="inline-flex items-center gap-2 text-sm text-text-muted"><RotateCw size={16} aria-hidden="true" /> {c.hint}</p>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {homeData.myths.map((m, i) => {
          const on = flipped.includes(i);
          return (
            <Reveal key={m.myth.de} delay={i * 100}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={on}
                className="group h-56 w-full text-left [perspective:1200px] sm:h-72"
              >
                <span
                  className="relative block h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
                  style={{ transform: on ? 'rotateY(180deg)' : 'none' }}
                >
                  <span className="absolute inset-0 flex flex-col justify-between rounded-lg bg-ink p-6 text-white [backface-visibility:hidden]">
                    <span className="font-display text-xs font-bold uppercase tracking-widest text-[#F9A8D4]">{c.myth}</span>
                    <span className="font-display text-2xl font-bold">„{m.myth[lang].replace(/\.$/, '')}“</span>
                    <span className="inline-flex items-center gap-2 text-sm text-white/60"><Sparkles size={16} aria-hidden="true" /> {c.reveal}</span>
                  </span>
                  <span className="absolute inset-0 flex flex-col justify-between rounded-lg bg-secondary p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="font-display text-xs font-bold uppercase tracking-widest text-highlight">{lang === 'en' ? 'Fact' : 'Fakt'}</span>
                    <span className="text-base">{m.fact[lang]}</span>
                    <RotateCw size={16} className="text-white/60" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default function Home() {
  const lang = useLang();
  const c = story[lang];
  const latest = articlesData.articles.slice(0, 3);

  return (
    <div>
      <ChapterNav labels={c.chapters} />
      <Hero c={c.hero} />
      <Quotes c={c.quotes} />
      <WhatHappens c={c.what} />
      <Numbers c={c.numbers} lang={lang} />
      <MiniCheck c={c.check} />
      <Help c={c.help} />
      <Path c={c.path} />

      <section className="border-b border-border bg-bg-section">
        <div className="container-page py-24">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-4">{c.read.eyebrow}</p>
              <h2 className="font-display text-3xl font-extrabold md:text-5xl">{c.read.title}</h2>
            </div>
            <Button as={Link} to="/artikel" variant="outline">{c.read.all} <ArrowRight size={16} aria-hidden="true" /></Button>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {latest.map((a, i) => <Reveal key={a.slug} delay={i * 120}><ArticleCard article={a} /></Reveal>)}
          </div>
        </div>
      </section>

      <MythCards c={c.myths} lang={lang} />

      <section className="container-page">
        <DisclaimerBox variant="info" />
      </section>
    </div>
  );
}
