import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Globe, MapPin, Users } from 'lucide-react';
import resourcesData from '../../data/resources.json';
import useLang from '../../hooks/useLang.js';
import Card from '../ui/Card.jsx';

function ResourceList({ items, lang }) {
  return (
    <ul className="-mx-2 grid gap-1">
      {items.map((item) => (
        <li key={item.name}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-4 rounded-md px-2 py-4 transition-colors hover:bg-bg-section"
          >
            <span>
              <span className="block font-display font-semibold text-ink group-hover:text-primary">{item.name}</span>
              <span className="mt-1 block text-sm text-text-muted">{item.desc[lang]}</span>
            </span>
            <ArrowUpRight size={20} className="mt-0.5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

const GROUPS = [
  { key: 'german', icon: MapPin },
  { key: 'international', icon: Globe },
  { key: 'communities', icon: Users },
];

export default function Resources() {
  const { t } = useTranslation();
  const lang = useLang();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {GROUPS.map(({ key, icon: Icon }) => (
        <Card key={key}>
          <p className="mb-2 flex items-center gap-2 font-display text-lg font-bold text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary-soft text-primary"><Icon size={16} aria-hidden="true" /></span>
            {t(`tools.resources.${key}`)}
          </p>
          <ResourceList items={resourcesData[key]} lang={lang} />
        </Card>
      ))}
    </div>
  );
}
