import { useTranslation } from 'react-i18next';
import { Info, AlertTriangle } from 'lucide-react';

export default function DisclaimerBox({ variant = 'info', className = '' }) {
  const { t } = useTranslation();
  const isMedical = variant === 'medical';
  const Icon = isMedical ? AlertTriangle : Info;

  return (
    <div
      role="note"
      className={`flex items-start gap-4 rounded-md border-l-4 p-6 text-left
        ${isMedical ? 'bg-highlight-soft border-highlight' : 'bg-primary-soft border-primary'} ${className}`}
    >
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm ${isMedical ? 'bg-highlight text-ink' : 'bg-primary text-white'}`}>
        <Icon size={16} aria-hidden="true" />
      </span>
      <div>
        <p className="font-display font-bold text-ink mb-1">
          {isMedical ? t('disclaimer.medicalTitle') : t('disclaimer.title')}
        </p>
        <p className="text-sm text-text-muted">
          {isMedical ? t('disclaimer.medicalText') : t('disclaimer.text')}
        </p>
      </div>
    </div>
  );
}
