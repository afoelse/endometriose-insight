import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';
import resourcesData from '../../data/resources.json';
import Card from '../ui/Card.jsx';

function ResourceList({ items, lang, withLink = true }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.name}>
          {withLink ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-display font-medium text-source hover:underline"
            >
              {item.name} <ExternalLink size={14} />
            </a>
          ) : (
            <p className="font-display font-medium text-text">{item.name}</p>
          )}
          <p className="text-sm text-text-muted">{item.desc[lang]}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Resources() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card>
        <p className="font-display font-semibold text-text mb-3">{t('tools.resources.german')}</p>
        <ResourceList items={resourcesData.german} lang={lang} />
      </Card>
      <Card>
        <p className="font-display font-semibold text-text mb-3">{t('tools.resources.international')}</p>
        <ResourceList items={resourcesData.international} lang={lang} />
      </Card>
      <Card>
        <p className="font-display font-semibold text-text mb-3">{t('tools.resources.communities')}</p>
        <ResourceList items={resourcesData.communities} lang={lang} withLink={false} />
      </Card>
    </div>
  );
}
