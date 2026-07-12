import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import symptomsData from '../../data/symptoms.json';
import ProgressBar from '../ui/ProgressBar.jsx';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import DisclaimerBox from './DisclaimerBox.jsx';

const { checkerQuestions } = symptomsData;

const OPTIONS_BY_TYPE = {
  yesno: [
    { value: 'yes', labelKey: 'tools.symptomChecker.yes' },
    { value: 'no', labelKey: 'tools.symptomChecker.no' },
  ],
  yesnodecline: [
    { value: 'yes', labelKey: 'tools.symptomChecker.yes' },
    { value: 'no', labelKey: 'tools.symptomChecker.no' },
    { value: 'decline', labelKey: 'tools.symptomChecker.declineToSay' },
  ],
  yesnonotyet: [
    { value: 'yes', labelKey: 'tools.symptomChecker.yes' },
    { value: 'no', labelKey: 'tools.symptomChecker.no' },
    { value: 'notyet', labelKey: 'tools.symptomChecker.notYet' },
  ],
  yesnounsure: [
    { value: 'yes', labelKey: 'tools.symptomChecker.yes' },
    { value: 'no', labelKey: 'tools.symptomChecker.no' },
    { value: 'unsure', labelKey: 'tools.symptomChecker.unsure' },
  ],
};

function computeScore(answers) {
  let score = 0;
  checkerQuestions.forEach((q) => {
    const val = answers[q.id];
    if (val === undefined) return;
    if (q.type === 'scale') {
      if (val >= q.threshold) score += 1;
    } else if (val === 'yes') {
      score += 1;
    }
  });
  return score;
}

export default function SymptomChecker() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const question = checkerQuestions[step];

  const score = useMemo(() => computeScore(answers), [answers]);

  const resultText = useMemo(() => {
    if (score <= 2) return t('tools.symptomChecker.resultLow');
    if (score <= 5) return t('tools.symptomChecker.resultMid');
    return t('tools.symptomChecker.resultHigh');
  }, [score, t]);

  const answer = (value) => {
    setAnswers((a) => ({ ...a, [question.id]: value }));
    if (step < checkerQuestions.length - 1) {
      setStep((s) => s + 1);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setFinished(false);
    setStarted(false);
  };

  if (!started) {
    return (
      <Card className="text-center max-w-lg mx-auto">
        <p className="text-text-muted mb-4">{t('tools.symptomChecker.warning')}</p>
        <Button variant="accent" onClick={() => setStarted(true)}>
          {t('tools.symptomChecker.start')}
        </Button>
      </Card>
    );
  }

  if (finished) {
    return (
      <Card className="max-w-lg mx-auto text-center">
        <h3 className="font-display font-semibold text-xl text-text mb-3">{resultText}</h3>
        <DisclaimerBox variant="info" className="text-left mb-4" />
        <p className="text-xs text-text-muted mb-4">{t('tools.symptomChecker.source')}</p>
        <Button variant="outline" onClick={restart}>{t('tools.symptomChecker.restart')}</Button>
      </Card>
    );
  }

  return (
    <Card className="max-w-lg mx-auto">
      <ProgressBar
        value={step + 1}
        max={checkerQuestions.length}
        label="Symptom checker progress"
        className="mb-6"
      />
      <h3 className="font-display font-semibold text-lg text-text mb-6 text-center">{question.text[lang]}</h3>

      {question.type === 'scale' ? (
        <div>
          <input
            type="range"
            min={question.min}
            max={question.max}
            defaultValue={5}
            onChange={(e) => setAnswers((a) => ({ ...a, [question.id]: Number(e.target.value) }))}
            className="w-full accent-primary"
            aria-label={question.text[lang]}
          />
          <div className="flex justify-between text-xs text-text-muted mt-1 mb-6">
            <span>{question.min}</span>
            <span>{question.max}</span>
          </div>
          <div className="flex justify-center">
            <Button onClick={() => answer(answers[question.id] ?? 5)}>{t('tools.symptomChecker.next')}</Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-3">
          {OPTIONS_BY_TYPE[question.type].map((opt) => (
            <Button key={opt.value} variant="outline" onClick={() => answer(opt.value)}>
              {t(opt.labelKey)}
            </Button>
          ))}
        </div>
      )}
    </Card>
  );
}
