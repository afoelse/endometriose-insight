import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import treatmentsData from '../data/treatments.json';
import Tabs from '../components/ui/Tabs.jsx';
import TreatmentCard from '../components/features/TreatmentCard.jsx';
import DisclaimerBox from '../components/features/DisclaimerBox.jsx';

const CATEGORIES = ['all', 'conservative', 'hormonal', 'surgical', 'complementary'];

export default function Treatments() {
  const { t } = useTranslation();
  const [active, setActive] = useState('all');

  const tabs = CATEGORIES.map((cat) => ({ id: cat, label: t(`treatments.categories.${cat}`) }));

  const filtered = useMemo(() => {
    if (active === 'all') return treatmentsData.treatments;
    return treatmentsData.treatments.filter((tr) => tr.category === active);
  }, [active]);

  return (
    <div className="max-w-content mx-auto px-4 md:px-6 py-12">
      <header className="text-center max-w-text mx-auto mb-8">
        <h1 className="font-display font-bold text-3xl md:text-4xl text-text mb-4">{t('treatments.pageTitle')}</h1>
        <DisclaimerBox variant="medical" />
      </header>

      <Tabs tabs={tabs} active={active} onChange={setActive} className="justify-center mb-10" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((treatment) => (
          <TreatmentCard key={treatment.id} treatment={treatment} />
        ))}
      </div>
    </div>
  );
}
