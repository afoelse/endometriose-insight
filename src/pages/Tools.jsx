import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Tabs from '../components/ui/Tabs.jsx';
import SymptomChecker from '../components/features/SymptomChecker.jsx';
import DecisionTree from '../components/features/DecisionTree.jsx';
import SymptomDiary from '../components/features/SymptomDiary.jsx';
import Checklist from '../components/features/Checklist.jsx';
import Resources from '../components/features/Resources.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import { Wrench } from 'lucide-react';

const TOOL_KEYS = ['symptomChecker', 'diary', 'checklist', 'decisionTree', 'resources'];

export default function Tools() {
  const { t } = useTranslation();
  const [params, setParams] = useSearchParams();
  const fromUrl = TOOL_KEYS.includes(params.get('tool')) ? params.get('tool') : 'symptomChecker';
  const [active, setActiveState] = useState(fromUrl);
  useEffect(() => setActiveState(fromUrl), [fromUrl]);
  const setActive = (id) => { setActiveState(id); setParams({ tool: id }, { replace: true }); };

  const tabs = TOOL_KEYS.map((key) => ({ id: key, label: t(`tools.${key}.title`) }));

  return (
    <div>
      <PageHeader eyebrow={t('nav.act')} icon={Wrench} title={t('tools.pageTitle')} intro={t('pageIntro.tools')} />
      <div className="container-page py-8 md:py-16">

      <Tabs tabs={tabs} active={active} onChange={setActive} className="mb-8" />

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
    </div>
  );
}
