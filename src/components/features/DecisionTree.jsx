import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, RotateCcw } from 'lucide-react';
import symptomsData from '../../data/symptoms.json';
import treatmentsData from '../../data/treatments.json';
import useLang from '../../hooks/useLang.js';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import { painLevel } from './PainScale.jsx';
import useScrollIntoViewOnChange from '../../hooks/useScrollIntoViewOnChange.js';

const { decisionTree } = symptomsData;

const TXT = {
  de: {
    step: 'Schritt',
    why: 'Warum diese Empfehlung?',
    compare: 'Wirksamkeit im Vergleich',
    compareHint: 'Balken = in Studien berichtete Schmerzreduktion (Spannweite). Die Zahl rechts übersetzt das auf deinen Ausgangsschmerz.',
    from: 'Von',
    to: 'auf etwa',
    onset: 'Wirkung nach',
    weeks: 'Wochen',
    meaning: 'Was heißt das konkret?',
    meaningText: (p, lo, hi, a, b) =>
      `Ausgehend von ${p}/10 würde eine Schmerzreduktion von ${lo}–${hi} % bedeuten, dass der Schmerz auf etwa ${a}–${b}/10 sinkt – also von „${painLevel(p).label.de}“ auf „${painLevel(Math.round((a + b) / 2)).label.de}“. Das sind Durchschnittswerte; dein persönliches Ansprechen kann abweichen.`,
  },
  en: {
    step: 'Step',
    why: 'Why this recommendation?',
    compare: 'Efficacy compared',
    compareHint: 'Bars = pain reduction reported in studies (range). The number on the right translates it to your starting pain.',
    from: 'From',
    to: 'to about',
    onset: 'Works after',
    weeks: 'weeks',
    meaning: 'What does that mean in practice?',
    meaningText: (p, lo, hi, a, b) =>
      `Starting from ${p}/10, a pain reduction of ${lo}–${hi}% would mean pain drops to about ${a}–${b}/10 – from “${painLevel(p).label.en}” to “${painLevel(Math.round((a + b) / 2)).label.en}”. These are averages; your personal response may differ.`,
  },
};

const fmt = (n) => Math.round(n * 10) / 10;

export default function DecisionTree() {
  const { t } = useTranslation();
  const lang = useLang();
  const x = TXT[lang];
  const [path, setPath] = useState([decisionTree.start]);
  const [resultId, setResultId] = useState(null);
  const [startPain, setStartPain] = useState(5);
  const topRef = useScrollIntoViewOnChange(`${path.length}-${resultId}`);

  const nodeId = path[path.length - 1];
  const node = decisionTree.nodes[nodeId];
  const result = resultId ? decisionTree.results[resultId] : null;

  const choose = (option) => {
    if (option.pain) setStartPain(option.pain);
    if (option.next.startsWith('result-')) setResultId(option.next);
    else setPath((p) => [...p, option.next]);
  };

  const restart = () => { setPath([decisionTree.start]); setResultId(null); };

  if (!result) {
    return (
      <Card ref={topRef} className="mx-auto max-w-2xl md:p-8">
        <p className="mb-2 text-xs font-semibold text-text-muted">{x.step} {path.length}</p>
        <div key={nodeId} className="animate-fade-up">
          <h3 className="mb-6 font-display text-xl font-bold md:text-2xl">{node.text[lang]}</h3>
          <div className="grid gap-2">
            {node.options.map((opt) => (
              <button
                key={opt.label.de}
                type="button"
                onClick={() => choose(opt)}
                className="flex items-center justify-between gap-4 rounded-md border-2 border-border px-4 py-4 text-left font-medium transition-all hover:border-primary hover:bg-primary-soft"
              >
                {opt.label[lang]}
                <ArrowRight size={16} className="shrink-0 text-primary" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        {path.length > 1 && (
          <Button variant="ghost" size="sm" className="mt-6" onClick={() => setPath((p) => p.slice(0, -1))}>
            ← {lang === 'en' ? 'Back' : 'Zurück'}
          </Button>
        )}
      </Card>
    );
  }

  const recs = result.treatments.map((id) => treatmentsData.treatments.find((tr) => tr.id === id)).filter(Boolean);
  const first = recs[0];
  const lo = first?.efficacy.pain_reduction_min;
  const hi = first?.efficacy.pain_reduction_max;

  return (
    <div ref={topRef} className="mx-auto grid max-w-3xl gap-6 animate-fade-up">
      <Card className="md:p-8">
        <p className="eyebrow mb-2">{t('tools.decisionTree.recommendationTitle')}</p>
        <h3 className="font-display text-2xl font-extrabold">{recs.map((r) => r.name[lang]).join(' + ')}</h3>
        <h4 className="mt-6 font-display font-bold">{x.why}</h4>
        <p className="mt-1 text-text-muted">{result.text[lang]}</p>
      </Card>

      <Card className="md:p-8">
        <h4 className="font-display text-lg font-bold">{x.compare}</h4>
        <p className="mb-6 text-sm text-text-muted">{x.compareHint}</p>
        <div className="grid gap-6">
          {recs.map((r) => {
            const { pain_reduction_min: a, pain_reduction_max: b, onset_weeks_min: w1, onset_weeks_max: w2 } = r.efficacy;
            const after = [fmt(startPain * (1 - b / 100)), fmt(startPain * (1 - a / 100))];
            return (
              <div key={r.id}>
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display font-bold">{r.name[lang]}</span>
                  <span className="text-sm">
                    {x.from} <strong>{startPain}</strong> {x.to} <strong style={{ color: painLevel(Math.round(after[1])).color }}>{after[0]}–{after[1]}</strong>/10
                  </span>
                </div>
                <div className="relative h-4 rounded-full bg-bg-section">
                  <div className="absolute inset-y-0 left-0 rounded-full bg-primary/25" style={{ width: `${b}%` }} />
                  <div className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${a}%` }} />
                </div>
                <div className="mt-1 flex justify-between text-xs text-text-muted">
                  <span>{a}–{b} % {lang === 'en' ? 'less pain' : 'weniger Schmerz'}</span>
                  <span className="inline-flex items-center gap-1"><Clock size={12} aria-hidden="true" /> {x.onset} {w1 === w2 ? w2 : `${w1}–${w2}`} {x.weeks}</span>
                </div>
              </div>
            );
          })}
        </div>
        {first && (
          <div className="mt-6 rounded-md bg-primary-soft p-4 text-sm">
            <p className="font-display font-bold">{x.meaning}</p>
            <p className="mt-1">{x.meaningText(startPain, lo, hi, fmt(startPain * (1 - hi / 100)), fmt(startPain * (1 - lo / 100)))}</p>
          </div>
        )}
      </Card>

      <p className="text-sm italic text-text-muted">{t('tools.decisionTree.discussHint')}</p>
      <div className="flex flex-wrap gap-4">
        <Button as={Link} to="/behandlungen" variant="outline" size="sm">{t('tools.decisionTree.viewDetails')}</Button>
        <Button variant="ghost" size="sm" onClick={restart}><RotateCcw size={16} aria-hidden="true" /> {t('tools.decisionTree.restart')}</Button>
      </div>
    </div>
  );
}
