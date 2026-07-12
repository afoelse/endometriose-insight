import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import symptomsData from '../../data/symptoms.json';
import treatmentsData from '../../data/treatments.json';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import Badge from '../ui/Badge.jsx';

const { decisionTree } = symptomsData;

export default function DecisionTree() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';
  const [nodeId, setNodeId] = useState(decisionTree.start);
  const [resultId, setResultId] = useState(null);

  const node = decisionTree.nodes[nodeId];
  const result = resultId ? decisionTree.results[resultId] : null;

  const choose = (option) => {
    if (option.next.startsWith('result-')) {
      setResultId(option.next);
    } else {
      setNodeId(option.next);
    }
  };

  const restart = () => {
    setNodeId(decisionTree.start);
    setResultId(null);
  };

  return (
    <Card className="max-w-lg mx-auto">
      {!result ? (
        <div className="text-center">
          <h3 className="font-display font-semibold text-lg text-text mb-6">{node.text[lang]}</h3>
          <div className="flex flex-col gap-3">
            {node.options.map((opt) => (
              <Button key={opt.label[lang]} variant="outline" onClick={() => choose(opt)}>
                {opt.label[lang]}
              </Button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h3 className="font-display font-semibold text-lg text-text mb-3 text-center">
            {t('tools.decisionTree.recommendationTitle')}
          </h3>
          <p className="text-sm text-text-muted mb-4 text-center">{result.text[lang]}</p>
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {result.treatments.map((tid) => {
              const tr = treatmentsData.treatments.find((x) => x.id === tid);
              if (!tr) return null;
              return <Badge key={tid} variant="primary">{tr.name[lang]}</Badge>;
            })}
          </div>
          <p className="text-xs text-text-muted italic text-center mb-4">{t('tools.decisionTree.discussHint')}</p>
          <div className="flex justify-center gap-3">
            <Button as={Link} to="/behandlungen" variant="outline" size="sm">
              {t('tools.decisionTree.viewDetails')}
            </Button>
            <Button variant="ghost" size="sm" onClick={restart}>
              {t('tools.decisionTree.restart')}
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
