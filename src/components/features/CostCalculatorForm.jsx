import { useTranslation } from 'react-i18next';
import treatmentsData from '../../data/treatments.json';

const CATEGORY_ORDER = ['conservative', 'hormonal', 'surgical', 'complementary'];

export default function CostCalculatorForm({ state, setState }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';

  const toggleTreatment = (id) => {
    setState((s) => ({
      ...s,
      selected: s.selected.includes(id) ? s.selected.filter((x) => x !== id) : [...s.selected, id],
    }));
  };

  return (
    <div className="space-y-10">
      <fieldset>
        <legend className="font-display font-semibold text-lg text-text mb-4">1. {t('calculator.step1')}</legend>
        <div className="space-y-6">
          {CATEGORY_ORDER.map((cat) => (
            <div key={cat}>
              <p className="text-sm font-display font-medium text-text-muted mb-2">{t(`treatments.categories.${cat}`)}</p>
              <div className="grid sm:grid-cols-2 gap-2">
                {treatmentsData.treatments.filter((tr) => tr.category === cat).map((tr) => (
                  <label key={tr.id} className="flex items-center gap-2 text-sm p-2 rounded-md hover:bg-bg-section cursor-pointer">
                    <input
                      type="checkbox"
                      checked={state.selected.includes(tr.id)}
                      onChange={() => toggleTreatment(tr.id)}
                      className="accent-primary w-4 h-4"
                    />
                    {tr.name[lang]}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display font-semibold text-lg text-text mb-4">2. {t('calculator.step2')}</legend>
        <div className="flex flex-col gap-2">
          {['gkv', 'private', 'none'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="insurance"
                checked={state.insurance === opt}
                onChange={() => setState((s) => ({ ...s, insurance: opt }))}
                className="accent-primary w-4 h-4"
              />
              {t(`calculator.insurance.${opt}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display font-semibold text-lg text-text mb-4">3. {t('calculator.step3')}</legend>
        <div className="flex flex-col gap-2">
          {['confirmed', 'clinical', 'suspected'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="diagnosis"
                checked={state.diagnosis === opt}
                onChange={() => setState((s) => ({ ...s, diagnosis: opt }))}
                className="accent-primary w-4 h-4"
              />
              {t(`calculator.diagnosisStatus.${opt}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display font-semibold text-lg text-text mb-4">4. {t('calculator.step4')}</legend>
        <div className="flex gap-4">
          {['3', '6', '12'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="duration"
                checked={state.duration === opt}
                onChange={() => setState((s) => ({ ...s, duration: opt }))}
                className="accent-primary w-4 h-4"
              />
              {t(`calculator.duration.${opt}`)}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
