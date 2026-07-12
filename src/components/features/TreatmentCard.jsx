import { useTranslation } from 'react-i18next';
import {
  Pill, Salad, CircleDot, Syringe, Scissors, Flame, HeartPulse, AlertTriangle,
  Activity, Brain, Sparkles, Leaf, TrendingUp, Clock, Wallet, ShieldCheck,
} from 'lucide-react';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';
import { AccordionItem } from '../ui/Accordion.jsx';
import SourceButton from './SourceButton.jsx';

const ICONS = {
  Pill, Salad, CircleDot, Syringe, Scissors, Flame, HeartPulse, AlertTriangle,
  Activity, Brain, Sparkles, Leaf,
};

const COVERED_VARIANT = { true: 'success', false: 'neutral', partial: 'warning', individual: 'warning' };

export default function TreatmentCard({ treatment }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';
  const Icon = ICONS[treatment.icon] || Pill;
  const covered = treatment.costs.gkv_covered;
  const coveredLabel = covered === true ? t('costs.yes')
    : covered === false ? t('costs.no')
    : covered === 'partial' ? t('costs.partial')
    : t('costs.individual');

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="shrink-0 w-10 h-10 rounded-full bg-primary-light/20 flex items-center justify-center text-primary">
            <Icon size={20} aria-hidden="true" />
          </span>
          <h3 className="font-display font-semibold text-lg text-text">{treatment.name[lang]}</h3>
        </div>
        <Badge variant={COVERED_VARIANT[String(covered)]} className="shrink-0">
          {t('costs.gkv')} {coveredLabel === t('costs.yes') ? '✓' : coveredLabel}
        </Badge>
      </div>

      <p className="text-sm text-text-muted">{treatment.shortDesc[lang]}</p>

      <div className="border-t border-border pt-3">
        <p className="text-xs font-display font-semibold text-text-muted uppercase tracking-wide mb-1">
          ✅ {t('treatments.howItWorks')}
        </p>
        <p className="text-sm text-text">{treatment.howItWorks[lang]}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-secondary shrink-0" aria-hidden="true" />
          <span>
            <span className="text-text-muted">{t('treatments.efficacy')}: </span>
            <span className="font-medium">{treatment.efficacy.pain_reduction_min}–{treatment.efficacy.pain_reduction_max}%</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-secondary shrink-0" aria-hidden="true" />
          <span>
            <span className="text-text-muted">{t('treatments.onset')}: </span>
            <span className="font-medium">
              {treatment.efficacy.onset_weeks_min === treatment.efficacy.onset_weeks_max
                ? treatment.efficacy.onset_weeks_max
                : `${treatment.efficacy.onset_weeks_min}–${treatment.efficacy.onset_weeks_max}`} {t('treatments.weeks')}
            </span>
          </span>
        </div>
      </div>

      <div className="flex items-start gap-2 text-sm">
        <Wallet size={16} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-text-muted">{treatment.costs[`note_${lang}`]}</p>
      </div>

      {treatment.evidence && (
        <div className="flex items-center gap-2 text-sm">
          <ShieldCheck size={16} className="text-source shrink-0" aria-hidden="true" />
          <span className="text-text-muted">{t('treatments.evidence')}: </span>
          <span aria-label={`${treatment.evidence}/5`}>{'★'.repeat(treatment.evidence)}{'☆'.repeat(5 - treatment.evidence)}</span>
        </div>
      )}

      <AccordionItem title={`⚠️ ${t('treatments.sideEffects')}`}>
        {treatment.sideEffects[lang]}
      </AccordionItem>

      {treatment.suitedFor && (
        <div className="border-t border-border pt-3">
          <p className="text-xs font-display font-semibold text-text-muted uppercase tracking-wide mb-2">
            🤔 {t('treatments.suitedFor')}
          </p>
          <ul className="space-y-1 text-sm text-text-muted list-disc list-inside">
            {treatment.suitedFor[lang].map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      )}

      {treatment.note && (
        <p className="text-xs italic text-text-muted bg-bg-section rounded-md p-2">{treatment.note[lang]}</p>
      )}

      <div className="border-t border-border pt-3">
        <SourceButton ids={treatment.sources} />
      </div>
    </Card>
  );
}
