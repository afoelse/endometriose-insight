import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Search, BookOpen, Pill, Calculator, Salad, ShoppingBag, ArrowRight, ArrowUpRight, CircleCheck, CircleX, Siren, Volume2,
} from 'lucide-react';
import homeData from '../data/home.json';
import articlesData from '../data/articles.json';
import useLang from '../hooks/useLang.js';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import ArticleCard from '../components/features/ArticleCard.jsx';
import DisclaimerBox from '../components/features/DisclaimerBox.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import CountUp from '../components/motion/CountUp.jsx';
import { PersonGrid } from '../components/charts/AnimatedCharts.jsx';

const QUICK = [
  { to: '/tools', icon: Search, key: 'symptomChecker', tone: 'bg-highlight text-ink' },
  { to: '/was-ist-endometriose', icon: BookOpen, key: 'whatIs', tone: 'bg-primary text-white' },
  { to: '/behandlungen', icon: Pill, key: 'treatments', tone: 'bg-secondary text-white' },
  { to: '/ernaehrung', icon: Salad, key: 'nutrition', tone: 'bg-secondary-soft text-secondary' },
  { to: '/produkte', icon: ShoppingBag, key: 'products', tone: 'bg-accent-soft text-accent' },
  { to: '/kostenrechner', icon: Calculator, key: 'costCalc', tone: 'bg-ink text-white' },
];

const STATS = [
  { value: '1 : 10', key: 'stat1' },
  { value: '7 J.', valueEn: '7 yrs', key: 'stat2' },
  { value: '190 Mio.', valueEn: '190 M', key: 'stat3' },
];

export default function Home() {
  const { t } = useTranslation();
  const lang = useLang();
  const latest = articlesData.articles.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-bg-card">
        <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="animate-fade-up">
            <p className="eyebrow mb-6">
              <span className="h-2 w-2 rounded-full bg-highlight ring-4 ring-highlight-soft" aria-hidden="true" />
              {t('home.hero.eyebrow')}
            </p>
            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-7xl">
              {t('home.hero.titleA')} <span className="marker">{t('home.hero.titleB')}</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-text-muted md:text-xl">{t('hero.subtitle')}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button as={Link} to="/tools" size="lg">
                {t('hero.cta.symptoms')} <ArrowRight size={20} aria-hidden="true" />
              </Button>
              <Button as={Link} to="/artikel" variant="outline" size="lg">
                {t('home.hero.ctaArticles')}
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {STATS.map((s, i) => (
              <div
                key={s.key}
                className={`rounded-lg p-6 animate-fade-up ${i === 0 ? 'bg-ink text-white xl:col-span-2' : i === 1 ? 'bg-primary text-white' : 'bg-highlight text-ink'}`}
                style={{ animationDelay: `${(i + 1) * 100}ms` }}
              >
                <p className="font-display text-5xl font-extrabold tracking-tight">{lang === 'en' && s.valueEn ? s.valueEn : s.value}</p>
                <p className="mt-2 font-medium">{t(`home.stats.${s.key}`)}</p>
                <p className="mt-2 font-mono text-xs opacity-70">{t(`home.stats.${s.key}Source`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick access */}
      <section className="container-page py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">{t('home.quickAccess.eyebrow')}</p>
            <h2 className="font-display text-3xl font-bold md:text-4xl">{t('home.quickAccess.title')}</h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK.map(({ to, icon: Icon, key, tone }, i) => (
            <Reveal key={key} delay={(i % 3) * 120}>
            <Card as={Link} to={to} className="flex h-full flex-col gap-6">
              <div className="flex items-start justify-between">
                <span className={`flex h-12 w-12 items-center justify-center rounded-md ${tone}`}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <ArrowUpRight size={24} className="text-border-strong transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">{t(`home.quickAccess.${key}.title`)}</h3>
                <p className="mt-2 text-text-muted">{t(`home.quickAccess.${key}.desc`)}</p>
              </div>
            </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-ink text-white">
        <div className="container-page grid gap-12 py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Reveal>
              <p className="eyebrow mb-2 !text-highlight">{t('home.numbers.eyebrow')}</p>
              <h2 className="font-display text-3xl font-bold text-white md:text-5xl">{t('home.numbers.title')}</h2>
            </Reveal>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                { to: 10.4, decimals: 1, key: 'years' },
                { to: 10.8, decimals: 1, key: 'hours' },
                { to: 9579, decimals: 0, key: 'cost' },
              ].map((n, i) => (
                <Reveal key={n.key} delay={i * 150} className="border-t-2 border-highlight pt-4">
                  <p className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                    <CountUp to={n.to} decimals={n.decimals} />
                  </p>
                  <p className="mt-2 text-sm text-white/70">{t(`home.numbers.${n.key}`)}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={300}>
              <Button as={Link} to="/zahlen" variant="accent" className="mt-12">
                {t('home.numbers.cta')} <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </Reveal>
          </div>
          <Reveal from="scale" className="rounded-xl bg-white p-6 md:p-8">
            <PersonGrid label={t('home.stats.stat1')} />
            <p className="mt-4 font-display font-bold text-ink">
              <span className="text-accent">1 : 10</span> — {t('home.stats.stat1')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Articles */}
      <section className="border-y border-border bg-bg-section">
        <div className="container-page py-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow mb-2"><Volume2 size={16} aria-hidden="true" /> {t('home.articles.eyebrow')}</p>
              <h2 className="font-display text-3xl font-bold md:text-4xl">{t('home.articles.title')}</h2>
              <p className="mt-4 text-text-muted">{t('home.articles.intro')}</p>
            </div>
            <Button as={Link} to="/artikel" variant="outline">{t('home.articles.all')} <ArrowRight size={16} aria-hidden="true" /></Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {latest.map((a, i) => (
              <Reveal key={a.slug} delay={i * 120}><ArticleCard article={a} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Myths vs facts */}
      <section className="container-page py-24">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow mb-2">{t('home.myths.eyebrow')}</p>
          <h2 className="font-display text-3xl font-bold md:text-4xl">{t('home.myths.title')}</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {homeData.myths.map((m, i) => (
            <Reveal key={m.myth.de} delay={(i % 2) * 120} from={i % 2 ? 'right' : 'left'}>
            <Card className="h-full p-0 overflow-hidden">
              <div className="flex items-start gap-4 border-b border-border p-6">
                <CircleX size={24} className="mt-0.5 shrink-0 text-error" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-error">{t('home.myths.myth')}</p>
                  <p className="mt-1 font-display text-lg font-bold line-through decoration-error/40 decoration-2">{m.myth[lang]}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6">
                <CircleCheck size={24} className="mt-0.5 shrink-0 text-success" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-success">{t('home.myths.fact')}</p>
                  <p className="mt-1 text-text-muted">{m.fact[lang]}</p>
                </div>
              </div>
            </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Warning signs */}
      <section className="container-page pb-24">
        <Reveal from="scale" className="grid gap-12 rounded-xl bg-primary-dark p-8 text-white md:p-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-md bg-highlight text-ink">
              <Siren size={24} aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold text-white md:text-4xl">{t('home.warnings.title')}</h2>
            <p className="mt-4 text-white/70">{t('home.warnings.intro')}</p>
            <Button as={Link} to="/tools" variant="accent" className="mt-8">
              {t('home.warnings.cta')} <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {homeData.warnings.map((w, i) => (
              <li key={w.de} className="flex gap-4 rounded-md border border-white/10 bg-white/5 p-4">
                <span className="font-mono text-sm text-highlight">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-sm text-white/90">{w[lang]}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="container-page">
        <DisclaimerBox variant="info" />
      </section>
    </div>
  );
}
