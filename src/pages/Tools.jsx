import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Tabs from '../components/ui/Tabs.jsx';
import SymptomChecker from '../components/features/SymptomChecker.jsx';
import DecisionTree from '../components/features/DecisionTree.jsx';
import SymptomDiary from '../components/features/SymptomDiary.jsx';
import Checklist from '../components/features/Checklist.jsx';
import Resources from '../components/features/Resources.jsx';

const TOOL_KEYS = ['symptomChecker', 'decisionTree', 'diary', 'checklist', 'resources'];

export default function Tools() {
  const { t } = useTranslation();
  const [active, setActive] = useState('symptomChecker');

  const tabs = TOOL_KEYS.map((key) => ({ id: key, label: t(`tools.${key}.title`) }));

  return (
    <div className="max-w-content mx-auto px-4 md:px-6 py-12">
      <header className="text-center max-w-text mx-auto mb-8">
        <h1 className="font-display font-bold text-3xl md:text-4xl text-text">{t('tools.pageTitle')}</h1>
      </header>

      <Tabs tabs={tabs} active={active} onChange={setActive} className="justify-center mb-10" />

      <div>
        {active === 'symptomChecker' && <SymptomChecker />}
        {active === 'decisionTree' && (
          <div>
            <p className="text-center text-text-muted mb-6">{t('tools.decisionTree.subtitle')}</p>
            <DecisionTree />
          </div>
        )}
        {active === 'diary' && <SymptomDiary />}
        {active === 'checklist' && <Checklist extended />}
        {active === 'resources' && <Resources />}
      </div>
    </div>
  );
}
