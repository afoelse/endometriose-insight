import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import treatmentsData from '../data/treatments.json';
import CostCalculatorForm from '../components/features/CostCalculatorForm.jsx';
import CostTable from '../components/features/CostTable.jsx';
import Card from '../components/ui/Card.jsx';
import SourceButton from '../components/features/SourceButton.jsx';
import usePDFExport from '../hooks/usePDFExport.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import { Calculator } from 'lucide-react';

export default function CostCalculator() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';
  const exportPdf = usePDFExport();
  const tableRef = useRef(null);

  const [state, setState] = useState({
    selected: [],
    insurance: 'gkv',
    diagnosis: 'clinical',
    duration: '12',
  });

  const months = Number(state.duration);

  const selectedTreatments = useMemo(
    () => treatmentsData.treatments.filter((tr) => state.selected.includes(tr.id)),
    [state.selected]
  );

  const rows = useMemo(() => {
    return selectedTreatments.map((tr) => {
      const scale = tr.category === 'surgical' ? 1 : months / 12;
      const gkvAnnual = Math.round((tr.costs.gkv_annual_min + tr.costs.gkv_annual_max) / 2 * scale);
      const selfAnnual = Math.round((tr.costs.private_annual_min + tr.costs.private_annual_max) / 2 * scale);
      const covered = tr.costs.gkv_covered;
      const coveredLabel = covered === true ? t('costs.yes')
        : covered === false ? t('costs.no')
        : covered === 'partial' ? t('costs.partial')
        : t('costs.individual');
      return {
        id: tr.id,
        name: tr.name[lang],
        gkvAnnual,
        selfAnnual,
        efficacyLabel: `${tr.efficacy.pain_reduction_min}–${tr.efficacy.pain_reduction_max}%`,
        onsetLabel: `${tr.efficacy.onset_weeks_min}–${tr.efficacy.onset_weeks_max}w`,
        invasiveness: tr.invasiveness,
        recurrence: tr.efficacy.recurrence_rate_5yr != null ? `${tr.efficacy.recurrence_rate_5yr}%` : '—',
        coveredLabel,
      };
    });
  }, [selectedTreatments, months, lang, t]);

  return (
    <div>
      <PageHeader eyebrow={t('nav.guides')} icon={Calculator} title={t('calculator.pageTitle')} intro={t('pageIntro.costCalc')} />
      <div className="container-page py-8 md:py-16">

      <div className="grid lg:grid-cols-[380px_1fr] gap-10">
        <Card>
          <CostCalculatorForm state={state} setState={setState} />
        </Card>

        <div className="space-y-8">
          <div>
            <h2 className="font-display font-semibold text-xl text-text mb-4">{t('calculator.resultsTitle')}</h2>
            {selectedTreatments.length === 0 ? (
              <p className="text-text-muted text-sm">{t('calculator.noSelection')}</p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {rows.map((row) => (
                  <Card key={row.id}>
                    <p className="font-display font-semibold text-text mb-2">{row.name}</p>
                    <div className="text-sm space-y-1">
                      <p>
                        <span className="text-text-muted">{t('costs.gkv')}: </span>
                        <span className="font-mono font-medium text-success">€{row.gkvAnnual.toLocaleString()} / {t('costs.annual')}</span>
                      </p>
                      <p>
                        <span className="text-text-muted">{t('costs.selfPay')}: </span>
                        <span className="font-mono font-medium text-accent">€{row.selfAnnual.toLocaleString()} / {t('costs.annual')}</span>
                      </p>
                      <p className="text-text-muted">{t('treatments.efficacy')}: {row.efficacyLabel}</p>
                      <p className="text-text-muted">⏱️ {t('treatments.onset')}: {row.onsetLabel}</p>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {selectedTreatments.length > 0 && (
            <div ref={tableRef}>
              <h2 className="font-display font-semibold text-xl text-text mb-4">{t('calculator.compareTitle')}</h2>
              <p className="text-xs text-text-muted mb-3">{t('calculator.sortHint')}</p>
              <CostTable rows={rows} onExportPdf={() => exportPdf(tableRef, 'kostenvergleich.pdf')} />
            </div>
          )}

          <Card className="bg-bg-section border-none">
            <p className="font-display font-semibold text-text mb-2">{t('calculator.disclaimerTitle')}</p>
            <ul className="text-sm text-text-muted space-y-1 list-disc list-inside">
              <li>{t('calculator.disclaimer1')}</li>
              <li>{t('calculator.disclaimer2')}</li>
              <li>{t('calculator.disclaimer3')}</li>
              <li>{t('calculator.disclaimer4')}</li>
              <li>{t('calculator.disclaimer5')}</li>
            </ul>
          </Card>

          <SourceButton ids={['DGGG_S2k_2020', 'ESHRE_2022']} />
        </div>
      </div>
      </div>
    </div>
  );
}
