import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, HelpCircle, RotateCcw, Stethoscope } from 'lucide-react';
import checker from '../../data/checker.json';
import useLang from '../../hooks/useLang.js';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';
import PainScale, { painLevel, painReference } from './PainScale.jsx';
import { StackedBar } from '../charts/AnimatedCharts.jsx';
import DisclaimerBox from './DisclaimerBox.jsx';
import SourceButton from './SourceButton.jsx';
import useScrollIntoViewOnChange from '../../hooks/useScrollIntoViewOnChange.js';

const { questions, domains, bands } = checker;

const fill = (str, vars) => str.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? '');

/** Points for one answer; null = not applicable (excluded from the maximum). */
function scoreOf(q, answer) {
  if (answer == null) return null;
  if (q.type === 'scale') return answer >= 7 ? 2 : answer >= 4 ? 1 : 0;
  return q.options[answer].points;
}

function maxOf(q) {
  if (q.type === 'scale') return 2;
  return Math.max(...q.options.map((o) => o.points ?? 0));
}

function evaluate(answers) {
  const perDomain = {};
  let total = 0;
  let max = 0;
  let signs = 0;
  let possibleSigns = 0;
  questions.forEach((q) => {
    const pts = scoreOf(q, answers[q.id]);
    if (pts === null) return;
    const m = maxOf(q);
    const d = (perDomain[q.domain] ||= { score: 0, max: 0 });
    d.score += pts;
    d.max += m;
    total += pts;
    max += m;
    possibleSigns += 1;
    if (pts > 0) signs += 1;
  });
  const ratio = max ? total / max : 0;
  const band = bands.find((b) => ratio <= b.max) || bands[bands.length - 1];
  return { perDomain, total, max, ratio, band, signs, possibleSigns };
}

