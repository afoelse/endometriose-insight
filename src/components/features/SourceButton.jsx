import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, ExternalLink } from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import Modal from '../ui/Modal.jsx';
import sourcesData from '../../data/sources.json';

const ALL_SOURCES = [...sourcesData.guidelines, ...sourcesData.studies];

function findSource(id) {
  return ALL_SOURCES.find((s) => s.id === id);
}

export default function SourceButton({ ids = [], className = '' }) {
  const { t } = useTranslation();
  const [active, setActive] = useState(null);

  if (!ids.length) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <BookOpen size={14} className="text-source" aria-hidden="true" />
      <span className="text-xs text-text-muted">{t('source.label')}:</span>
      {ids.map((id) => {
        const src = findSource(id);
        if (!src) return null;
        return (
          <Badge key={id} variant="source" onClick={() => setActive(src)}>
            {src.label}
          </Badge>
        );
      })}

      <Modal open={!!active} onClose={() => setActive(null)} title={active?.label}>
        {active && (
          <div className="space-y-2 text-sm">
            <p className="text-text-muted">{active.org}</p>
            <p className="font-display font-medium text-text">{active.title}</p>
            <p className="text-text-muted text-xs">{active.meta}</p>
            <a
              href={active.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-source hover:underline mt-2"
            >
              {active.url} <ExternalLink size={14} />
            </a>
          </div>
        )}
      </Modal>
    </div>
  );
}
