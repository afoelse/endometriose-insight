import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import treatmentsData from '../data/treatments.json';
import Tabs from '../components/ui/Tabs.jsx';
import TreatmentCard from '../components/features/TreatmentCard.jsx';
import DisclaimerBox from '../components/features/DisclaimerBox.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import { Pill } from 'lucide-react';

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
    <div>
      <PageHeader eyebrow={t('nav.knowledge')} icon={Pill} title={t('treatments.pageTitle')} intro={t('pageIntro.treatments')} />
      <div className="container-page py-8 md:py-16">
        <DisclaimerBox variant="medical" className="mb-8" />

      <Tabs tabs={tabs} active={active} onChange={setActive} className="mb-8" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((treatment) => (
          <TreatmentCard key={treatment.id} treatment={treatment} />
        ))}
      </div>
      </div>
    </div>
  );
}
