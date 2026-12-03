import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Hourglass } from 'lucide-react';
import facts from '../data/facts.json';
import useLang from '../hooks/useLang.js';
import { useScrollProgress } from '../hooks/useInView.js';
import Reveal from '../components/motion/Reveal.jsx';
import CountUp from '../components/motion/CountUp.jsx';
import { PersonGrid, Donut, StackedBar, Bars, WorkWeek } from '../components/charts/AnimatedCharts.jsx';
import Button from '../components/ui/Button.jsx';
import SourceButton from '../components/features/SourceButton.jsx';
import DisclaimerBox from '../components/features/DisclaimerBox.jsx';

const DIAGNOSIS_YEARS = 10.4;

function SectionHead({ eyebrow, title, text, light = false }) {
  return (
    <Reveal className="max-w-2xl">
      <p className={`eyebrow mb-4 ${light ? '!text-highlight' : ''}`}>{eyebrow}</p>
      <h2 className={`font-display text-4xl font-extrabold md:text-6xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {text && <p className={`mt-6 text-lg ${light ? 'text-white/75' : 'text-text-muted'}`}>{text}</p>}
    </Reveal>
  );
}

/** Sticky scroll scene: years count up and milestones appear as the user scrolls. */
function DiagnosisJourney({ c, lang }) {
  const [ref, progress] = useScrollProgress();
  const years = progress * DIAGNOSIS_YEARS;
  const steps = c.steps;
  const activeIndex = steps.reduce((acc, s, i) => (progress >= s.at ? i : acc), 0);
  const fmt = (n) => n.toLocaleString(lang === 'en' ? 'en-GB' : 'de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section ref={ref} className="relative h-[400vh] bg-ink text-white" aria-label={c.title}>
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center overflow-hidden md:top-20 md:h-[calc(100vh-5rem)]">
        <div className="container-page grid w-full gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow mb-4 !text-highlight"><Hourglass size={16} aria-hidden="true" /> {c.eyebrow}</p>
            <h2 className="font-display text-3xl font-extrabold text-white md:text-5xl">{c.title}</h2>
            <p className="mt-4 hidden text-white/70 sm:block">{c.intro}</p>
            <p className="mt-8 font-display font-extrabold leading-none tracking-tight">
              <span className="text-7xl tabular-nums md:text-9xl">{fmt(years)}</span>
              <span className="ml-2 text-2xl text-highlight md:text-4xl">{c.years}</span>
            </p>
          </div>

          <div>
            {/* Timeline */}
            <div className="relative mb-8 h-2 rounded-full bg-white/10">
              <div className="absolute inset-y-0 left-0 rounded-full bg-highlight" style={{ width: `${progress * 100}%` }} />
              {steps.map((s, i) => (
                <span
                  key={s.title}
                  className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-300
                    ${progress >= s.at ? 'border-highlight bg-highlight scale-125' : 'border-white/30 bg-ink'}`}
                  style={{ left: `${s.at * 100}%` }}
                  aria-hidden="true"
                >
                  {i === activeIndex && <span className="absolute inset-0 animate-ping rounded-full bg-highlight/60" />}
                </span>
              ))}
            </div>

            <ol className="grid gap-2">
              {steps.map((s, i) => {
                const reached = progress >= s.at;
                const active = i === activeIndex;
                return (
                  <li
                    key={s.title}
                    className={`flex gap-4 rounded-md border p-4 transition-all duration-500
                      ${active ? 'border-highlight bg-white/10 translate-x-0' : reached ? 'border-white/10 opacity-60' : 'border-transparent opacity-20 translate-x-4'}`}
                  >
                    <span className="font-mono text-sm text-highlight">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="font-display font-bold">{s.title}</p>
                      <p className={`text-sm text-white/70 ${active ? '' : 'hidden sm:block'}`}>{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-xs text-white/40">{c.illustrative}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Facts() {
  const lang = useLang();
  const c = facts[lang];

  return (
    <div>
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-border bg-bg-card">
        <div className="container-page py-16 md:py-24">
          <Reveal>
            <p className="eyebrow mb-4"><BarChart3 size={16} aria-hidden="true" /> {c.eyebrow}</p>
            <h1 className="max-w-4xl font-display text-4xl font-extrabold text-ink md:text-6xl">{c.title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-text-muted md:text-xl">{c.intro}</p>
          </Reveal>
          <Reveal delay={200} className="mt-16 flex flex-wrap items-end gap-x-8 gap-y-4">
            <p className="font-display text-7xl font-extrabold leading-none tracking-tight text-primary md:text-[10rem]">
              <CountUp to={190} duration={2000} />
              <span className="text-4xl md:text-7xl">{lang === 'en' ? ' M' : ' Mio.'}</span>
            </p>
            <div className="max-w-xs pb-2 md:pb-6">
              <p className="font-display text-xl font-bold">{c.worldwide}</p>
              <p className="mt-2 text-sm text-text-muted">{c.worldwideNote}</p>
            </div>
          </Reveal>
        </div>
      </header>

      {/* 1 in 10 */}
      <section className="container-page grid gap-12 py-24 lg:grid-cols-2 lg:items-center">
        <SectionHead eyebrow={c.ratio.eyebrow} title={c.ratio.title} text={c.ratio.text} />
        <Reveal from="scale" className="rounded-xl border border-border bg-bg-card p-6 md:p-10">
          <PersonGrid label={c.ratio.label} />
        </Reveal>
      </section>

      {/* Sticky scroll story */}
      <DiagnosisJourney c={c.journey} lang={lang} />

      {/* Work week */}
      <section className="container-page grid gap-12 py-24 lg:grid-cols-2 lg:items-center">
        <SectionHead eyebrow={c.work.eyebrow} title={c.work.title} text={c.work.text} />
        <Reveal from="right" className="rounded-xl border border-border bg-bg-card p-6 md:p-10">
          <WorkWeek lostHours={10.8} dayLabels={c.work.days} />
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-text-muted">
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-accent" />{c.work.legendLost}</span>
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-bg-section border border-border" />{c.work.legendWork}</span>
          </div>
        </Reveal>
      </section>

      {/* Costs */}
      <section className="border-y border-border bg-bg-section">
        <div className="container-page py-24">
          <SectionHead eyebrow={c.cost.eyebrow} title={c.cost.title} text={c.cost.text} />
          <Reveal className="mt-12 rounded-xl bg-bg-card p-6 shadow-sm md:p-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <p className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">
                <CountUp to={9579} prefix={lang === 'en' ? '€' : ''} suffix={lang === 'en' ? '' : ' €'} />
              </p>
              <p className="text-text-muted">{c.cost.perYear}</p>
            </div>
            <StackedBar
              parts={[
                { label: 'p', value: 66.9, color: 'var(--color-accent)' },
                { label: 'h', value: 33.1, color: 'var(--color-primary)' },
              ]}
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-4">
                <span className="mt-1 h-4 w-4 shrink-0 rounded-sm bg-accent" />
                <div>
                  <p className="font-display text-2xl font-extrabold"><CountUp to={6298} prefix={lang === 'en' ? '€' : ''} suffix={lang === 'en' ? '' : ' €'} /></p>
                  <p className="text-sm text-text-muted">{c.cost.productivity}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="mt-1 h-4 w-4 shrink-0 rounded-sm bg-primary" />
                <div>
                  <p className="font-display text-2xl font-extrabold"><CountUp to={3113} prefix={lang === 'en' ? '€' : ''} suffix={lang === 'en' ? '' : ' €'} /></p>
                  <p className="text-sm text-text-muted">{c.cost.healthcare}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Fertility donuts */}
      <section className="container-page py-24">
        <SectionHead eyebrow={c.fertility.eyebrow} title={c.fertility.title} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            { lo: 30, hi: 50, text: c.fertility.a, color: 'var(--color-secondary)' },
            { lo: 25, hi: 50, text: c.fertility.b, color: 'var(--color-accent)' },
          ].map((d, i) => (
            <Reveal key={d.text} delay={i * 150} className="flex flex-col items-center gap-6 rounded-xl border border-border bg-bg-card p-8 text-center sm:flex-row sm:text-left">
              <Donut
                size={180}
                label={`${d.lo}–${d.hi} %`}
                segments={[
                  { value: d.lo, color: d.color },
                  { value: d.hi - d.lo, color: d.color, pattern: true },
                ]}
                center={<span className="font-display text-3xl font-extrabold">{d.lo}–{d.hi}<span className="text-lg">%</span></span>}
              />
              <div>
                <p className="font-display text-xl font-bold">{d.text}</p>
                <p className="mt-2 inline-flex items-center gap-2 text-xs text-text-muted">
                  <span className="h-3 w-3 rounded-sm opacity-45" style={{ background: d.color }} /> {c.fertility.range}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6 rounded-md bg-secondary-soft p-6 font-medium text-secondary">{c.fertility.note}</Reveal>
      </section>

      {/* Recurrence */}
      <section className="container-page grid gap-12 pb-24 lg:grid-cols-2 lg:items-end">
        <SectionHead eyebrow={c.recurrence.eyebrow} title={c.recurrence.title} text={c.recurrence.text} />
        <Reveal className="rounded-xl border border-border bg-bg-card p-6 md:p-10">
          <Bars
            label={c.recurrence.label}
            max={60}
            bars={[
              { label: c.recurrence.y2, value: 21.5, display: lang === 'en' ? '21.5 %' : '21,5 %', color: 'var(--color-primary-light)' },
              { label: c.recurrence.y5, value: 50, display: '40–50 %', color: 'var(--color-primary)', hatched: true },
            ]}
          />
        </Reveal>
      </section>

      {/* Closing */}
      <section className="container-page">
        <Reveal from="scale" className="rounded-xl bg-highlight p-8 text-ink md:p-16">
          <h2 className="max-w-3xl font-display text-3xl font-extrabold md:text-5xl">{c.closing.title}</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink/80">{c.closing.text}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button as={Link} to="/tools" variant="dark" size="lg">{c.closing.cta1} <ArrowRight size={20} aria-hidden="true" /></Button>
            <Button as={Link} to="/artikel" variant="outline" size="lg">{c.closing.cta2}</Button>
          </div>
        </Reveal>

        <div className="mt-12 space-y-6">
          <SourceButton ids={['WHO_2023', 'Hudelist_HumReprod_2012', 'Nnoaham_FertilSteril_2011', 'Simoens_HumReprod_2012', 'ASRM_2022', 'Guo_HumReprodUpdate_2009']} />
          <DisclaimerBox variant="info" />
        </div>
      </section>
    </div>
  );
}
