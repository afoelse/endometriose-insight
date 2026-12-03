import { useTranslation } from 'react-i18next';
import {
  ClipboardList, Waves, ScanSearch, Stethoscope, ArrowRight,
} from 'lucide-react';
import diagnosticsData from '../data/diagnostics.json';
import Card from '../components/ui/Card.jsx';
import SourceButton from '../components/features/SourceButton.jsx';
import Checklist from '../components/features/Checklist.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

const ICONS = { ClipboardList, Waves, ScanSearch, Stethoscope };

export default function Diagnostics() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';

  return (
    <div>
      <PageHeader eyebrow={t('nav.knowledge')} icon={Stethoscope} title={t('diagnostics.pageTitle')} intro={t('pageIntro.diagnostics')} />
      <div className="container-page py-8 md:py-16 space-y-16">

      <section>
        <h2 className="font-display font-semibold text-2xl text-text mb-6 text-center">
          {t('diagnostics.pathwayTitle')}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
          {diagnosticsData.pathway.map((step, idx) => (
            <div key={step.de} className="flex items-center gap-2">
              <span className="px-3 py-2 rounded-full bg-bg-section text-sm font-display font-medium text-text whitespace-nowrap">
                {step[lang]}
              </span>
              {idx < diagnosticsData.pathway.length - 1 && (
                <ArrowRight size={16} className="text-primary shrink-0" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display font-semibold text-2xl text-text mb-6 text-center">
          {t('diagnostics.methodsTitle')}
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {diagnosticsData.methods.map((method) => {
            const Icon = ICONS[method.icon];
            return (
              <Card key={method.id}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-full bg-primary-light/20 flex items-center justify-center text-primary shrink-0">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="font-display font-semibold text-text">{method.name[lang]}</h3>
                </div>
                <ul className="space-y-1.5 text-sm text-text-muted list-disc list-inside mb-3">
                  {method.points[lang].map((p) => <li key={p}>{p}</li>)}
                </ul>
                <p className="text-sm text-text mb-1">
                  <span className="text-text-muted">{t('diagnostics.costLabel')}: </span>{method.costNote[lang]}
                </p>
                {method.recoveryNote && (
                  <p className="text-sm text-text mb-2">
                    <span className="text-text-muted">{t('diagnostics.recoveryLabel')}: </span>{method.recoveryNote[lang]}
                  </p>
                )}
                <SourceButton ids={method.sources} className="mt-2" />
              </Card>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-display font-semibold text-2xl text-text mb-6 text-center">
          {t('diagnostics.checklistTitle')}
        </h2>
        <Checklist />
      </section>
      </div>
    </div>
  );
}