function Result({ answers, ui, lang, onRestart }) {
  const r = useMemo(() => evaluate(answers), [answers]);
  const [copied, setCopied] = useState(false);
  const pain = answers.pain;
  const lvl = painLevel(pain);

  const meanings = questions
    .filter((q) => q.type !== 'scale' && answers[q.id] != null)
    .map((q) => ({ q, opt: q.options[answers[q.id]] }))
    .filter(({ opt }) => opt.meaning);

  const summaryLines = [
    fill(ui.painLine, { value: pain, label: lvl.label[lang], function: lvl.self[lang] }),
    ...questions
      .filter((q) => q.type !== 'scale' && answers[q.id] != null)
      .map((q) => q.options[answers[q.id]].summary?.[lang])
      .filter(Boolean),
  ];
  const summaryText = summaryLines.map((l) => (l.endsWith('.') ? l : `${l}.`)).join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  };

  return (
    <div className="mx-auto grid max-w-4xl gap-6 animate-fade-up">
      {/* Headline result */}
      <Card className="md:p-8">
        <p className="eyebrow mb-4">{ui.resultEyebrow}</p>
        <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-8" style={{ borderColor: r.band.color }}>
            <span className="font-display text-4xl font-extrabold">{r.signs}<span className="text-xl text-text-muted">/{r.possibleSigns}</span></span>
            <span className="px-2 text-center text-[11px] leading-tight text-text-muted">{ui.signs}</span>
          </div>
          <div>
            <h3 className="font-display text-2xl font-extrabold" style={{ color: r.band.color }}>{r.band.title[lang]}</h3>
            <p className="mt-2 text-text-muted">{r.band.text[lang]}</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Domain profile */}
        <Card>
          <h4 className="font-display text-lg font-bold">{ui.profile}</h4>
          <p className="mb-6 text-sm text-text-muted">{ui.profileHint}</p>
          <div className="grid gap-4">
            {Object.entries(domains).map(([key, name]) => {
              const d = r.perDomain[key];
              if (!d || !d.max) return null;
              const pct = (d.score / d.max) * 100;
              return (
                <div key={key}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium">{name[lang]}</span>
                    <span className="font-mono text-text-muted">{d.score}/{d.max}</span>
                  </div>
                  <StackedBar
                    height="h-3"
                    showLabels={false}
                    parts={[{ label: key, value: Math.max(pct, 0.001), color: pct >= 60 ? '#B91C1C' : pct >= 30 ? '#CA8A04' : '#15803D' }]}
                  />
                </div>
              );
            })}
          </div>
        </Card>

        {/* Pain comparison */}
        <Card>
          <h4 className="mb-6 font-display text-lg font-bold">{ui.painCompare}</h4>
          <div className="relative pt-10">
            <div
              className="absolute top-0 -translate-x-1/2 transition-all duration-700"
              style={{ left: `${(pain / 10) * 100}%` }}
            >
              <span className="block rounded-sm px-2 py-1 font-display text-xs font-bold text-white" style={{ background: lvl.color }}>
                {ui.you}: {pain}
              </span>
              <span className="mx-auto block h-2 w-0.5" style={{ background: lvl.color }} />
            </div>
            <div className="flex h-4 overflow-hidden rounded-full">
              <div className="flex-[4] bg-gradient-to-r from-[#15803D] to-[#CA8A04]" />
              <div className="flex-[6] bg-gradient-to-r from-[#EA580C] to-[#B91C1C]" />
            </div>
            <div className="mt-2 flex text-xs">
              <span className="flex-[4] text-text-muted">0–4 · {ui.typical}</span>
              <span className="flex-[6] text-right font-semibold text-error">5–10 · {ui.evaluate}</span>
            </div>
          </div>
          <p className="mt-6 text-sm text-text-muted">{painReference[lang]}</p>
          <p className="mt-2 text-xs text-text-muted">{lang === 'en' ? 'Thresholds simplified for orientation, not a clinical cut-off.' : 'Grenzen vereinfacht zur Orientierung, kein klinischer Grenzwert.'}</p>
        </Card>
      </div>

      {/* Meaning of answers */}
      <Card>
        <h4 className="mb-4 font-display text-lg font-bold">{ui.meaning}</h4>
        {meanings.length === 0 ? (
          <p className="text-text-muted">{ui.noMeaning}</p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {meanings.map(({ q, opt }) => (
              <li key={q.id} className="rounded-md border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">{domains[q.domain][lang]}</p>
                <p className="mt-1 font-display font-bold">„{opt.label[lang]}“</p>
                <p className="mt-2 text-sm text-text-muted">{opt.meaning[lang]}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* Doctor summary */}
      <Card tone="primary" className="md:p-8">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h4 className="inline-flex items-center gap-2 font-display text-lg font-bold"><Stethoscope size={20} aria-hidden="true" /> {ui.doctor}</h4>
            <p className="mt-1 text-sm text-text-muted">{ui.doctorHint}</p>
          </div>
          <Button size="sm" variant="dark" onClick={copy}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? ui.copied : ui.copy}
          </Button>
        </div>
        <ul className="space-y-2 rounded-md bg-bg-card p-6 font-serif text-lg leading-relaxed">
          {summaryLines.map((l) => <li key={l}>{l.endsWith('.') ? l : `${l}.`}</li>)}
        </ul>
      </Card>

      <DisclaimerBox variant="medical" />
      <SourceButton ids={['DGGG_S2k_2020', 'ESHRE_2022', 'NICE_NG73_2024', 'ASRM_2022']} />
      <div>
        <Button variant="outline" onClick={onRestart}><RotateCcw size={16} aria-hidden="true" /> {ui.restart}</Button>
      </div>
    </div>
  );
}

export default function SymptomChecker() {
  const lang = useLang();
  const ui = checker.ui[lang];
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [showWhy, setShowWhy] = useState(false);
  const topRef = useScrollIntoViewOnChange(`${started}-${step}-${finished}`);

  const q = questions[step];
  const current = answers[q.id];

  const goNext = () => {
    setShowWhy(false);
    if (step < questions.length - 1) setStep((s) => s + 1);
    else setFinished(true);
  };

  const choose = (value) => {
    setAnswers((a) => ({ ...a, [q.id]: value }));
    if (q.type !== 'scale') setTimeout(goNext, 250);
  };

  const restart = () => {
    setAnswers({}); setStep(0); setFinished(false); setStarted(false);
  };

  if (!started) {
    return (
      <Card className="mx-auto max-w-2xl md:p-8">
        <h3 className="font-display text-2xl font-extrabold">{lang === 'en' ? 'Symptom check' : 'Symptom-Check'}</h3>
        <p className="mt-4 text-text-muted">{ui.intro}</p>
        <p className="mt-4 rounded-md bg-highlight-soft p-4 text-sm">{ui.notDiagnosis}</p>
        <Button className="mt-6" onClick={() => setStarted(true)}>{ui.start} <ArrowRight size={16} aria-hidden="true" /></Button>
      </Card>
    );
  }

  if (finished) return <div ref={topRef}><Result answers={answers} ui={ui} lang={lang} onRestart={restart} /></div>;

  return (
    <div ref={topRef}>
    <Card className="mx-auto max-w-2xl md:p-8">
      <div className="mb-2 flex justify-between text-xs font-semibold text-text-muted">
        <span>{ui.question} {step + 1} {ui.of} {questions.length}</span>
        <span>{domains[q.domain][lang]}</span>
      </div>
      <ProgressBar value={step + 1} max={questions.length} label="progress" className="mb-8" />

      <div key={q.id} className="animate-fade-up">
        <h3 className="font-display text-xl font-bold md:text-2xl">{q.text[lang]}</h3>

        <button
          type="button"
          onClick={() => setShowWhy((v) => !v)}
          aria-expanded={showWhy}
          className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          <HelpCircle size={16} aria-hidden="true" /> {ui.why}
        </button>
        {showWhy && <p className="mt-2 rounded-md bg-primary-soft p-4 text-sm text-ink animate-fade-up">{q.why[lang]}</p>}

        <div className="mt-6">
          {q.type === 'scale' ? (
            <PainScale value={current} onChange={choose} label={q.text[lang]} />
          ) : (
            <div className="grid gap-2" role="radiogroup" aria-label={q.text[lang]}>
              {q.options.map((opt, i) => (
                <button
                  key={opt.label.de}
                  type="button"
                  role="radio"
                  aria-checked={current === i}
                  onClick={() => choose(i)}
                  className={`flex items-center justify-between gap-4 rounded-md border-2 px-4 py-4 text-left font-medium transition-all
                    ${current === i ? 'border-primary bg-primary-soft' : 'border-border hover:border-primary/50 hover:bg-bg-section'}`}
                >
                  {opt.label[lang]}
                  <span className={`h-5 w-5 shrink-0 rounded-full border-2 ${current === i ? 'border-primary bg-primary ring-4 ring-primary-soft' : 'border-border-strong'}`} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <Button variant="ghost" size="sm" disabled={step === 0} onClick={() => { setShowWhy(false); setStep((s) => s - 1); }}>
          <ArrowLeft size={16} aria-hidden="true" /> {ui.back}
        </Button>
        {(q.type === 'scale' || current != null) && (
          <Button size="sm" disabled={current == null} onClick={goNext}>
            {ui.next} <ArrowRight size={16} aria-hidden="true" />
          </Button>
        )}
      </div>
    </Card>
    </div>
  );
}
