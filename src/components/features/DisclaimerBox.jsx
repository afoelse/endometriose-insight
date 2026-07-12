import { useTranslation } from 'react-i18next';
import { Info, AlertTriangle } from 'lucide-react';

export default function DisclaimerBox({ variant = 'info', className = '' }) {
  const { t } = useTranslation();
  const isMedical = variant === 'medical';
  const Icon = isMedical ? AlertTriangle : Info;

  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-md border p-4
        ${isMedical ? 'bg-warning/10 border-warning/40' : 'bg-primary-light/15 border-primary/30'} ${className}`}
    >
      <Icon size={20} className={`shrink-0 mt-0.5 ${isMedical ? 'text-warning' : 'text-primary'}`} aria-hidden="true" />
      <div>
        <p className="font-display font-semibold text-text mb-1">
          {isMedical ? t('disclaimer.medicalTitle') : t('disclaimer.title')}
        </p>
        <p className="text-sm text-text-muted">
          {isMedical ? t('disclaimer.medicalText') : t('disclaimer.text')}
        </p>
      </div>
    </div>
  );
}
