import { useTranslation } from 'react-i18next';
import symptomsData from '../data/symptoms.json';
import DisclaimerBox from '../components/features/DisclaimerBox.jsx';
import SourceButton from '../components/features/SourceButton.jsx';
import { Accordion, AccordionItem } from '../components/ui/Accordion.jsx';
import Card from '../components/ui/Card.jsx';

const FREQUENCY_DOT = {
  veryCommon: '🔴',
  common: '🟡',
  occasional: '🟠',
  possible: '⚪',
};

function DiagramSVG({ lang }) {
  const labelUterus = lang === 'en' ? 'Uterus' : 'Gebärmutter';
  const labelLesions = lang === 'en' ? 'Endometriosis lesions (purple)' : 'Endometriose-Herde (violett)';
  return (
    <svg viewBox="0 0 240 200" className="w-full max-w-xs mx-auto" role="img" aria-label={labelLesions}>
      <ellipse cx="120" cy="70" rx="42" ry="52" fill="#F5D0C5" stroke="#E8927C" strokeWidth="2" />
      <path d="M78 70 C 50 80, 40 110, 55 130" fill="none" stroke="#E8927C" strokeWidth="10" strokeLinecap="round" />
      <path d="M162 70 C 190 80, 200 110, 185 130" fill="none" stroke="#E8927C" strokeWidth="10" strokeLinecap="round" />
      <circle cx="55" cy="132" r="12" fill="#B49DD4" />
      <circle cx="185" cy="132" r="12" fill="#B49DD4" />
      <circle cx="95" cy="150" r="6" fill="#7C5CBF" />
      <circle cx="145" cy="160" r="5" fill="#7C5CBF" />
      <circle cx="120" cy="175" r="4" fill="#7C5CBF" />
      <text x="120" y="45" textAnchor="middle" fontSize="10" fill="#5A3D9A" fontFamily="sans-serif">{labelUterus}</text>
      <text x="120" y="192" textAnchor="middle" fontSize="8" fill="#6B6580" fontFamily="sans-serif">{labelLesions}</text>
    </svg>
  );
}

export default function WhatIsEndo() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';

  return (
    <div className="max-w-content mx-auto px-4 md:px-6 py-12 space-y-16">
      <header className="text-center max-w-text mx-auto">
        <h1 className="font-display font-bold text-3xl md:text-4xl text-text">{t('whatIs.pageTitle')}</h1>
      </header>

      <section className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
        <div>
          <h2 className="font-display font-semibold text-2xl text-text mb-4">{t('whatIs.definition.title')}</h2>
          <div className="space-y-3 text-text-muted">
            <p>{t('whatIs.definition.text1')}</p>
            <p>{t('whatIs.definition.text2')}</p>
            <p>{t('whatIs.definition.text3')}</p>
          </div>
          <SourceButton ids={['DGGG_S2k_2020', 'ESHRE_2022']} className="mt-4" />
        </div>
        <DiagramSVG lang={lang} />
      </section>

      <section className="max-w-4xl mx-auto">
        <h2 className="font-display font-semibold text-2xl text-text mb-6 text-center">
          📊 {t('whatIs.epidemiology.title')}
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {['fact1', 'fact2', 'fact3', 'fact4', 'fact5'].map((key) => (
            <Card key={key} className="text-sm text-text">• {t(`whatIs.epidemiology.${key}`)}</Card>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto">
        <h2 className="font-display font-semibold text-2xl text-text mb-2 text-center">{t('whatIs.symptoms.title')}</h2>
        <p className="text-center text-sm text-text-muted mb-6">{t('whatIs.symptoms.legend')}</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {symptomsData.symptomCards.map((symptom) => (
            <Card key={symptom.id} className="p-0 overflow-hidden">
              <AccordionItem
                title={symptom.name[lang]}
                badge={<span aria-hidden="true">{FREQUENCY_DOT[symptom.frequency]}</span>}
              >
                {symptom.detail[lang]}
              </AccordionItem>
            </Card>
          ))}
        </div>
        <DisclaimerBox variant="info" className="mt-6" />
        <p className="text-sm text-text-muted italic mt-3">{t('whatIs.symptoms.note')}</p>
        <SourceButton ids={['Zondervan_NEJM_2020', 'DGGG_S2k_2020']} className="mt-4" />
      </section>

      <section className="max-w-2xl mx-auto">
        <h2 className="font-display font-semibold text-2xl text-text mb-1 text-center">{t('whatIs.stages.title')}</h2>
        <p className="text-center text-sm text-text-muted mb-6">{t('whatIs.stages.subtitle')}</p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-bg-section text-left">
                <th className="p-3 font-display font-semibold">{t('whatIs.stages.colStage')}</th>
                <th className="p-3 font-display font-semibold">{t('whatIs.stages.colLabel')}</th>
                <th className="p-3 font-display font-semibold">{t('whatIs.stages.colPoints')}</th>
              </tr>
            </thead>
            <tbody>
              {symptomsData.stages.map((s) => (
                <tr key={s.stage} className="border-t border-border">
                  <td className="p-3 font-medium">{s.stage}</td>
                  <td className="p-3">{s.label[lang]}</td>
                  <td className="p-3 font-mono">{s.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-muted italic mt-3 text-center">{t('whatIs.stages.note')}</p>
        <SourceButton ids={['ASRM_2022']} className="mt-4 justify-center" />
      </section>

      <section className="max-w-2xl mx-auto">
        <h2 className="font-display font-semibold text-2xl text-text mb-6 text-center">{t('whatIs.myths.title')}</h2>
        <Accordion>
          {symptomsData.myths.map((m) => (
            <AccordionItem key={m.myth.de} title={`❌ ${m.myth[lang]}`}>
              <p className="mb-2">✅ {m.fact[lang]}</p>
              <SourceButton ids={m.sources} />
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
