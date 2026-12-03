import { useTranslation } from 'react-i18next';
import Badge from './Badge.jsx';

const LEVELS = {
  high: { variant: 'success', bars: 4 },
  moderate: { variant: 'secondary', bars: 3 },
  low: { variant: 'warning', bars: 2 },
  verylow: { variant: 'neutral', bars: 1 },
  na: { variant: 'neutral', bars: 0 },
};

export default function EvidenceBadge({ level = 'na', className = '' }) {
  const { t } = useTranslation();
  const cfg = LEVELS[level] || LEVELS.na;
  return (
    <Badge variant={cfg.variant} className={className}>
      {cfg.bars > 0 && (
        <span className="flex items-end gap-px" aria-hidden="true">
          {[1, 2, 3, 4].map((b) => (
            <span
              key={b}
              className={`w-1 rounded-[1px] ${b <= cfg.bars ? 'bg-current' : 'bg-current opacity-20'}`}
              style={{ height: `${4 + b * 2}px` }}
            />
          ))}
        </span>
      )}
      {t(`evidence.${level}`)}
    </Badge>
  );
}
